'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { categories, products as defaultProducts } from '@/data/products';
import { formatPrice } from '@/lib/format';
import {
  ADMIN_SESSION_KEY,
  loadProducts,
  resetProducts,
  saveProducts,
} from '@/lib/productStore';
import type { Category, Product } from '@/types/product';

const PRODUCT_CATEGORIES = categories.filter((c) => c !== 'All') as Category[];

type Draft = {
  id: number;
  name: string;
  category: Category;
  notes: string;
  price: string;
  oldPrice: string;
  size: string;
  color: string;
  badge: string;
  rating: string;
  image: string;
  keepEmbeddedImage: boolean;
  embeddedImage?: string;
  pickedImage?: string;
  originalImage: string;
  originalKeepEmbeddedImage: boolean;
  originalEmbeddedImage?: string;
};

function toDraft(p: Product): Draft {
  const embedded = p.image?.startsWith('data:') ? p.image : undefined;
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    notes: p.notes,
    price: String(p.price),
    oldPrice: p.oldPrice ? String(p.oldPrice) : '',
    size: p.size,
    color: /^#[0-9a-fA-F]{6}$/.test(p.color) ? p.color : '#c9a227',
    badge: p.badge || '',
    rating: String(p.rating),
    image: embedded ? '' : p.image || '',
    keepEmbeddedImage: Boolean(embedded),
    embeddedImage: embedded,
    originalImage: embedded ? '' : p.image || '',
    originalKeepEmbeddedImage: Boolean(embedded),
    originalEmbeddedImage: embedded,
  };
}

function blankDraft(nextId: number): Draft {
  return {
    id: nextId,
    name: '',
    category: 'Unisex',
    notes: '',
    price: '',
    oldPrice: '',
    size: '50 ML',
    color: '#c9a227',
    badge: '',
    rating: '5.0',
    image: '',
    keepEmbeddedImage: false,
    originalImage: '',
    originalKeepEmbeddedImage: false,
  };
}

/**
 * Prepare a gallery photo for localStorage: shrink to at most 900px and
 * re-encode as JPEG, stepping down further if still large, so one photo
 * cannot blow the browser storage quota. Aspect ratio is preserved.
 */
async function prepareImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('That file is not an image. Please choose a photo from your gallery.');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('That photo is too large. Please choose a smaller photo.');
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('That image could not be opened. Please choose another photo.'));
      el.src = url;
    });
    const steps: Array<[number, number]> = [
      [900, 0.82],
      [720, 0.76],
      [560, 0.68],
      [440, 0.6],
    ];
    let result = '';
    for (const [maxSide, quality] of steps) {
      const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Image could not be prepared in this browser. Please try again.');
      ctx.fillStyle = '#0b1220';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      result = canvas.toDataURL('image/jpeg', quality);
      if (result.length <= 420_000) break;
    }
    if (!result) throw new Error('Image could not be prepared. Please choose another photo.');
    return result;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function AdminPanel() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [list, setList] = useState<Product[]>(defaultProducts);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [formError, setFormError] = useState('');
  const [imageError, setImageError] = useState('');
  const [imageBusy, setImageBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [message, setMessage] = useState('');
  const messageTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      setAuthed(window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1');
    } catch {
      setAuthed(false);
    }
    setList(loadProducts());
    setReady(true);
  }, []);

  const showMessage = (text: string) => {
    setMessage(text);
    if (messageTimer.current) clearTimeout(messageTimer.current);
    messageTimer.current = setTimeout(() => setMessage(''), 3600);
  };

  const persist = (next: Product[], successText: string) => {
    if (saveProducts(next)) {
      setList(next);
      showMessage(successText);
      return true;
    }
    showMessage('Could not save in this browser. Please try again.');
    return false;
  };

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'admin') {
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        /* session storage unavailable; login still works for this view */
      }
      setAuthed(true);
      setLoginError('');
      setPassword('');
      setList(loadProducts());
    } else {
      setLoginError('Wrong username or password. Please try again.');
    }
  };

  const logout = () => {
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      /* ignore */
    }
    setAuthed(false);
    setDraft(null);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) =>
      `${p.name} ${p.category} ${p.notes}`.toLowerCase().includes(q),
    );
  }, [list, query]);

  const startEdit = (p: Product) => {
    setDraft(toDraft(p));
    setIsNew(false);
    setFormError('');
    setImageError('');
  };

  const startAdd = () => {
    const nextId = list.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    setDraft(blankDraft(nextId));
    setIsNew(true);
    setFormError('');
    setImageError('');
  };

  const closeDraft = () => {
    setDraft(null);
    setFormError('');
    setImageError('');
  };

  const pickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !draft) return;
    setImageBusy(true);
    setImageError('');
    try {
      const prepared = await prepareImage(file);
      setDraft((d) => (d ? { ...d, pickedImage: prepared, image: '' } : d));
    } catch (err) {
      setImageError(
        err instanceof Error ? err.message : 'That image could not be used. Please choose another photo.',
      );
    } finally {
      setImageBusy(false);
    }
  };

  const saveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const name = draft.name.trim();
    const price = Number(draft.price);
    const oldPrice = draft.oldPrice.trim() === '' ? undefined : Number(draft.oldPrice);
    const rating = Number(draft.rating);
    if (!name) return setFormError('Please write the product name.');
    if (!Number.isFinite(price) || price <= 0) return setFormError('Please write a correct price.');
    if (oldPrice !== undefined && (!Number.isFinite(oldPrice) || oldPrice <= 0))
      return setFormError('Old price must be a correct number, or leave it empty.');
    if (!Number.isFinite(rating) || rating < 0 || rating > 5)
      return setFormError('Rating must be between 0 and 5.');

    const image =
      draft.pickedImage ||
      draft.image.trim() ||
      (draft.keepEmbeddedImage ? draft.embeddedImage : undefined);
    const product: Product = {
      id: draft.id,
      name,
      category: draft.category,
      notes: draft.notes.trim(),
      price,
      oldPrice,
      size: draft.size.trim() || '50 ML',
      color: draft.color,
      badge: draft.badge.trim(),
      rating,
      image,
    };
    const next = isNew
      ? [...list, product]
      : list.map((p) => (p.id === product.id ? product : p));
    if (saveProducts(next)) {
      setList(next);
      showMessage(isNew ? `${name} added. It is now on the main page.` : `${name} saved. Main page updated.`);
      closeDraft();
    } else {
      setFormError(
        'Could not save — this browser storage is full. Try a smaller photo, or remove a saved product photo, then save again. Your other edits are still here.',
      );
    }
  };

  const deleteProduct = (p: Product) => {
    if (list.length <= 1) {
      showMessage('At least one product must stay on the website.');
      return;
    }
    if (!window.confirm(`Delete "${p.name}" from the website?`)) return;
    persist(
      list.filter((item) => item.id !== p.id),
      `${p.name} deleted from the main page.`,
    );
    if (draft?.id === p.id) setDraft(null);
  };

  const resetAll = () => {
    if (!window.confirm('Bring back all original 26 products? Your saved changes will be removed.')) return;
    resetProducts();
    setList(defaultProducts);
    setDraft(null);
    showMessage('Original products are back on the main page.');
  };

  if (!ready) {
    return (
      <main className="adminShell">
        <div className="adminGlow" aria-hidden="true" />
        <p className="adminLoading">Loading…</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="adminShell adminLoginShell">
        <div className="adminGlow" aria-hidden="true" />
        <form className="adminCard adminLogin" onSubmit={login}>
          <div className="adminLogoMark" aria-hidden="true">Z</div>
          <p className="adminEyebrow">ZONISHA PERFUMES</p>
          <h1>Admin Login</h1>
          <p className="adminSub">Sign in to manage your products.</p>
          <label className="adminField">
            <span>Username</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              autoFocus
              required
            />
          </label>
          <label className="adminField">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {loginError && (
            <p className="adminError" role="alert">{loginError}</p>
          )}
          <button className="adminPrimary" type="submit">Login</button>
          <a className="adminBack" href="../">← Back to website</a>
        </form>
      </main>
    );
  }

  const previewImage = draft
    ? draft.pickedImage ||
      draft.image.trim() ||
      (draft.keepEmbeddedImage ? draft.embeddedImage : '')
    : '';
  const imageChangedFromOriginal = draft
    ? Boolean(draft.pickedImage) ||
      draft.image !== draft.originalImage ||
      draft.keepEmbeddedImage !== draft.originalKeepEmbeddedImage
    : false;

  return (
    <main className="adminShell">
      <div className="adminGlow" aria-hidden="true" />
      <header className="adminHeader">
        <div className="adminBrand">
          <div className="adminLogoMark small" aria-hidden="true">Z</div>
          <div>
            <p className="adminEyebrow">ZONISHA PERFUMES</p>
            <h1>Admin Panel</h1>
          </div>
        </div>
        <nav className="adminHeaderActions">
          <a className="adminGhost" href="../">View Website</a>
          <button className="adminGhost" type="button" onClick={logout}>Logout</button>
        </nav>
      </header>

      <section className="adminCard adminMain">
        <div className="adminToolbar">
          <div>
            <h2>Products</h2>
            <p className="adminSub">
              {list.length} products on the main page. Edit any product and save —
              the main page in this browser updates right away.
            </p>
          </div>
          <div className="adminToolbarActions">
            <button className="adminPrimary slim" type="button" onClick={startAdd}>
              + Add Product
            </button>
            <button className="adminGhost" type="button" onClick={resetAll}>
              Reset Original
            </button>
          </div>
        </div>

        <input
          className="adminSearch"
          placeholder="Search product…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search product"
        />

        {message && (
          <p className="adminSuccess" role="status">✓ {message}</p>
        )}

        <div className="adminList">
          {filtered.map((p) => (
            <article className="adminRow" key={p.id}>
              <div
                className="adminThumb"
                style={{ background: `linear-gradient(160deg, ${p.color}55, #0b1220)` }}
              >
                {p.image ? (
                  // Plain img: admin previews may be any image URL the owner pastes.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" loading="lazy" />
                ) : (
                  <span>Z</span>
                )}
              </div>
              <div className="adminRowText">
                <h3>{p.name}</h3>
                <p>{p.category} • {p.size} • ★ {p.rating.toFixed(1)}</p>
                <p className="adminRowPrice">
                  {formatPrice(p.price)}
                  {p.oldPrice ? <s>{formatPrice(p.oldPrice)}</s> : null}
                </p>
              </div>
              <div className="adminRowActions">
                <button className="adminEdit" type="button" onClick={() => startEdit(p)}>
                  Edit
                </button>
                <button
                  className="adminDelete"
                  type="button"
                  onClick={() => deleteProduct(p)}
                  aria-label={`Delete ${p.name}`}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
          {!filtered.length && <p className="adminEmpty">No product found.</p>}
        </div>
      </section>

      {draft && (
        <div className="adminOverlay" onClick={closeDraft}>
          <form
            className="adminCard adminForm"
            onSubmit={saveDraft}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="adminFormHead">
              <div>
                <p className="adminEyebrow">{isNew ? 'NEW PRODUCT' : 'EDIT PRODUCT'}</p>
                <h2>{isNew ? 'Add Product' : draft.name || 'Edit Product'}</h2>
              </div>
              <button
                className="adminClose"
                type="button"
                onClick={closeDraft}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="adminImageBlock">
              <div
                className="adminPreview"
                style={{
                  background: `linear-gradient(160deg, ${draft.color}55, #0b1220)`,
                }}
              >
                {previewImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewImage} alt="" />
                ) : (
                  <span className="adminPreviewEmpty">
                    <b>Z</b>
                    <small>No image yet</small>
                  </span>
                )}
              </div>
              <input
                ref={fileInputRef}
                className="adminFileInput"
                type="file"
                accept="image/*"
                onChange={pickImage}
                aria-label="Choose product image from gallery"
                tabIndex={-1}
              />
              <div className="adminImageActions">
                <button
                  className="adminChangeImage"
                  type="button"
                  disabled={imageBusy}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span aria-hidden="true">▣</span>
                  {imageBusy
                    ? 'Preparing image…'
                    : previewImage
                      ? 'Change Image'
                      : 'Add Image'}
                </button>
                {draft.pickedImage ? (
                  <button
                    className="adminGhost adminImageSecondary"
                    type="button"
                    disabled={imageBusy}
                    onClick={() => setDraft({ ...draft, pickedImage: undefined })}
                  >
                    Undo New Image
                  </button>
                ) : previewImage ? (
                  <button
                    className="adminGhost adminImageSecondary"
                    type="button"
                    disabled={imageBusy}
                    onClick={() =>
                      setDraft({ ...draft, image: '', keepEmbeddedImage: false })
                    }
                  >
                    Remove Image
                  </button>
                ) : imageChangedFromOriginal ? (
                  <button
                    className="adminGhost adminImageSecondary"
                    type="button"
                    disabled={imageBusy}
                    onClick={() =>
                      setDraft({
                        ...draft,
                        image: draft.originalImage,
                        keepEmbeddedImage: draft.originalKeepEmbeddedImage,
                        embeddedImage: draft.originalEmbeddedImage,
                        pickedImage: undefined,
                      })
                    }
                  >
                    Restore Original
                  </button>
                ) : null}
              </div>
              <p className="adminImageHint">
                Tap Change Image, choose a photo from your gallery, check the
                preview, then tap Save Changes.
              </p>
              {imageError && (
                <p className="adminError" role="alert">{imageError}</p>
              )}
            </div>

            <label className="adminField">
              <span>Product name</span>
              <input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                required
                autoFocus
              />
            </label>

            <div className="adminGrid2">
              <label className="adminField">
                <span>Category</span>
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value as Category })}
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="adminField">
                <span>Size</span>
                <input
                  value={draft.size}
                  onChange={(e) => setDraft({ ...draft, size: e.target.value })}
                  placeholder="50 ML"
                />
              </label>
            </div>

            <label className="adminField">
              <span>Notes / description</span>
              <input
                value={draft.notes}
                onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                placeholder="Oud, Leather, Amber"
              />
            </label>

            <div className="adminGrid2">
              <label className="adminField">
                <span>Price (Rs)</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  required
                />
              </label>
              <label className="adminField">
                <span>Old price (Rs)</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={draft.oldPrice}
                  onChange={(e) => setDraft({ ...draft, oldPrice: e.target.value })}
                  placeholder="Optional"
                />
              </label>
            </div>

            <div className="adminGrid2">
              <label className="adminField">
                <span>Rating (0–5)</span>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  inputMode="decimal"
                  value={draft.rating}
                  onChange={(e) => setDraft({ ...draft, rating: e.target.value })}
                />
              </label>
              <label className="adminField">
                <span>Badge</span>
                <input
                  value={draft.badge}
                  onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
                  placeholder="Bestseller (optional)"
                />
              </label>
            </div>

            <label className="adminField">
              <span>Or paste image link (optional)</span>
              <input
                value={draft.image}
                onChange={(e) =>
                  setDraft({ ...draft, image: e.target.value, pickedImage: undefined })
                }
                placeholder="Paste image link only if you do not upload a photo"
              />
            </label>

            <label className="adminField adminColorField">
              <span>Card colour</span>
              <span className="adminColorRow">
                <input
                  type="color"
                  value={draft.color}
                  onChange={(e) => setDraft({ ...draft, color: e.target.value })}
                  aria-label="Card colour"
                />
                <b>{draft.color}</b>
              </span>
            </label>

            {formError && (
              <p className="adminError" role="alert">{formError}</p>
            )}

            <div className="adminFormActions">
              <button className="adminGhost" type="button" onClick={closeDraft}>
                Cancel
              </button>
              <button className="adminPrimary slim" type="submit" disabled={imageBusy}>
                {isNew ? 'Add Product' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

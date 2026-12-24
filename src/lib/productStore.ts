import { products as defaultProducts } from '@/data/products';
import type { Category, Product } from '@/types/product';

export const PRODUCTS_STORAGE_KEY = 'zonisha-products-v1';
export const ADMIN_SESSION_KEY = 'zonisha-admin-session-v1';

const CATEGORIES: Category[] = ['Men', 'Women', 'Unisex', 'Body Spray', 'Attar', 'Gift Set'];

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function cleanString(v: unknown, fallback = ''): string {
  return typeof v === 'string' ? v : fallback;
}

function cleanNumber(v: unknown, fallback: number): number {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : fallback;
}

/** Validate one stored product. Returns null when it cannot be trusted. */
export function sanitizeProduct(v: unknown): Product | null {
  if (!isRecord(v)) return null;
  const id = cleanNumber(v.id, NaN);
  const name = cleanString(v.name).trim();
  if (!Number.isFinite(id) || !name) return null;
  const category = CATEGORIES.includes(v.category as Category) ? (v.category as Category) : 'Unisex';
  const price = Math.max(0, cleanNumber(v.price, 0));
  const oldRaw = v.oldPrice === undefined || v.oldPrice === null || v.oldPrice === '' ? undefined : cleanNumber(v.oldPrice, NaN);
  const rating = Math.min(5, Math.max(0, cleanNumber(v.rating, 5)));
  const image = cleanString(v.image).trim();
  return {
    id,
    name,
    category,
    notes: cleanString(v.notes),
    price,
    oldPrice: oldRaw !== undefined && Number.isFinite(oldRaw) && oldRaw > 0 ? oldRaw : undefined,
    size: cleanString(v.size, '50 ML') || '50 ML',
    color: cleanString(v.color, '#c9a227') || '#c9a227',
    badge: cleanString(v.badge),
    rating,
    image: image || undefined,
  };
}

export function sanitizeProducts(v: unknown): Product[] | null {
  if (!Array.isArray(v) || v.length === 0) return null;
  const seen = new Set<number>();
  const out: Product[] = [];
  for (const item of v) {
    const p = sanitizeProduct(item);
    if (!p || seen.has(p.id)) continue;
    seen.add(p.id);
    out.push(p);
  }
  return out.length ? out : null;
}

/**
 * Products saved from the admin panel (same browser only, static site).
 * Falls back to the original static products when nothing valid is saved.
 */
export function loadProducts(): Product[] {
  if (typeof window === 'undefined') return defaultProducts;
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return defaultProducts;
    return sanitizeProducts(JSON.parse(raw)) ?? defaultProducts;
  } catch {
    return defaultProducts;
  }
}

export function saveProducts(list: Product[]): boolean {
  try {
    window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export function resetProducts(): void {
  try {
    window.localStorage.removeItem(PRODUCTS_STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function hasSavedProducts(): boolean {
  try {
    return window.localStorage.getItem(PRODUCTS_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

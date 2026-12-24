'use client';
import {useState} from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBar from '@/components/layout/MobileBar';
import Hero from '@/components/home/Hero';
import CategoryFilter from '@/components/shop/CategoryFilter';
import ProductGrid from '@/components/shop/ProductGrid';
import dynamic from 'next/dynamic';
const ProductModal=dynamic(()=>import('@/components/shop/ProductModal'));
const CartDrawer=dynamic(()=>import('@/components/cart/CartDrawer'));
import {useCart} from '@/hooks/useCart';
import {useProductFilter} from '@/hooks/useProductFilter';
import {useProducts} from '@/hooks/useProducts';
import Reveal from '@/components/ui/Reveal';
import Divider from '@/components/ui/Divider';
import type {Product} from '@/types/product';
export default function Home(){
 const cart=useCart();
 const allProducts=useProducts();
 const mainProduct=allProducts[0];
 const filter=useProductFilter(allProducts);
 const [selected,setSelected]=useState<Product|null>(null);
 const [toast,setToast]=useState('');
 const add=(p:Product,size?:string)=>{cart.add(p,size);setToast(p.name+' added to cart');setTimeout(()=>setToast(''),2200);};
 return <main>
  <Header count={cart.count} shopCount={allProducts.length} onCart={()=>cart.setOpen(true)}/>
  <Hero product={mainProduct} onAdd={()=>add(mainProduct)}/>
  <Divider/>
  <section className='shop' id='shop'>
   <Reveal><p className='eyebrow'>THE COLLECTION</p><h2>Shop All {allProducts.length} Perfumes</h2></Reveal>
   <input className='search' placeholder='Search perfume...' value={filter.query} onChange={e=>filter.setQuery(e.target.value)}/>
   <CategoryFilter value={filter.category} onChange={filter.setCategory}/>
   <ProductGrid key={filter.category} products={filter.filtered} onAdd={p=>add(p)} onView={setSelected}/>
  </section>
  <Footer/>
  <MobileBar count={cart.count} onCart={()=>cart.setOpen(true)}/>
  <ProductModal product={selected} onClose={()=>setSelected(null)} onAdd={(p,s)=>add(p,s)}/>
  <CartDrawer open={cart.open} items={cart.items} total={cart.total} onClose={()=>cart.setOpen(false)} setQty={cart.setQty} remove={cart.remove}/>
  {toast&&<div className='toast'>{toast}</div>}
 </main>;
}

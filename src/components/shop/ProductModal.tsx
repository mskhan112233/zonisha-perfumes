'use client';
import {useState} from 'react';
import Image from 'next/image';
import type {Product} from '@/types/product';
import Button from '@/components/ui/Button';
import Price from '@/components/ui/Price';
import {whatsappLink} from '@/lib/format';
export default function ProductModal({product,onClose,onAdd}:{product:Product|null;onClose:()=>void;onAdd:(p:Product,size:string)=>void}){
 const [size,setSize]=useState('35 ML');
 if(!product)return null;
 return <div className='overlay' onClick={onClose}><div className='modal' onClick={e=>e.stopPropagation()}>
  <button className='close' onClick={onClose}>×</button>
  {product.image&&<div className='modalImg'><Image src={product.image} alt={product.name} width={480} height={420} loading='lazy' decoding='async'/></div>}<small>{product.category} • {product.size}</small><h2>{product.name}</h2><p>{product.notes}</p><p className='rating'>★ {product.rating.toFixed(1)}</p>
  <Price price={product.price} oldPrice={product.oldPrice}/>
  <div className='filters'>{['35 ML','50 ML','100 ML'].map(s=><button key={s} className={size===s?'chip active':'chip'} onClick={()=>setSize(s)}>{s}</button>)}</div>
  <Button onClick={()=>{onAdd(product,size);onClose();}}>Add to Cart</Button>
  <a className='btn btn-outline' href={whatsappLink(`Assalam o Alaikum! I want to order ${product.name} (${size}).`)} target='_blank' rel='noreferrer'>Order on WhatsApp</a>
 </div></div>;
}

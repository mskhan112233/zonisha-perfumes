'use client';
import Image from 'next/image';
import type {Product} from '@/types/product';
import Badge from '@/components/ui/Badge';
import Price from '@/components/ui/Price';
import Button from '@/components/ui/Button';
import {useCardTilt} from '@/hooks/useTilt';
export default function ProductCard({product,onAdd,onView}:{product:Product;onAdd:(p:Product)=>void;onView:(p:Product)=>void}){
 const spot=useCardTilt<HTMLElement>();
 return <article className='card spotlight' ref={spot.ref} onPointerMove={spot.onPointerMove} onPointerLeave={spot.onPointerLeave}>
  <button className='cardImg' onClick={()=>onView(product)} style={{background:`linear-gradient(160deg, ${product.color}33, #0b1220)`}}>
   {product.image?<Image src={product.image} alt={product.name} width={300} height={360} loading='lazy' decoding='async' sizes='(max-width:640px) 45vw,(max-width:1100px) 30vw,300px'/>:<span className='bottle' style={{background:`linear-gradient(160deg, ${product.color}, #111827)`}}><b>Z</b><small>{product.name}</small></span>}
   <Badge text={product.badge||''}/><span className='glassShine' aria-hidden='true'/>
  </button>
  <div className='cardBody'><small>{product.category} • {product.size}</small><h3>{product.name}</h3><p>{product.notes}</p><p className='rating'>★ {product.rating.toFixed(1)}</p>
  <Price price={product.price} oldPrice={product.oldPrice}/>
  <Button onClick={()=>onAdd(product)}>Add to Cart</Button></div>
 </article>;
}

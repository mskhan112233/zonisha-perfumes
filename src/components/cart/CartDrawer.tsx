import type {CartItem} from '@/types/product';
import {formatPrice,whatsappLink} from '@/lib/format';
import Button from '@/components/ui/Button';
export default function CartDrawer({open,items,total,onClose,setQty,remove}:{open:boolean;items:CartItem[];total:number;onClose:()=>void;setQty:(id:number,size:string,q:number)=>void;remove:(id:number,size:string)=>void}){
 if(!open)return null;
 const delivery=items.length?250:0;
 const msg='Assalam o Alaikum! I want to order:\n'+items.map(i=>`- ${i.product.name} (${i.size}) x ${i.qty} = ${formatPrice(i.product.price*i.qty)}`).join('\n')+`\nDelivery: ${formatPrice(delivery)}\nTotal: ${formatPrice(total+delivery)}`;
 return <div className='overlay drawerWrap' onClick={onClose}><aside className='drawer' onClick={e=>e.stopPropagation()}>
  <button className='close' onClick={onClose}>×</button><h2>Your Cart</h2>
  {!items.length?<p>Your cart is empty.</p>:items.map(i=><div className='cartRow' key={i.product.id+i.size}>
   <div><strong>{i.product.name}</strong><small>{i.size} • {formatPrice(i.product.price)}</small></div>
   <div className='qty'><button onClick={()=>setQty(i.product.id,i.size,i.qty-1)}>-</button><span>{i.qty}</span><button onClick={()=>setQty(i.product.id,i.size,i.qty+1)}>+</button></div>
   <button className='remove' onClick={()=>remove(i.product.id,i.size)}>Remove</button></div>)}
  {!!items.length&&<><div className='totals'><span>Subtotal</span><b>{formatPrice(total)}</b><span>Delivery</span><b>{formatPrice(delivery)}</b><span>Total</span><b>{formatPrice(total+delivery)}</b></div>
  <a className='btn btn-gold' href={whatsappLink(msg)} target='_blank' rel='noreferrer'>Order on WhatsApp</a></>}
 </aside></div>;
}

'use client';
import {useState,useMemo,useCallback} from 'react';
import type {Product,CartItem} from '@/types/product';
export function useCart(){
 const [items,setItems]=useState<CartItem[]>([]);
 const [open,setOpen]=useState(false);
 const add=useCallback((product:Product,size?:string)=>{const s=size||product.size;setItems(prev=>{const f=prev.find(i=>i.product.id===product.id&&i.size===s);if(f)return prev.map(i=>i===f?{...i,qty:i.qty+1}:i);return [...prev,{product,qty:1,size:s}]});},[]);
 const remove=useCallback((id:number,size:string)=>setItems(p=>p.filter(i=>!(i.product.id===id&&i.size===size))),[]);
 const setQty=useCallback((id:number,size:string,qty:number)=>setItems(p=>qty<=0?p.filter(i=>!(i.product.id===id&&i.size===size)):p.map(i=>i.product.id===id&&i.size===size?{...i,qty}:i)),[]);
 const count=useMemo(()=>items.reduce((a,i)=>a+i.qty,0),[items]);
 const total=useMemo(()=>items.reduce((a,i)=>a+i.qty*i.product.price,0),[items]);
 return {items,open,setOpen,add,remove,setQty,count,total};
}

'use client';
import {useRef,useState} from 'react';
import type {ButtonHTMLAttributes,MouseEvent,ReactNode} from 'react';
export default function Button({children,variant='gold',onClick,...props}:{children:ReactNode;variant?:'gold'|'outline'|'dark'}&ButtonHTMLAttributes<HTMLButtonElement>){
 const [added,setAdded]=useState(false); const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const handle=(e:MouseEvent<HTMLButtonElement>)=>{onClick?.(e);
  if(typeof children==='string'&&children.includes('Add to Cart')){setAdded(true);
   if(timer.current)clearTimeout(timer.current);
   timer.current=setTimeout(()=>setAdded(false),1400);}};
 return <button className={`btn btn-${variant}${added?' added':''}`} onClick={handle} {...props}>{added?'✓ Added':children}</button>;
}

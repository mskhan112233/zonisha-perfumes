'use client';
import {useEffect,useState} from 'react';
/** True once the page is scrolled past `offset` px — used for the header effect. */
export function useScrolled(offset = 24){
  const [scrolled,setScrolled] = useState(false);
  useEffect(()=>{
    const on = ()=>setScrolled(window.scrollY > offset);
    on();
    window.addEventListener('scroll',on,{passive:true});
    return ()=>window.removeEventListener('scroll',on);
  },[offset]);
  return scrolled;
}

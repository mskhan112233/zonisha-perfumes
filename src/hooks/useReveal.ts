'use client';
import {useEffect,useRef} from 'react';
/** Adds the `revealed` class when the element scrolls into view (once).
 *  Respects prefers-reduced-motion by revealing immediately. */
export function useReveal<T extends HTMLElement = HTMLDivElement>(delay = 0){
  const ref = useRef<T | null>(null);
  useEffect(()=>{
    const el = ref.current;
    if(!el) return;
    el.style.transitionDelay = `${delay}ms`;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced || !('IntersectionObserver' in window)){
      el.classList.add('revealed');
      return;
    }
    const io = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    },{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
    io.observe(el);
    return ()=>io.disconnect();
  },[delay]);
  return ref;
}

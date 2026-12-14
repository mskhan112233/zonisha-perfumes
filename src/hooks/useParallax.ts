'use client';
import {useEffect,useRef} from 'react';
/** Layered parallax: scroll depth + pointer drift, physics-smoothed with
 *  requestAnimationFrame lerp. Sets CSS vars on the element:
 *  --parY (scroll offset px), --parX/--parPY (pointer drift px),
 *  --heroFade (0..1). Transform/opacity only. Reduced-motion = static. */
export function useParallax<T extends HTMLElement = HTMLElement>(){
  const ref = useRef<T | null>(null);
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx=0, ty=0, cx=0, cy=0, raf=0, running=false;
    const onPointer=(e:PointerEvent)=>{
      if(e.pointerType!=='mouse') return;
      tx=(e.clientX/window.innerWidth-.5)*2;
      ty=(e.clientY/window.innerHeight-.5)*2;
      start();
    };
    const tick=()=>{
      cx+=(tx-cx)*.055; cy+=(ty-cy)*.055;               // spring-like smoothing
      const rect=el.getBoundingClientRect();
      const progress=Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height)));
      el.style.setProperty('--parY',`${(progress*90).toFixed(1)}px`);
      el.style.setProperty('--parX',`${(cx*16).toFixed(1)}px`);
      el.style.setProperty('--parPY',`${(cy*12).toFixed(1)}px`);
      el.style.setProperty('--heroFade',`${(1-progress*.55).toFixed(3)}`);
      if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001){raf=requestAnimationFrame(tick);}
      else running=false;
    };
    const start=()=>{if(!running){running=true;raf=requestAnimationFrame(tick);}};
    const onScroll=()=>start();
    window.addEventListener('pointermove',onPointer,{passive:true});
    window.addEventListener('scroll',onScroll,{passive:true});
    start();
    return ()=>{window.removeEventListener('pointermove',onPointer);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(raf);};
  },[]);
  return ref;
}

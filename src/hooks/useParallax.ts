'use client';
import {useEffect,useRef} from 'react';
/** Lightweight parallax: fine-pointer desktop only, paused offscreen,
 *  rAF-throttled, no layout reads inside the animation loop. */
export function useParallax<T extends HTMLElement = HTMLElement>(){
  const ref = useRef<T | null>(null);
  useEffect(()=>{
    const el = ref.current; if(!el) return;
    if(!window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)').matches) return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx=0,ty=0,cx=0,cy=0,prog=0,raf=0,running=false,visible=true;
    const tick=()=>{
      cx+=(tx-cx)*.08; cy+=(ty-cy)*.08;
      el.style.setProperty('--parY',`${(prog*70).toFixed(1)}px`);
      el.style.setProperty('--parX',`${(cx*14).toFixed(1)}px`);
      el.style.setProperty('--parPY',`${(cy*10).toFixed(1)}px`);
      el.style.setProperty('--heroFade',`${(1-prog*.45).toFixed(3)}`);
      if(visible&&(Math.abs(tx-cx)>.002||Math.abs(ty-cy)>.002)) raf=requestAnimationFrame(tick);
      else running=false;
    };
    const start=()=>{if(visible&&!running){running=true;raf=requestAnimationFrame(tick);}};
    const onPointer=(e:PointerEvent)=>{tx=(e.clientX/window.innerWidth-.5)*2;ty=(e.clientY/window.innerHeight-.5)*2;start();};
    const onScroll=()=>{prog=Math.min(1,Math.max(0,window.scrollY/Math.max(1,el.offsetHeight)));start();};
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;el.classList.toggle('offscreen',!visible);if(visible)start();});
    io.observe(el); onScroll();
    window.addEventListener('pointermove',onPointer,{passive:true});
    window.addEventListener('scroll',onScroll,{passive:true});
    return ()=>{io.disconnect();window.removeEventListener('pointermove',onPointer);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(raf);};
  },[]);
  return ref;
}

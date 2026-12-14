'use client';
import {useCallback,useRef} from 'react';
/** Pointer-following 3D tilt + parallax CSS variables (--rx/--ry/--px/--py).
 *  Desktop fine-pointer only; disabled for touch and reduced-motion. */
export function useTilt<T extends HTMLElement = HTMLDivElement>(max = 9){
  const ref = useRef<T | null>(null);
  const onPointerMove = useCallback((e: React.PointerEvent)=>{
    const el = ref.current; if(!el) return;
    if(e.pointerType !== 'mouse') return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`);
    el.style.setProperty('--px', `${(x * 26).toFixed(1)}px`);
    el.style.setProperty('--py', `${(y * 26).toFixed(1)}px`);
    el.style.setProperty('--gx', `${((x + .5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((y + .5) * 100).toFixed(1)}%`);
    el.classList.add('tilting');
  },[max]);
  const onPointerLeave = useCallback(()=>{
    const el = ref.current; if(!el) return;
    el.style.setProperty('--rx','0deg'); el.style.setProperty('--ry','0deg');
    el.style.setProperty('--px','0px'); el.style.setProperty('--py','0px');
    el.classList.remove('tilting');
  },[]);
  return {ref,onPointerMove,onPointerLeave};
}
/** Cursor spotlight variables (--mx/--my) for card hover glow. */
export function useSpotlight<T extends HTMLElement = HTMLElement>(){
  const ref = useRef<T | null>(null);
  const onPointerMove = useCallback((e: React.PointerEvent)=>{
    const el = ref.current; if(!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  },[]);
  return {ref,onPointerMove};
}

/** Realistic 3D card tilt: rotate + cursor spotlight + moving glass shine.
 *  Desktop fine-pointer only; touch and reduced-motion stay flat. */
export function useCardTilt<T extends HTMLElement = HTMLElement>(max = 7){
  const ref = useRef<T | null>(null);
  const onPointerMove = useCallback((e: React.PointerEvent)=>{
    const el = ref.current; if(!el || e.pointerType !== 'mouse') return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty('--cry', `${(x * max).toFixed(2)}deg`);
    el.style.setProperty('--crx', `${(-y * max).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    el.style.setProperty('--gx', `${((x + .5) * 100).toFixed(1)}%`);
    el.classList.add('tilting');
  },[max]);
  const onPointerLeave = useCallback(()=>{
    const el = ref.current; if(!el) return;
    el.style.setProperty('--crx','0deg'); el.style.setProperty('--cry','0deg');
    el.classList.remove('tilting');
  },[]);
  return {ref,onPointerMove,onPointerLeave};
}

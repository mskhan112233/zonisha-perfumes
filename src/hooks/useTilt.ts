'use client';
import {useCallback,useEffect,useRef} from 'react';
/** Physics-smoothed pointer tracking: target values ease toward the cursor
 *  with a spring-like lerp in requestAnimationFrame, so 3D tilt feels real
 *  and weighty instead of snapping. Desktop fine-pointer only;
 *  touch and reduced-motion stay flat. Transform/opacity only. */
function useSpringVars<T extends HTMLElement>(vars:(x:number,y:number)=>Record<string,string>){
  const ref=useRef<T|null>(null);
  const state=useRef({tx:0,ty:0,cx:0,cy:0,raf:0,running:false,active:false,rect:null as DOMRect|null});
  const apply=useCallback(()=>{
    const el=ref.current; if(!el) return;
    const s=state.current;
    s.cx+=(s.tx-s.cx)*.14; s.cy+=(s.ty-s.cy)*.14;
    const out=vars(s.cx,s.cy);
    for(const k in out) el.style.setProperty(k,out[k]);
    if(Math.abs(s.tx-s.cx)>.0006||Math.abs(s.ty-s.cy)>.0006||s.active){
      s.raf=requestAnimationFrame(apply);
    } else { s.running=false; el.classList.remove('tilting'); }
  },[vars]);
  const start=useCallback(()=>{const s=state.current; if(!s.running){s.running=true;s.raf=requestAnimationFrame(apply);}},[apply]);
  const onPointerMove=useCallback((e:React.PointerEvent)=>{
    const el=ref.current; if(!el||e.pointerType!=='mouse') return;
    if(!state.current.rect){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;state.current.rect=el.getBoundingClientRect();}
    const r=state.current.rect;
    state.current.tx=(e.clientX-r.left)/r.width-.5;
    state.current.ty=(e.clientY-r.top)/r.height-.5;
    state.current.active=true;
    el.style.setProperty('--mx',`${e.clientX-r.left}px`);
    el.style.setProperty('--my',`${e.clientY-r.top}px`);
    el.classList.add('tilting');
    start();
  },[start]);
  const onPointerLeave=useCallback(()=>{
    state.current.tx=0; state.current.ty=0; state.current.active=false; state.current.rect=null; start();
  },[start]);
  useEffect(()=>()=>cancelAnimationFrame(state.current.raf),[]);
  return {ref,onPointerMove,onPointerLeave};
}
/** Hero bottle 3D tilt + parallax + glass-light position vars. */
export function useTilt<T extends HTMLElement = HTMLDivElement>(max=10){
  return useSpringVars<T>(useCallback((x:number,y:number)=>({
    '--ry':`${(x*max).toFixed(2)}deg`,
    '--rx':`${(-y*max).toFixed(2)}deg`,
    '--px':`${(x*30).toFixed(1)}px`,
    '--py':`${(y*30).toFixed(1)}px`,
    '--gx':`${((x+.5)*100).toFixed(1)}%`,
    '--gy':`${((y+.5)*100).toFixed(1)}%`,
  }),[max]));
}
/** Cursor spotlight variables (--mx/--my) for card hover glow. */
export function useSpotlight<T extends HTMLElement = HTMLElement>(){
  const ref=useRef<T|null>(null);
  const onPointerMove=useCallback((e:React.PointerEvent)=>{
    const el=ref.current; if(!el||e.pointerType!=='mouse') return;
    const r=el.getBoundingClientRect();
    el.style.setProperty('--mx',`${e.clientX-r.left}px`);
    el.style.setProperty('--my',`${e.clientY-r.top}px`);
  },[]);
  return {ref,onPointerMove};
}
/** Realistic 3D card tilt: rotate + depth + spotlight + glass shine. */
export function useCardTilt<T extends HTMLElement = HTMLElement>(max=8){
  return useSpringVars<T>(useCallback((x:number,y:number)=>({
    '--cry':`${(x*max).toFixed(2)}deg`,
    '--crx':`${(-y*max).toFixed(2)}deg`,
    '--gx':`${((x+.5)*100).toFixed(1)}%`,
    '--gy':`${((y+.5)*100).toFixed(1)}%`,
    '--ix':`${(x*-14).toFixed(1)}px`,
    '--iy':`${(y*-14).toFixed(1)}px`,
  }),[max]));
}

'use client';
import {useEffect,useState} from 'react';
/** rAF-throttled scroll progress; state updates only on real change. */
export function useScrollProgress(){
 const [progress,setProgress]=useState(0);
 useEffect(()=>{
  let raf=0,last=-1;
  const update=()=>{raf=0;const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;const v=max>0?Math.round((h.scrollTop/max)*100):0;if(v!==last){last=v;setProgress(v);}};
  const on=()=>{if(!raf)raf=requestAnimationFrame(update);};
  update();window.addEventListener('scroll',on,{passive:true});
  return ()=>{window.removeEventListener('scroll',on);cancelAnimationFrame(raf);};
 },[]);
 return progress;
}

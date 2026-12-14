'use client';
import {useEffect,useState} from 'react';
export function useScrollProgress(){
 const [progress,setProgress]=useState(0);
 useEffect(()=>{const on=()=>{const h=document.documentElement;const max=h.scrollHeight-h.clientHeight;setProgress(max>0?(h.scrollTop/max)*100:0)};on();window.addEventListener('scroll',on,{passive:true});return ()=>window.removeEventListener('scroll',on)},[]);
 return progress;
}

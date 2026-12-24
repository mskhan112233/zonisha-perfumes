'use client';
import {useScrollProgress} from '@/hooks/useScrollProgress';
import {useScrolled} from '@/hooks/useScrolled';
import {DISPLAY_NUMBER,WHATSAPP_NUMBER} from '@/data/products';
export default function Header({count,onCart,shopCount=26}:{count:number;onCart:()=>void;shopCount?:number}){
 const progress=useScrollProgress();
 const scrolled=useScrolled();
 return <header className={scrolled?'header scrolled':'header'}><div className='progress' style={{transform:`scaleX(${progress/100})`}}/>
  <a className='logo' href='#top'><span className='logoMark'>Z</span><span>ZONISHA<small>PERFUMES</small></span></a>
  <nav className='nav'><a href='#top'>Main Product</a><a href='#shop'>Shop {shopCount}</a></nav>
  <div className='headerActions'>
   <a className='waBtn' href={`https://wa.me/${WHATSAPP_NUMBER}`} target='_blank' rel='noreferrer'>WhatsApp <span className='waNum'>{DISPLAY_NUMBER}</span></a>
   <button className='cartBtn' onClick={onCart} aria-label='Open cart'>Cart <span key={count}>{count}</span></button>
  </div></header>;
}

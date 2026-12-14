'use client';
import Image from 'next/image';
import {mainProduct} from '@/data/products';
import {imaginationImage} from '@/data/imaginationImage';
import {site} from '@/data/site';
import Button from '@/components/ui/Button';
import Price from '@/components/ui/Price';
import {whatsappLink} from '@/lib/format';
import {useTilt} from '@/hooks/useTilt';
import {useParallax} from '@/hooks/useParallax';
export default function Hero({onAdd}:{onAdd:()=>void}){
 const dust=Array.from({length:34},(_,i)=>({left:(i*47)%100,size:2+(i%5)*2,dur:7+(i%7)*1.6,delay:(i%11)*0.9,depth:i%3}));
 const par=useParallax<HTMLElement>();
 const tilt=useTilt<HTMLDivElement>(10);
 const letters=site.heroTitle.split('');
 return <section className='hero' id='top' ref={par}>
  <div className='goldMesh' aria-hidden='true'/><div className='lightSweep' aria-hidden='true'/>
  <div className='orb orbA' aria-hidden='true'/><div className='orb orbB' aria-hidden='true'/><div className='orb orbC' aria-hidden='true'/>
  <div className='dust' aria-hidden='true'>{dust.map((d,i)=><i key={i} className={'depth'+d.depth} style={{left:d.left+'%',width:d.size,height:d.size,animationDuration:d.dur+'s',animationDelay:d.delay+'s'}}/>)}</div>
  <div className='heroText'><p className='eyebrow'>ZONISHA PERFUMES — MAIN PRODUCT</p>
   <h1 className='letterReveal' aria-label={site.heroTitle}>{letters.map((l,i)=><span key={i} aria-hidden='true' style={{animationDelay:`${0.12+i*0.055}s`}}>{l}</span>)}</h1><h2>{site.heroSub}</h2><p>{site.heroText}</p>
   <Price price={mainProduct.price} oldPrice={mainProduct.oldPrice}/>
   <div className='heroBtns'><Button onClick={onAdd}>Add to Cart</Button>
   <a className='btn btn-outline' href={whatsappLink('Assalam o Alaikum! I want to order Imagination Extrait de Parfum 35 ML.')} target='_blank' rel='noreferrer'>Order on WhatsApp</a></div>
   <div className='trust'><span>Long Lasting</span><span>Cash on Delivery</span><span>All Pakistan Delivery</span></div>
  </div>
  <div className='heroImg tiltWrap' ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave}>
   <div className='heroStage'>
    <div className='heroGlow' aria-hidden='true'/>
    <div className='tiltCard'><Image src={imaginationImage} alt='Zonisha Imagination Extrait de Parfum 35 ML' width={420} height={760} priority/><span className='glassShine' aria-hidden='true'/><span className='bottleSweep' aria-hidden='true'/></div>
    <div className='heroReflection' aria-hidden='true'><Image src={imaginationImage} alt='' width={420} height={760}/></div>
    <div className='floorShadow' aria-hidden='true'/>
   </div>
  </div>
 </section>;
}

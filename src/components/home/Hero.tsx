import Image from 'next/image';
import {mainProduct} from '@/data/products';
import {imaginationImage} from '@/data/imaginationImage';
import {site} from '@/data/site';
import Button from '@/components/ui/Button';
import Price from '@/components/ui/Price';
import {whatsappLink} from '@/lib/format';
export default function Hero({onAdd}:{onAdd:()=>void}){
 const dust=Array.from({length:22},(_,i)=>({left:(i*47)%100,size:3+(i%4)*2,dur:7+(i%7)*1.6,delay:(i%11)*0.9}));
 return <section className='hero' id='top'>
  <div className='dust' aria-hidden='true'>{dust.map((d,i)=><i key={i} style={{left:d.left+'%',width:d.size,height:d.size,animationDuration:d.dur+'s',animationDelay:d.delay+'s'}}/>)}</div>
  <div className='heroText'><p className='eyebrow'>ZONISHA PERFUMES — MAIN PRODUCT</p>
   <h1>{site.heroTitle}</h1><h2>{site.heroSub}</h2><p>{site.heroText}</p>
   <Price price={mainProduct.price} oldPrice={mainProduct.oldPrice}/>
   <div className='heroBtns'><Button onClick={onAdd}>Add to Cart</Button>
   <a className='btn btn-outline' href={whatsappLink('Assalam o Alaikum! I want to order Imagination Extrait de Parfum 35 ML.')} target='_blank' rel='noreferrer'>Order on WhatsApp</a></div>
   <div className='trust'><span>Long Lasting</span><span>Cash on Delivery</span><span>All Pakistan Delivery</span></div>
  </div>
  <div className='heroImg'><Image src={imaginationImage} alt='Zonisha Imagination Extrait de Parfum 35 ML' width={420} height={760} priority/></div>
 </section>;
}

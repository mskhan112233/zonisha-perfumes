import type {Product} from '@/types/product';
import ProductCard from './ProductCard';
import Reveal from '@/components/ui/Reveal';
export default function ProductGrid({products,onAdd,onView}:{products:Product[];onAdd:(p:Product)=>void;onView:(p:Product)=>void}){
 if(!products.length)return <p className='empty'>No perfume found. Try another category.</p>;
 return <div className='grid'>{products.map((p,i)=><Reveal key={p.id} delay={(i%8)*70}><ProductCard product={p} onAdd={onAdd} onView={onView}/></Reveal>)}</div>;
}

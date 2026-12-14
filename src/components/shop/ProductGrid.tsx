import type {Product} from '@/types/product';
import ProductCard from './ProductCard';
export default function ProductGrid({products,onAdd,onView}:{products:Product[];onAdd:(p:Product)=>void;onView:(p:Product)=>void}){
 if(!products.length)return <p className='empty'>No perfume found. Try another category.</p>;
 return <div className='grid'>{products.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onView={onView}/>)}</div>;
}

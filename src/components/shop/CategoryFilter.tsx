import {categories} from '@/data/products';
export default function CategoryFilter({value,onChange}:{value:string;onChange:(c:string)=>void}){return <div className='filters'>{categories.map(c=><button key={c} className={value===c?'chip active':'chip'} onClick={()=>onChange(c)}>{c}</button>)}</div>}

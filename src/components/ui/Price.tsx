import {formatPrice} from '@/lib/format';
export default function Price({price,oldPrice}:{price:number;oldPrice?:number}){return <div className='price'><strong>{formatPrice(price)}</strong>{oldPrice&&<s>{formatPrice(oldPrice)}</s>}</div>}

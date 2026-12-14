'use client';
import {useState,useMemo} from 'react';
import {products} from '@/data/products';
export function useProductFilter(){
 const [category,setCategory]=useState<string>('All');
 const [query,setQuery]=useState('');
 const filtered=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&(p.name+' '+p.notes+' '+p.category).toLowerCase().includes(query.toLowerCase())),[category,query]);
 return {category,setCategory,query,setQuery,filtered};
}

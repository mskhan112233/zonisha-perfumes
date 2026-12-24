'use client';
import {useState,useMemo} from 'react';
import type {Product} from '@/types/product';
export function useProductFilter(products:Product[]){
 const [category,setCategory]=useState<string>('All');
 const [query,setQuery]=useState('');
 const filtered=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&(p.name+' '+p.notes+' '+p.category).toLowerCase().includes(query.toLowerCase())),[products,category,query]);
 return {category,setCategory,query,setQuery,filtered};
}

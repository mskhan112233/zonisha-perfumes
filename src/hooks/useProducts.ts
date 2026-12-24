'use client';
import { useEffect, useState } from 'react';
import { products as defaultProducts } from '@/data/products';
import { loadProducts } from '@/lib/productStore';
import type { Product } from '@/types/product';

/**
 * Original static products first (page looks exactly as before),
 * then admin-saved products from this browser, if any.
 */
export function useProducts(): Product[] {
  const [list, setList] = useState<Product[]>(defaultProducts);
  useEffect(() => {
    setList(loadProducts());
  }, []);
  return list;
}

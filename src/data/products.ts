import {imaginationImage} from './imaginationImage';
import type { Product } from '@/types/product';
export const WHATSAPP_NUMBER='923033066369';
export const DISPLAY_NUMBER='0303-3066369';
export const products: Product[] = [
  {id:1,name:"Imagination",category:"Unisex",notes:"Bergamot, Ginger, Amber",price:3499,oldPrice:4999,size:"35 ML",color:"#0ea5e9",badge:"Main Product",rating:4.9,image:imaginationImage},
  {id:2,name:"Royal Oud",category:"Men",notes:"Oud, Leather, Amber",price:3999,oldPrice:5499,size:"50 ML",color:"#92400e",badge:"Bestseller",rating:4.8},
  {id:3,name:"Rose Velvet",category:"Women",notes:"Rose, Peony, Musk",price:2899,oldPrice:3999,size:"50 ML",color:"#e11d48",badge:"",rating:4.7},
  {id:4,name:"Blue Ocean",category:"Men",notes:"Sea Salt, Citrus, Cedar",price:2499,oldPrice:3499,size:"50 ML",color:"#0369a1",badge:"",rating:4.6},
  {id:5,name:"Golden Musk",category:"Unisex",notes:"Musk, Vanilla, Sandalwood",price:3199,oldPrice:4299,size:"50 ML",color:"#d97706",badge:"",rating:4.8},
  {id:6,name:"Jasmine Pearl",category:"Women",notes:"Jasmine, White Flowers",price:2699,oldPrice:3699,size:"50 ML",color:"#f59e0b",badge:"",rating:4.6},
  {id:7,name:"Black Panther",category:"Men",notes:"Spice, Leather, Vetiver",price:3799,oldPrice:4999,size:"50 ML",color:"#111827",badge:"Bestseller",rating:4.9},
  {id:8,name:"Orchid Dream",category:"Women",notes:"Orchid, Vanilla, Amber",price:3299,oldPrice:4499,size:"50 ML",color:"#9333ea",badge:"",rating:4.7},
  {id:9,name:"Citrus Splash",category:"Unisex",notes:"Lemon, Orange, Mint",price:1999,oldPrice:2799,size:"50 ML",color:"#84cc16",badge:"",rating:4.5},
  {id:10,name:"Sandalwood Royal",category:"Men",notes:"Sandalwood, Cardamom",price:3499,oldPrice:4799,size:"50 ML",color:"#b45309",badge:"",rating:4.7},
  {id:11,name:"Pink Blossom",category:"Women",notes:"Cherry Blossom, Musk",price:2399,oldPrice:3299,size:"50 ML",color:"#ec4899",badge:"",rating:4.6},
  {id:12,name:"Amber Night",category:"Unisex",notes:"Amber, Tonka, Vanilla",price:3599,oldPrice:4899,size:"50 ML",color:"#78350f",badge:"",rating:4.8},
  {id:13,name:"Fresh Aqua Spray",category:"Body Spray",notes:"Aqua, Citrus, Musk",price:899,oldPrice:1299,size:"200 ML",color:"#06b6d4",badge:"",rating:4.4},
  {id:14,name:"Sport Energy Spray",category:"Body Spray",notes:"Mint, Bergamot, Musk",price:899,oldPrice:1299,size:"200 ML",color:"#22c55e",badge:"",rating:4.4},
  {id:15,name:"Floral Mist Spray",category:"Body Spray",notes:"Rose, Jasmine, Musk",price:949,oldPrice:1399,size:"200 ML",color:"#f472b6",badge:"",rating:4.5},
  {id:16,name:"Oud Attar",category:"Attar",notes:"Pure Oud, Amber",price:1499,oldPrice:1999,size:"12 ML",color:"#451a03",badge:"",rating:4.8},
  {id:17,name:"Musk Attar",category:"Attar",notes:"White Musk",price:1199,oldPrice:1699,size:"12 ML",color:"#e5e7eb",badge:"",rating:4.7},
  {id:18,name:"Rose Attar",category:"Attar",notes:"Taif Rose",price:1299,oldPrice:1799,size:"12 ML",color:"#be123c",badge:"",rating:4.7},
  {id:19,name:"Vanilla Dream",category:"Women",notes:"Vanilla, Caramel, Musk",price:2799,oldPrice:3799,size:"50 ML",color:"#fbbf24",badge:"",rating:4.6},
  {id:20,name:"Leather Luxe",category:"Men",notes:"Leather, Tobacco, Amber",price:4199,oldPrice:5599,size:"50 ML",color:"#7c2d12",badge:"Premium",rating:4.9},
  {id:21,name:"Green Tea Fresh",category:"Unisex",notes:"Green Tea, Lemon, Musk",price:2199,oldPrice:2999,size:"50 ML",color:"#16a34a",badge:"",rating:4.5},
  {id:22,name:"Lavender Calm",category:"Women",notes:"Lavender, Vanilla",price:2499,oldPrice:3399,size:"50 ML",color:"#8b5cf6",badge:"",rating:4.6},
  {id:23,name:"Spice Market",category:"Men",notes:"Cinnamon, Clove, Amber",price:3299,oldPrice:4399,size:"50 ML",color:"#ea580c",badge:"",rating:4.7},
  {id:24,name:"Pearl White",category:"Women",notes:"White Flowers, Musk",price:2999,oldPrice:4099,size:"50 ML",color:"#f8fafc",badge:"",rating:4.7},
  {id:25,name:"Midnight Blue",category:"Men",notes:"Blue Notes, Amber, Musk",price:3699,oldPrice:4999,size:"50 ML",color:"#1e3a8a",badge:"Bestseller",rating:4.8},
  {id:26,name:"Luxury Gift Set",category:"Gift Set",notes:"Imagination + Royal Oud + Rose Velvet",price:7999,oldPrice:10999,size:"3 x 35 ML",color:"#ca8a04",badge:"Gift",rating:5.0},
];
export const mainProduct = products[0];
export const categories = ['All','Men','Women','Unisex','Body Spray','Attar','Gift Set'] as const;

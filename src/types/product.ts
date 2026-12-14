export type Category='Men'|'Women'|'Unisex'|'Body Spray'|'Attar'|'Gift Set';
export interface Product{id:number;name:string;category:Category;notes:string;price:number;oldPrice?:number;size:string;color:string;badge?:string;rating:number;image?:string}
export interface CartItem{product:Product;qty:number;size:string}

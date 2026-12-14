export const formatPrice=(n:number)=>'Rs '+n.toLocaleString('en-PK');
export const whatsappLink=(msg:string)=>`https://wa.me/923033066369?text=${encodeURIComponent(msg)}`;

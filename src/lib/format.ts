export const formatPrice=(n:number)=>'Rs '+n.toLocaleString('en-PK');
export const whatsappLink=(msg:string)=>`https://wa.me/923489598925?text=${encodeURIComponent(msg)}`;

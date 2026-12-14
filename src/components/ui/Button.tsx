import type {ButtonHTMLAttributes,ReactNode} from 'react';
export default function Button({children,variant='gold',...props}:{children:ReactNode;variant?:'gold'|'outline'|'dark'}&ButtonHTMLAttributes<HTMLButtonElement>){return <button className={`btn btn-${variant}`} {...props}>{children}</button>}

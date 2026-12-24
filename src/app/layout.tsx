import type {Metadata,Viewport} from 'next';
import './globals.css';
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#070b14'};
export const metadata:Metadata={title:'Zonisha Perfumes — Imagination',description:'Zonisha Imagination Extrait de Parfum 35 ML and 25 more luxury perfumes. Order on WhatsApp 0348-9598925.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body>{children}</body></html>}

import type { Metadata } from 'next';
import AdminPanel from '@/components/admin/AdminPanel';
import './admin.css';

export const metadata: Metadata = {
  title: 'Zonisha Perfumes — Admin',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}

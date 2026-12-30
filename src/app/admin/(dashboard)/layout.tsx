import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { auth, isAdminSession } from '@/auth';
import AdminShell from '@/components/admin/admin-shell';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  // Second check after src/proxy.ts, in case a request ever bypasses it
  if (!isAdminSession(await auth())) redirect('/login');

  return <AdminShell>{children}</AdminShell>;
}

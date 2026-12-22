import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { DeskShell } from '@/components/desk/DeskShell';

export const metadata: Metadata = { title: 'MARSA: dashboard' };

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DeskShell>{children}</DeskShell>;
}

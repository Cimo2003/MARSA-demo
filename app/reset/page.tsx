'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { demo } from '@/lib/demo-store';

/** Clears the demo data (account, stores, language) and goes back to the landing page. */
export default function ResetPage() {
  const router = useRouter();
  useEffect(() => {
    demo.reset();
    router.replace('/');
  }, [router]);
  return null;
}

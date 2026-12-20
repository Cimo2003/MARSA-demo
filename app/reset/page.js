'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Demo } from '@/lib/demo';

// Clears the demo data (account, stores, language) and goes back to the landing page.
export default function Reset() {
  const router = useRouter();
  useEffect(() => {
    Demo.markReady();
    Demo.reset();
    router.replace('/');
  }, [router]);
  return null;
}

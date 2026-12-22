import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ShopScreen } from '@/components/shop/ShopScreen';

export const metadata: Metadata = { title: 'Store', robots: { index: false } };

/** The store shoppers see: /shop, /shop?product=p2, /shop?page=lp1. */
export default function ShopPage() {
  return (
    <Suspense>
      <ShopScreen />
    </Suspense>
  );
}

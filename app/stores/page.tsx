import type { Metadata } from 'next';
import { StorePickerScreen } from '@/components/stores/StorePickerScreen';

export const metadata: Metadata = { title: 'MARSA: choose a store' };

export default function StoresPage() {
  return <StorePickerScreen />;
}

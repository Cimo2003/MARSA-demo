import type { Metadata } from 'next';
import { StoreSetupScreen } from '@/components/onboarding/StoreSetupScreen';

export const metadata: Metadata = { title: 'MARSA: set up your store' };

export default function StoreSetupPage() {
  return <StoreSetupScreen />;
}

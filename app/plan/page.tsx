import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PlanScreen } from '@/components/onboarding/plan/PlanScreen';

export const metadata: Metadata = { title: 'MARSA: plan and payment' };

export default function PlanPage() {
  // PlanScreen reads ?store= from the URL, which needs a Suspense boundary to prerender.
  return (
    <Suspense>
      <PlanScreen />
    </Suspense>
  );
}

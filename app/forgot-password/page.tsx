import type { Metadata } from 'next';
import { ForgotPasswordScreen } from '@/components/auth/ForgotPasswordScreen';

export const metadata: Metadata = { title: 'MARSA: reset your password' };

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen />;
}

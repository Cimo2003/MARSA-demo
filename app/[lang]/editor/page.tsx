import type { Metadata } from 'next';
import { EditorScreen } from '@/components/desk/editor/EditorScreen';

export const metadata: Metadata = { title: 'MARSA: store builder' };

export default function EditorPage() {
  return <EditorScreen />;
}

// Wilayas named in the landing page examples.
import type { Tri } from '@/lib/i18n';

export const WILAYAS = {
  alg: ['Alger', 'Alger', 'الجزائر'],
  ora: ['Oran', 'Oran', 'وهران'],
  set: ['Sétif', 'Sétif', 'سطيف'],
  tiz: ['Tizi Ouzou', 'Tizi Ouzou', 'تيزي وزو'],
  con: ['Constantine', 'Constantine', 'قسنطينة'],
  bli: ['Blida', 'Blida', 'البليدة'],
  tam: ['Tamanrasset', 'Tamanrasset', 'تمنراست'],
  ann: ['Annaba', 'Annaba', 'عنابة'],
  bej: ['Béjaïa', 'Béjaïa', 'بجاية'],
} as const satisfies Record<string, Tri>;

export type WilayaId = keyof typeof WILAYAS;

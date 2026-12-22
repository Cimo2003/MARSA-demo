// The 58 wilayas, in official order, with a delivery zone for default prices.
import type { Lang } from '@/lib/i18n';

export type Zone = 'capital' | 'north' | 'highlands' | 'south' | 'far';

export interface Wilaya {
  code: number;
  fr: string;
  ar: string;
  zone: Zone;
}

const W: Array<[string, string, Zone]> = [
  ['Adrar', 'أدرار', 'far'],
  ['Chlef', 'الشلف', 'north'],
  ['Laghouat', 'الأغواط', 'south'],
  ['Oum El Bouaghi', 'أم البواقي', 'highlands'],
  ['Batna', 'باتنة', 'highlands'],
  ['Béjaïa', 'بجاية', 'north'],
  ['Biskra', 'بسكرة', 'south'],
  ['Béchar', 'بشار', 'far'],
  ['Blida', 'البليدة', 'north'],
  ['Bouira', 'البويرة', 'north'],
  ['Tamanrasset', 'تمنراست', 'far'],
  ['Tébessa', 'تبسة', 'highlands'],
  ['Tlemcen', 'تلمسان', 'north'],
  ['Tiaret', 'تيارت', 'highlands'],
  ['Tizi Ouzou', 'تيزي وزو', 'north'],
  ['Alger', 'الجزائر', 'capital'],
  ['Djelfa', 'الجلفة', 'highlands'],
  ['Jijel', 'جيجل', 'north'],
  ['Sétif', 'سطيف', 'highlands'],
  ['Saïda', 'سعيدة', 'highlands'],
  ['Skikda', 'سكيكدة', 'north'],
  ['Sidi Bel Abbès', 'سيدي بلعباس', 'north'],
  ['Annaba', 'عنابة', 'north'],
  ['Guelma', 'قالمة', 'north'],
  ['Constantine', 'قسنطينة', 'north'],
  ['Médéa', 'المدية', 'north'],
  ['Mostaganem', 'مستغانم', 'north'],
  ["M'Sila", 'المسيلة', 'highlands'],
  ['Mascara', 'معسكر', 'north'],
  ['Ouargla', 'ورقلة', 'south'],
  ['Oran', 'وهران', 'north'],
  ['El Bayadh', 'البيض', 'highlands'],
  ['Illizi', 'إليزي', 'far'],
  ['Bordj Bou Arréridj', 'برج بوعريريج', 'highlands'],
  ['Boumerdès', 'بومرداس', 'north'],
  ['El Tarf', 'الطارف', 'north'],
  ['Tindouf', 'تندوف', 'far'],
  ['Tissemsilt', 'تيسمسيلت', 'highlands'],
  ['El Oued', 'الوادي', 'south'],
  ['Khenchela', 'خنشلة', 'highlands'],
  ['Souk Ahras', 'سوق أهراس', 'highlands'],
  ['Tipaza', 'تيبازة', 'north'],
  ['Mila', 'ميلة', 'north'],
  ['Aïn Defla', 'عين الدفلى', 'north'],
  ['Naâma', 'النعامة', 'highlands'],
  ['Aïn Témouchent', 'عين تموشنت', 'north'],
  ['Ghardaïa', 'غرداية', 'south'],
  ['Relizane', 'غليزان', 'north'],
  ['Timimoun', 'تيميمون', 'far'],
  ['Bordj Badji Mokhtar', 'برج باجي مختار', 'far'],
  ['Ouled Djellal', 'أولاد جلال', 'south'],
  ['Béni Abbès', 'بني عباس', 'far'],
  ['In Salah', 'عين صالح', 'far'],
  ['In Guezzam', 'عين قزام', 'far'],
  ['Touggourt', 'تقرت', 'south'],
  ['Djanet', 'جانت', 'far'],
  ["El M'Ghair", 'المغير', 'south'],
  ['El Meniaa', 'المنيعة', 'south'],
];

export const WILAYAS: readonly Wilaya[] = W.map(([fr, ar, zone], i) => ({ code: i + 1, fr, ar, zone }));

export const wilayaName = (code: number, lang: Lang) => {
  const w = WILAYAS[code - 1];
  return w ? (lang === 'ar' ? w.ar : w.fr) : '';
};

/** Default delivery prices per zone, in dinars: [home, stop desk]. */
export const ZONE_PRICES: Record<Zone, readonly [number, number]> = {
  capital: [400, 300],
  north: [600, 400],
  highlands: [750, 500],
  south: [1000, 700],
  far: [1400, 1000],
};

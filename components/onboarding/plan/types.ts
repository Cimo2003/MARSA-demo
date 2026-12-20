import type { Copy } from '@/lib/i18n';
import type { planCopy } from '@/content/plan';

export type PlanCopy = Copy<typeof planCopy>;

export type BillingType = 'person' | 'company';
export type BillingField = 'bName' | 'bCo' | 'bNif' | 'bRc' | 'bWil' | 'bAddr';

export interface Billing {
  type: BillingType;
  /** null until edited: shows the signed-up person's name. */
  bName: string | null;
  bCo: string;
  bNif: string;
  bRc: string;
  bWil: string;
  bAddr: string;
}

export const EMPTY_BILLING: Billing = { type: 'person', bName: null, bCo: '', bNif: '', bRc: '', bWil: '', bAddr: '' };

export const REQUIRED_FIELDS: Record<BillingType, BillingField[]> = {
  person: ['bName', 'bWil', 'bAddr'],
  company: ['bCo', 'bNif', 'bRc', 'bWil', 'bAddr'],
};

export interface Receipt {
  name: string;
  size: number;
  /** Object URL for image previews, '' for PDFs. */
  previewUrl: string;
}

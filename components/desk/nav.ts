// The dashboard's sections, in menu order (merchant dashboard plan, "Navigation").
import type { ScreenId } from './DeskProvider';
import { IcBag, IcBox, IcCard, IcChart, IcGear, IcHome, IcMegaphone, IcSparkle, IcStore, IcTruck, IcUsers } from './icons';

export const BASE = '/dashboard';

export const NAV: ReadonlyArray<{ id: ScreenId; href: string; Icon: typeof IcHome }> = [
  { id: 'home', href: BASE, Icon: IcHome },
  { id: 'store', href: `${BASE}/store`, Icon: IcStore },
  { id: 'products', href: `${BASE}/products`, Icon: IcBox },
  { id: 'orders', href: `${BASE}/orders`, Icon: IcBag },
  { id: 'customers', href: `${BASE}/customers`, Icon: IcUsers },
  { id: 'delivery', href: `${BASE}/delivery`, Icon: IcTruck },
  { id: 'marketing', href: `${BASE}/marketing`, Icon: IcMegaphone },
  { id: 'analytics', href: `${BASE}/analytics`, Icon: IcChart },
  { id: 'assistant', href: `${BASE}/assistant`, Icon: IcSparkle },
];

export const NAV_FOOT: ReadonlyArray<{ id: ScreenId; href: string; Icon: typeof IcHome }> = [
  { id: 'settings', href: `${BASE}/settings`, Icon: IcGear },
  { id: 'billing', href: `${BASE}/billing`, Icon: IcCard },
];

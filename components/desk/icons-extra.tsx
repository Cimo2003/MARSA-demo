// Re-exports used by the dashboard, so screens import every icon from one place.
import { WhatsAppIcon, type IconProps } from '@/components/icons';

export * from './icons';

/** WhatsApp in the text colour; pass `brand` for the green logo. */
export const IcWhatsApp = ({ brand, ...p }: IconProps & { brand?: boolean }) => <WhatsAppIcon mono={!brand} {...p} />;

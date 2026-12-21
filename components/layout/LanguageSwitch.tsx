'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useLang, switchLangPath } from '@/lib/lang-context';
import { LANGS, type Lang } from '@/lib/i18n';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

interface LanguageSwitchProps {
  label: string;
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
  /** Show "English" instead of "EN". */
  fullNames?: boolean;
  onChange?: (lang: Lang) => void;
  className?: string;
}

/** EN / ع / FR. Opens the same page under /en, /ar or /fr, keeping its query string. */
export function LanguageSwitch({ label, tone, size, fullNames, onChange, className }: LanguageSwitchProps) {
  const lang = useLang();
  const pathname = usePathname();
  const router = useRouter();
  return (
    <SegmentedControl
      label={label}
      tone={tone}
      size={size}
      className={className}
      value={lang}
      onChange={(l) => {
        onChange?.(l);
        // Read at click time, so the switch never holds back static rendering.
        router.replace(switchLangPath(pathname, l) + window.location.search, { scroll: false });
      }}
      options={LANGS.map((l) => ({
        value: l.code,
        label: fullNames ? l.name : l.short,
        ariaLabel: fullNames ? undefined : l.name,
        lang: l.code,
      }))}
    />
  );
}

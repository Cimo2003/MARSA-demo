'use client';
import { demo, useLang } from '@/lib/demo-store';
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

/** EN / ع / FR. The choice is saved and follows the visitor to every screen. */
export function LanguageSwitch({ label, tone, size, fullNames, onChange, className }: LanguageSwitchProps) {
  const lang = useLang();
  return (
    <SegmentedControl
      label={label}
      tone={tone}
      size={size}
      className={className}
      value={lang}
      onChange={(l) => {
        demo.setLang(l);
        onChange?.(l);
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

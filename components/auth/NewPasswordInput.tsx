'use client';
import type { ChangeEvent } from 'react';
import { useCopy } from '@/lib/use-copy';
import { passwordScore } from '@/lib/validation';
import { commonCopy, passwordStrengthCopy } from '@/content/common';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { PasswordStrength } from '@/components/ui/PasswordStrength';

/** Password input for a new password, with the strength meter under it. */
export function NewPasswordInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}) {
  const { c } = useCopy(commonCopy);
  const { c: s } = useCopy(passwordStrengthCopy);
  const score = passwordScore(value);
  return (
    <>
      <PasswordInput
        name="password"
        autoComplete="new-password"
        dir="ltr"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        showLabel={c.show}
        hideLabel={c.hide}
      />
      <PasswordStrength score={score} label={[s.pw0, s.pw1, s.pw2, s.pw3][score]!} />
    </>
  );
}

import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { SmartLink, type SmartLinkProps } from './SmartLink';

export type ButtonVariant = 'primary' | 'dark' | 'ghost' | 'light' | 'ghostDark';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white font-medium hover:bg-brand-hover',
  dark: 'bg-ink text-white font-medium hover:bg-ink-hover',
  ghost: 'bg-white text-ink inset-ring inset-ring-edge hover:inset-ring-[1.5px] hover:inset-ring-ink',
  light: 'bg-brand-soft text-navy font-medium hover:bg-brand-pale',
  ghostDark:
    'bg-transparent text-night-text inset-ring inset-ring-night-ring hover:inset-ring-[1.5px] hover:inset-ring-night-text',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-[42px] px-[18px] text-[15px] rounded-[9px]',
  md: 'min-h-[52px] px-6',
  lg: 'min-h-[54px] px-[30px] text-[17px]',
};

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Full width. */
  block?: boolean;
}

export function buttonStyles({ variant = 'primary', size = 'md', block }: StyleProps = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2.5 rounded-[10px] text-center no-underline',
    'transition-[background-color,box-shadow] duration-150 disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    block && 'flex w-full',
  );
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleProps;

export function Button({ variant, size, block, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={cn(buttonStyles({ variant, size, block }), className)} {...rest} />;
}

export type ButtonLinkProps = SmartLinkProps & StyleProps;

/** Looks like a button, navigates like a link. */
export function ButtonLink({ variant, size, block, className, ...rest }: ButtonLinkProps) {
  return <SmartLink className={cn(buttonStyles({ variant, size, block }), className)} {...rest} />;
}

/** A button that reads as a text link ("Send it again", "Change number"). */
export function LinkButton({ className, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cn('p-0 font-medium text-brand hover:underline', className)} {...rest} />;
}

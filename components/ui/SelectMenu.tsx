'use client';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/cn';
import { CheckIcon, ChevronDownIcon } from '@/components/icons';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectMenuProps<T extends string> {
  options: ReadonlyArray<SelectOption<T>>;
  value: T | null;
  onChange: (value: T) => void;
  placeholder: string;
  /** id of the visible label. */
  labelledBy: string;
}

/**
 * A custom drop-down (ARIA listbox) with full keyboard support:
 * arrows to move, Home / End, Enter or Space to pick, Escape or Tab to close.
 */
export function SelectMenu<T extends string>({
  options,
  value,
  onChange,
  placeholder,
  labelledBy,
}: SelectMenuProps<T>) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const [active, setActive] = useState(selectedIndex);
  const selected = options.find((o) => o.value === value);

  // Close when clicking anywhere else on the page.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const pick = (i: number) => {
    const o = options[i];
    if (o) onChange(o.value);
    setOpen(false);
  };
  const toggle = () => {
    setActive(selectedIndex);
    setOpen((v) => !v);
  };

  function onKeyDown(e: KeyboardEvent) {
    const n = options.length;
    switch (e.key) {
      case 'Escape':
      case 'Tab':
        setOpen(false);
        return;
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!open) return toggle();
        setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : n - 1)) % n);
        return;
      case 'Home':
      case 'End':
        if (!open) return;
        e.preventDefault();
        setActive(e.key === 'Home' ? 0 : n - 1);
        return;
      case 'Enter':
      case ' ':
        if (!open) return;
        e.preventDefault();
        pick(active);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={labelledBy}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        className={cn(
          'flex min-h-[52px] w-full items-center gap-3 rounded-[10px] border bg-white px-3.5 py-2 text-start text-ink',
          open ? 'border-brand ring-3 ring-brand/15' : 'border-edge hover:border-faint',
        )}
      >
        <span className="flex min-w-0 flex-1 flex-col">
          {selected ? (
            <span className="font-medium">{selected.label}</span>
          ) : (
            <span className="text-faint">{placeholder}</span>
          )}
        </span>
        <ChevronDownIcon className={cn('text-muted transition-transform duration-150', open && 'rotate-180')} />
      </button>
      {open && (
        <div
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={labelledBy}
          className="absolute inset-x-0 top-[calc(100%+8px)] z-10 flex flex-col gap-0.5 rounded-xl border border-line bg-white p-1.5 shadow-[0_24px_48px_-18px_rgb(11_21_51/0.3)]"
        >
          {options.map((o, i) => {
            const isSelected = o.value === value;
            return (
              <button
                key={o.value}
                id={`${id}-opt-${i}`}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={isSelected}
                onClick={() => pick(i)}
                className={cn(
                  'flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 py-2 text-start text-[15.5px] font-medium text-ink hover:bg-[#F3F5FB]',
                  isSelected && 'bg-mist',
                  i === active && 'bg-[#F3F5FB] inset-ring-[1.5px] inset-ring-brand',
                )}
              >
                <span className="flex-1">{o.label}</span>
                {isSelected && <CheckIcon strokeWidth={2.2} className="text-brand" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

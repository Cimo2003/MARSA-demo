'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/cn';
import { demo, fullName, initialsOf } from '@/lib/demo-store';
import { LANGS } from '@/lib/i18n';
import { switchLangPath } from '@/lib/lang-context';
import { ROUTES } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { commonCopy } from '@/content/common';
import { GridIcon, LogoutIcon, PlusIcon } from '@/components/icons';
import { SmartLink } from '@/components/ui/SmartLink';
import { Avatar } from '@/components/ui/Avatar';

const ITEM =
  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-[14.5px] text-ink no-underline outline-none hover:bg-mist focus-visible:bg-mist';

/** The initials button in the app header, and the menu it opens. */
export function AccountMenu() {
  const { c, lang, demo: state } = useCopy(commonCopy);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const pathname = usePathname();
  const router = useRouter();
  const name = fullName(state);
  const contact = state.account?.email || state.account?.phone;

  // Close on a click outside or on Escape (focus goes back to the button).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    root.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Arrow keys move between the menu's items.
  const onMenuKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = [...(root.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
    const i = items.indexOf(document.activeElement as HTMLElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length]?.focus();
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={c.accountMenu}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((o) => !o)}
        className="block cursor-pointer rounded-full outline-offset-2 transition-shadow hover:shadow-[0_0_0_3px_rgb(11_21_51/0.12)]"
      >
        <Avatar initials={initialsOf(name)} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={c.accountMenu}
          onKeyDown={onMenuKey}
          className="absolute end-0 top-[calc(100%+8px)] z-50 w-64 animate-pop rounded-xl border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgb(11_21_51/0.45)]"
        >
          <div className="flex items-center gap-2.5 px-2.5 pt-2 pb-2.5">
            <Avatar initials={initialsOf(name)} className="size-8 text-xs" />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[14.5px] font-medium">{name}</span>
              {contact && <span className="truncate text-[12.5px] text-muted">{contact}</span>}
            </span>
          </div>
          <div className="my-1 h-px bg-line" />
          <SmartLink role="menuitem" href={ROUTES.stores} className={ITEM} onClick={() => setOpen(false)}>
            <GridIcon size={17} className="text-muted" />
            {c.myStores}
          </SmartLink>
          <SmartLink role="menuitem" href={ROUTES.storeSetup} className={ITEM} onClick={() => setOpen(false)}>
            <PlusIcon size={17} className="text-muted" />
            {c.addStore}
          </SmartLink>
          <div className="my-1 h-px bg-line" />
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
            <span className="text-[13px] text-muted">{c.language}</span>
            <span className="flex gap-1">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  role="menuitem"
                  lang={l.code}
                  aria-label={l.name}
                  aria-current={l.code === lang ? 'true' : undefined}
                  onClick={() => {
                    setOpen(false);
                    router.replace(switchLangPath(pathname, l.code) + window.location.search, { scroll: false });
                  }}
                  className={cn(
                    'min-w-8 cursor-pointer rounded-md px-2 py-1 text-[12.5px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand',
                    l.code === lang ? 'bg-ink text-white' : 'text-ink hover:bg-mist',
                  )}
                >
                  {l.short}
                </button>
              ))}
            </span>
          </div>
          <div className="my-1 h-px bg-line" />
          <SmartLink
            role="menuitem"
            href={ROUTES.signIn}
            className={ITEM}
            onClick={() => {
              demo.signOut();
              setOpen(false);
            }}
          >
            <LogoutIcon size={17} className="text-muted" />
            {c.logOut}
          </SmartLink>
        </div>
      )}
    </div>
  );
}

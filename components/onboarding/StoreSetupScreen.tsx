'use client';
import { useState, type FormEvent } from 'react';
import { cn } from '@/lib/cn';
import { demo, takenSlugs } from '@/lib/demo-store';
import { errorSummary } from '@/lib/i18n';
import { ROUTES, STORE_DOMAIN } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { isValidSlug, slugify } from '@/lib/validation';
import { commonCopy } from '@/content/common';
import { storeSetupCopy } from '@/content/store-setup';
import { ChevronNextIcon, GlobeIcon } from '@/components/icons';
import { AppShell, SplitLayout } from '@/components/layout/AppShell';
import { Alert } from '@/components/ui/Alert';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Field, Input } from '@/components/ui/Field';
import { StepProgress } from '@/components/ui/StepProgress';
import { SuccessPanel, SuccessText } from '@/components/ui/SuccessPanel';
import { TitleBlock } from '@/components/ui/TitleBlock';
import { StorefrontPreview } from './StorefrontPreview';

/** Addresses nobody can take, on top of the stores that already exist. */
const RESERVED_SLUGS = ['marsa', 'shop', 'store', 'admin', 'test', 'boutique', 'www', 'app'];

type SlugStatus = 'empty' | 'arabic' | 'bad' | 'taken' | 'ok';

const STATUS_STYLE: Record<SlugStatus, { text: string; dot: string; border: string }> = {
  empty: { text: 'text-muted', dot: 'bg-muted', border: 'border-edge' },
  arabic: { text: 'text-warning', dot: 'bg-warning', border: 'border-edge' },
  bad: { text: 'text-danger-strong', dot: 'bg-danger-strong', border: 'border-danger-edge' },
  taken: { text: 'text-danger-strong', dot: 'bg-danger-strong', border: 'border-danger-edge' },
  ok: { text: 'text-success', dot: 'bg-success', border: 'border-success-edge ring-3 ring-success/10' },
};

export function StoreSetupScreen() {
  const { c, lang, demo: state } = useCopy(storeSetupCopy, { personalized: true });
  const { c: common } = useCopy(commonCopy);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEdited, setSlugEdited] = useState(false);
  const [errors, setErrors] = useState<Array<'fName' | 'fAddr'>>([]);
  const [created, setCreated] = useState(false);

  const arabicOnly = Boolean(name.trim()) && !slugify(name) && !slugEdited;
  const status: SlugStatus = !slug
    ? arabicOnly
      ? 'arabic'
      : 'empty'
    : !isValidSlug(slug)
      ? 'bad'
      : [...takenSlugs(state), ...RESERVED_SLUGS].includes(slug)
        ? 'taken'
        : 'ok';
  const statusText = { empty: c.st0, arabic: c.stArabic, bad: c.stBad, taken: c.stTaken, ok: c.stOk }[status];
  const style = STATUS_STYLE[status];

  function onName(v: string) {
    setName(v);
    if (!slugEdited) setSlug(slugify(v));
  }
  function onSlug(raw: string) {
    const v = raw
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
    setSlug(v);
    setSlugEdited(v.length > 0);
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    const missing: Array<'fName' | 'fAddr'> = [];
    if (!name.trim()) missing.push('fName');
    if (status !== 'ok') missing.push('fAddr');
    setErrors(missing);
    if (missing.length) return;
    demo.addStore(name.trim(), slug);
    setCreated(true);
  }

  const form = (
    <>
      <div className="flex flex-col gap-3 pb-7">
        <StepProgress label={c.stepOf} name={c.stepName} step={1} total={2} />
        <TitleBlock as="h1" size="lg" title={c.h1} lede={c.lede} className="mt-3.5 gap-3" />
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-[22px]">
        <Field label={c.fName} hint={c.fNameHint}>
          <Input
            name="store"
            value={name}
            onChange={(e) => onName(e.target.value)}
            maxLength={40}
            autoComplete="organization"
            placeholder={c.fNamePh}
          />
        </Field>
        <Field
          label={c.fAddr}
          hint={
            <span className={cn('flex items-center gap-2', style.text)}>
              <span className={cn('size-2 flex-none rounded-full', style.dot)} />
              {statusText}
            </span>
          }
        >
          <span
            dir="ltr"
            className={cn('flex items-stretch overflow-hidden rounded-[9px] border bg-white', style.border)}
          >
            <input
              name="slug"
              value={slug}
              onChange={(e) => onSlug(e.target.value)}
              maxLength={30}
              autoCapitalize="off"
              spellCheck={false}
              placeholder="atelier-lina"
              className="min-h-12 min-w-0 flex-1 bg-transparent ps-3.5 pe-1 text-left text-base font-normal text-ink outline-none"
            />
            <span className="inline-flex items-center border-l border-line bg-canvas px-3.5 text-base font-normal text-muted">
              {STORE_DOMAIN}
            </span>
          </span>
        </Field>
        <div className="flex items-start gap-3 rounded-[10px] bg-mist px-4 py-3.5 text-[14.5px] text-slate">
          <GlobeIcon className="mt-0.5 text-brand" />
          <span>{c.ownDomain}</span>
        </div>
        {errors.length > 0 && (
          <Alert>
            {errorSummary(
              common.errIntro,
              errors.map((k) => c[k]),
              lang,
            )}
          </Alert>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1.5">
          <Button type="submit" size="lg">
            {c.send}
          </Button>
          <span className="text-sm text-muted">{c.later}</span>
        </div>
      </form>
    </>
  );

  const done = (
    <SuccessPanel
      headingLevel={1}
      title={c.doneH.replace('{n}', name.trim())}
      className="max-w-[460px]"
      actions={
        <>
          <ButtonLink href={`${ROUTES.plan}?store=${slug}`}>
            {c.nextPlan}
            <ChevronNextIcon size={16} />
          </ButtonLink>
          <Button variant="ghost" className="px-5" onClick={() => setCreated(false)}>
            {c.edit}
          </Button>
        </>
      }
    >
      <p dir="ltr" className="self-start rounded-lg bg-mist px-3 py-2 text-[17px]">
        <b className="font-semibold">{slug}</b>
        {STORE_DOMAIN}
      </p>
      <SuccessText>{c.doneP}</SuccessText>
    </SuccessPanel>
  );

  return (
    <AppShell fit>
      <SplitLayout
        fit
        main={
          <main className="flex justify-center px-[clamp(20px,5vw,80px)] py-[clamp(28px,5vw,72px)]">
            <div className="w-full max-w-[480px]">{created ? done : form}</div>
          </main>
        }
        aside={
          <div className="flex w-full max-w-[520px] flex-col gap-3.5">
            <span className="text-[13.5px] text-muted">{c.prevLbl}</span>
            <StorefrontPreview
              storeName={name.trim() || c.yourStore}
              slug={slug || 'your-store'}
              domain={STORE_DOMAIN}
              copy={c}
            />
          </div>
        }
      />
    </AppShell>
  );
}

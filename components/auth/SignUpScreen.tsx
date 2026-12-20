'use client';
import Link from 'next/link';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { demo } from '@/lib/demo-store';
import { errorSummary } from '@/lib/i18n';
import { LINKS, ROUTES } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { formatPhone, isEmail, isPhone } from '@/lib/validation';
import { commonCopy } from '@/content/common';
import { signUpCopy } from '@/content/signup';
import { ChevronNextIcon, MobileIcon } from '@/components/icons';
import { NewPasswordInput } from './NewPasswordInput';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { OAuthButtons } from '@/components/layout/OAuthButtons';
import { Alert } from '@/components/ui/Alert';
import { Button, ButtonLink, LinkButton } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { CodeInput } from '@/components/ui/CodeInput';
import { Divider } from '@/components/ui/Divider';
import { Affix, Field, Input } from '@/components/ui/Field';
import { IconTile } from '@/components/ui/IconTile';
import { NumberedSteps } from '@/components/ui/NumberedSteps';
import { SmartLink } from '@/components/ui/SmartLink';
import { SuccessPanel, SuccessText } from '@/components/ui/SuccessPanel';
import { TitleBlock } from '@/components/ui/TitleBlock';

type Step = 'details' | 'verify' | 'done';
type Details = { name: string; phone: string; email: string; password: string };
type ErrorKey = 'fName' | 'fPhone' | 'fEmail' | 'fPw' | 'errOk';

const EMPTY: Details = { name: '', phone: '', email: '', password: '' };

export function SignUpScreen() {
  const { c } = useCopy(signUpCopy);
  const [step, setStep] = useState<Step>('details');
  const [details, setDetails] = useState<Details>(EMPTY);

  return (
    <AuthLayout
      title={c.h1}
      lede={c.lede}
      back={{ href: ROUTES.home, label: c.back }}
      asideFooter={
        <NumberedSteps
          tone="dark"
          steps={[
            { title: c.st1h, text: c.st1p },
            { title: c.st2h, text: c.st2p },
            { title: c.st3h, text: c.st3p },
          ]}
        />
      }
    >
      {step === 'details' && (
        <DetailsStep
          initial={details}
          onDone={(d) => {
            setDetails(d);
            setStep('verify');
          }}
        />
      )}
      {step === 'verify' && (
        <VerifyStep
          phone={details.phone}
          onBack={() => setStep('details')}
          onVerified={() => {
            demo.createAccount(details);
            setStep('done');
          }}
        />
      )}
      {step === 'done' && (
        <SuccessPanel
          title={c.doneH}
          className="max-w-[520px] py-10"
          actions={
            <>
              <ButtonLink href={ROUTES.storeSetup}>
                {c.nextStore}
                <ChevronNextIcon size={16} />
              </ButtonLink>
              <Button variant="ghost" className="px-5" onClick={() => setStep('details')}>
                {c.editApp}
              </Button>
            </>
          }
        >
          <SuccessText>{c.doneP}</SuccessText>
          <NumberedSteps
            className="mt-2"
            itemClassName="gap-3.5 py-3.5"
            steps={[{ title: c.done1 }, { title: c.done2 }, { title: c.done3 }]}
          />
        </SuccessPanel>
      )}
    </AuthLayout>
  );
}

function DetailsStep({ initial, onDone }: { initial: Details; onDone: (d: Details) => void }) {
  const { c, lang } = useCopy(signUpCopy);
  const { c: common } = useCopy(commonCopy);
  const [v, setV] = useState(initial);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<ErrorKey[]>([]);

  const set = (k: keyof Details) => (e: ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  function submit(e: FormEvent) {
    e.preventDefault();
    const missing: ErrorKey[] = [];
    if (!v.name.trim()) missing.push('fName');
    if (!isPhone(v.phone)) missing.push('fPhone');
    if (!isEmail(v.email)) missing.push('fEmail');
    if (v.password.length < 8) missing.push('fPw');
    if (!agreed) missing.push('errOk');
    setErrors(missing);
    if (!missing.length) onDone(v);
  }

  // "your agreement to the terms" is already a phrase: it keeps its case.
  const errorText = errorSummary(
    common.errIntro,
    errors.map((k) => (k === 'errOk' || lang === 'ar' ? c[k] : c[k].toLowerCase())),
    lang,
    false,
  );

  return (
    <>
      <TitleBlock title={c.formH} lede={c.formP} className="pb-7" />
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <Field label={c.fName}>
          <Input
            name="name"
            type="text"
            autoComplete="name"
            value={v.name}
            onChange={set('name')}
            placeholder={c.fNamePh}
          />
        </Field>
        <Field label={c.fPhone}>
          <span dir="ltr" className="flex gap-2">
            <Affix>+213</Affix>
            <Input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={v.phone}
              onChange={set('phone')}
              placeholder="5XX XX XX XX"
            />
          </span>
        </Field>
        <Field label={c.fEmail}>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            value={v.email}
            onChange={set('email')}
            placeholder={c.fEmailPh}
          />
        </Field>
        <Field label={c.fPw}>
          <NewPasswordInput value={v.password} onChange={set('password')} placeholder={c.fPwPh} />
        </Field>
        <Checkbox name="ok" checked={agreed} onChange={setAgreed} className="pt-1">
          {c.consentA}{' '}
          <SmartLink href={LINKS.terms} className="text-brand">
            {c.terms}
          </SmartLink>{' '}
          {c.and}{' '}
          <SmartLink href={LINKS.privacy} className="text-brand">
            {c.privacy}
          </SmartLink>
          .
        </Checkbox>
        {errors.length > 0 && <Alert>{errorText}</Alert>}
        <Button type="submit" size="lg" className="mt-1">
          {c.send}
        </Button>
        <Divider label={c.orEmail} />
        <OAuthButtons notes={{ google: c.oauthNoteG, facebook: c.oauthNoteF, apple: c.oauthNoteA }} />
        <p className="text-center text-[15px] text-muted">
          {c.haveAcc}{' '}
          <Link href={ROUTES.signIn} className="font-medium text-brand underline">
            {c.logIn}
          </Link>
        </p>
      </form>
    </>
  );
}

function VerifyStep({ phone, onBack, onVerified }: { phone: string; onBack: () => void; onVerified: () => void }) {
  const { c } = useCopy(signUpCopy);
  const [code, setCode] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [resent, setResent] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (code.length !== 6) setInvalid(true);
    else onVerified();
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-[22px]">
      <TitleBlock
        icon={
          <IconTile size="md">
            <MobileIcon size={24} />
          </IconTile>
        }
        title={c.vH}
        lede={
          <>
            {c.vP}{' '}
            <b dir="ltr" className="font-semibold whitespace-nowrap text-ink [unicode-bidi:isolate]">
              {formatPhone(phone)}
            </b>
          </>
        }
      />
      <Field label={c.vLbl}>
        <CodeInput
          value={code}
          invalid={invalid}
          onChange={(v) => {
            setCode(v);
            setInvalid(false);
          }}
        />
      </Field>
      {invalid && <Alert>{c.vErr}</Alert>}
      {resent && !invalid && <Alert tone="info">{c.vResent}</Alert>}
      <Button type="submit" size="lg">
        {c.vBtn}
      </Button>
      <div className="flex flex-wrap justify-between gap-x-5 gap-y-2.5 text-[15px]">
        <span className="text-muted">
          {c.vNo}{' '}
          <LinkButton
            onClick={() => {
              setResent(true);
              setCode('');
              setInvalid(false);
            }}
          >
            {c.vResend}
          </LinkButton>
        </span>
        <LinkButton onClick={onBack}>{c.vChange}</LinkButton>
      </div>
      <p className="text-[13.5px] text-faint">{c.vDemo}</p>
    </form>
  );
}

'use client';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import { useState, type FormEvent } from 'react';
import { ROUTES } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { formatPhone, isEmail, isPhone } from '@/lib/validation';
import { forgotPasswordCopy } from '@/content/forgot-password';
import { NewPasswordInput } from './NewPasswordInput';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { Alert } from '@/components/ui/Alert';
import { Button, ButtonLink, LinkButton } from '@/components/ui/Button';
import { CodeInput } from '@/components/ui/CodeInput';
import { Field, Input } from '@/components/ui/Field';
import { SuccessPanel, SuccessText } from '@/components/ui/SuccessPanel';
import { TitleBlock } from '@/components/ui/TitleBlock';

type Step = 'id' | 'code' | 'password' | 'done';
type ErrorKey = 'errId' | 'errCode' | 'errPw';

/** Forgot password: email or phone, then the code, then a new password. */
export function ForgotPasswordScreen() {
  const { c } = useCopy(forgotPasswordCopy);
  const [step, setStep] = useState<Step>('id');
  const [id, setId] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [resent, setResent] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);

  const trimmed = id.trim();
  const byMail = isEmail(trimmed);
  const errorAlert = error && <Alert>{c[error]}</Alert>;

  const submitId = (e: FormEvent) => {
    e.preventDefault();
    if (!byMail && !isPhone(trimmed)) return setError('errId');
    setError(null);
    setCode('');
    setResent(false);
    setStep('code');
  };
  const submitCode = (e: FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return setError('errCode');
    setError(null);
    setStep('password');
  };
  const submitPassword = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return setError('errPw');
    setError(null);
    setStep('done');
  };

  return (
    <AuthLayout title={c.h1} lede={c.lede} back={{ href: ROUTES.signIn, label: c.back }}>
      {step === 'id' && (
        <form onSubmit={submitId} noValidate className="flex flex-col gap-5">
          <TitleBlock title={c.h2Id} lede={c.pId} className="pb-2" />
          <Field label={c.fId}>
            <Input
              name="username"
              value={id}
              onChange={(e) => {
                setId(e.target.value);
                setError(null);
              }}
              autoComplete="username"
              dir="ltr"
              placeholder={c.fIdPh}
            />
          </Field>
          {errorAlert}
          <Button type="submit" size="lg">
            {c.sendCode}
          </Button>
          <p className="text-center text-[15px] text-muted">
            {c.remembered}{' '}
            <Link href={ROUTES.signIn} className="font-medium text-brand">
              {c.logIn}
            </Link>
          </p>
        </form>
      )}

      {step === 'code' && (
        <form onSubmit={submitCode} noValidate className="flex flex-col gap-5">
          <TitleBlock
            title={c.h2Code}
            className="pb-2"
            lede={
              <>
                {byMail ? c.byMail : c.bySms}{' '}
                <b dir="ltr" className="font-semibold whitespace-nowrap text-ink [unicode-bidi:isolate]">
                  {byMail ? trimmed : formatPhone(trimmed)}
                </b>
              </>
            }
          />
          <Field label={c.fCode}>
            <CodeInput
              value={code}
              onChange={(v) => {
                setCode(v);
                setError(null);
              }}
            />
          </Field>
          {errorAlert}
          {resent && !error && <Alert tone="info">{c.resentMsg}</Alert>}
          <Button type="submit" size="lg">
            {c.cont}
          </Button>
          <div className="flex flex-wrap justify-between gap-x-5 gap-y-2.5 text-[15px]">
            <span className="text-muted">
              {c.noCode}{' '}
              <LinkButton
                onClick={() => {
                  setResent(true);
                  setCode('');
                  setError(null);
                }}
              >
                {c.resend}
              </LinkButton>
            </span>
            <LinkButton
              onClick={() => {
                setStep('id');
                setCode('');
                setError(null);
                setResent(false);
              }}
            >
              {c.other}
            </LinkButton>
          </div>
          <p className="text-[13.5px] text-faint">{c.demo}</p>
        </form>
      )}

      {step === 'password' && (
        <form onSubmit={submitPassword} noValidate className="flex flex-col gap-5">
          <TitleBlock title={c.h2Pw} lede={c.pPw} className="pb-2" />
          <Field label={c.fPw}>
            <NewPasswordInput
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              placeholder={c.fPwPh}
            />
          </Field>
          {errorAlert}
          <Button type="submit" size="lg">
            {c.savePw}
          </Button>
        </form>
      )}

      {step === 'done' && (
        <SuccessPanel
          title={c.doneH}
          className="pt-5"
          actions={<ButtonLink href={ROUTES.signIn}>{c.logIn}</ButtonLink>}
        >
          <SuccessText>{c.doneP}</SuccessText>
        </SuccessPanel>
      )}
    </AuthLayout>
  );
}

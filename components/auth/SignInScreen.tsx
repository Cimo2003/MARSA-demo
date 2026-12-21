'use client';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import { useState, type FormEvent } from 'react';
import { demo } from '@/lib/demo-store';
import { errorSummary } from '@/lib/i18n';
import { ROUTES } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { isEmail, isPhone } from '@/lib/validation';
import { commonCopy } from '@/content/common';
import { signInCopy } from '@/content/signin';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { OAuthButtons } from '@/components/layout/OAuthButtons';
import { Alert } from '@/components/ui/Alert';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Divider } from '@/components/ui/Divider';
import { Field, Input } from '@/components/ui/Field';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { SuccessPanel, SuccessText } from '@/components/ui/SuccessPanel';
import { TitleBlock } from '@/components/ui/TitleBlock';

type FieldKey = 'fId' | 'fPw';

export function SignInScreen() {
  const { c, lang } = useCopy(signInCopy, { personalized: true });
  const { c: common } = useCopy(commonCopy);
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<FieldKey[]>([]);
  const [done, setDone] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const missing: FieldKey[] = [];
    if (!isEmail(id) && !isPhone(id)) missing.push('fId');
    if (!password) missing.push('fPw');
    setErrors(missing);
    if (missing.length) return;
    demo.signIn(id.trim());
    setDone(true);
  }

  const errorText = errorSummary(
    common.errIntro,
    errors.map((k) => c[k]),
    lang,
  );

  return (
    <AuthLayout title={c.h1} lede={c.lede} back={{ href: ROUTES.home, label: c.back }}>
      {done ? (
        <SuccessPanel
          title={c.doneH}
          className="pt-5"
          actions={
            <>
              <ButtonLink href={ROUTES.stores}>{c.toDash}</ButtonLink>
              <Button variant="ghost" size="md" className="px-5" onClick={() => setDone(false)}>
                {c.back2}
              </Button>
            </>
          }
        >
          <SuccessText>{c.doneP}</SuccessText>
        </SuccessPanel>
      ) : (
        <>
          <TitleBlock title={c.formH} lede={c.formP} className="pb-7" />
          <form onSubmit={submit} noValidate className="flex flex-col gap-5">
            <Field label={c.fId}>
              <Input
                name="username"
                value={id}
                onChange={(e) => setId(e.target.value)}
                autoComplete="username"
                dir="ltr"
                placeholder={c.fIdPh}
              />
            </Field>
            <Field
              label={c.fPw}
              labelAside={
                <Link href={ROUTES.forgotPassword} className="text-sm font-medium text-brand no-underline">
                  {c.forgot}
                </Link>
              }
            >
              <PasswordInput
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                showLabel={common.show}
                hideLabel={common.hide}
              />
            </Field>
            <Checkbox name="remember" checked={remember} onChange={setRemember}>
              {c.remember}
            </Checkbox>
            {errors.length > 0 && <Alert>{errorText}</Alert>}
            <Button type="submit" size="lg" className="mt-1">
              {c.send}
            </Button>
            <Divider label={c.orEmail} />
            <OAuthButtons notes={{ google: c.oauthNoteG, facebook: c.oauthNoteF, apple: c.oauthNoteA }} />
            <p className="text-center text-[15px] text-muted">
              {c.noAcc}{' '}
              <Link href={ROUTES.signUp} className="font-medium text-brand underline">
                {c.create}
              </Link>
            </p>
          </form>
        </>
      )}
    </AuthLayout>
  );
}

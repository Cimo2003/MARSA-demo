'use client';
import { useState } from 'react';
import { AppleIcon, FacebookIcon, GoogleIcon } from '@/components/icons';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';

export type OAuthProvider = 'google' | 'facebook' | 'apple';

const CLS = 'min-h-[52px] gap-3 px-[18px] text-base font-medium';

/**
 * Continue with Google / Facebook / Apple. Nothing is connected in the demo:
 * a click shows a note saying what would happen.
 */
export function OAuthButtons({ notes }: { notes: Record<OAuthProvider, string> }) {
  const [picked, setPicked] = useState<OAuthProvider | null>(null);
  return (
    <>
      <div className="flex flex-col gap-2.5">
        <div className="flex gap-2.5">
          <Button variant="ghost" block className={CLS} onClick={() => setPicked('google')}>
            <GoogleIcon />
            <span>Google</span>
          </Button>
          <Button variant="ghost" block className={CLS} onClick={() => setPicked('facebook')}>
            <FacebookIcon />
            <span>Facebook</span>
          </Button>
        </div>
        <Button variant="ghost" block className={CLS} onClick={() => setPicked('apple')}>
          <AppleIcon />
          <span>Apple</span>
        </Button>
      </div>
      {picked && <Alert tone="info">{notes[picked]}</Alert>}
    </>
  );
}

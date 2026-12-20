'use client';
import { useRef } from 'react';
import { tr, type Lang } from '@/lib/i18n';
import { LogoMark } from '@/components/brand/Logo';
import { Reveal } from '@/components/motion/Reveal';
import { ToggleChip } from '@/components/ui/ToggleChip';
import { SCENE } from './data/assistant-scene';
import { SceneChat } from './assistant/SceneChat';
import { SceneStage } from './assistant/SceneStage';
import { useScene } from './assistant/useScene';
import { Container, GRID, type LandingCopy } from './primitives';

const CHAT_LANGS: ReadonlyArray<{ code: Lang; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
];

interface AssistantDemoProps {
  c: LandingCopy;
  /** Language of the conversation. Follows the page language until changed here. */
  chatLang: Lang;
  onChatLang: (l: Lang) => void;
}

/**
 * "You ask. It prepares. You approve.": a looping, self-playing example.
 * The merchant asks for photos, a store page and a discount code, and the assistant does each one.
 */
export function AssistantDemo({ c, chatLang: lang, onChatLang }: AssistantDemoProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const scene = useScene(sceneRef);

  return (
    <section id="assistant" aria-labelledby="ai-h" className="border-b border-night-line bg-navy text-night-text">
      <Container tone="dark">
        <div className="flex flex-col items-center gap-[18px] border-b border-night-line bg-dots-dark px-[clamp(20px,3.4vw,48px)] pt-[clamp(72px,9vw,128px)] pb-[clamp(40px,5vw,64px)] text-center">
          <Reveal y={16}>
            <LogoMark tone="dark" width={64} />
          </Reveal>
          <Reveal delay={0.1} className="contents">
            <h2
              id="ai-h"
              className="max-w-[13em] text-[clamp(34px,4.2vw,62px)] leading-[1.03] font-semibold tracking-[-0.036em] text-balance text-white"
            >
              {c.aiH}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-[34em] text-lg text-night-muted">{c.aiP}</p>
          </Reveal>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line px-[clamp(16px,2.2vw,28px)] py-3">
          <span className="text-sm text-night-muted">{tr(SCENE.exampleLabel, lang)}</span>
          <div
            role="group"
            aria-label={c.aiLangAria}
            className="flex gap-1 rounded-[10px] border border-night-edge bg-night-panel p-1"
          >
            {CHAT_LANGS.map((l) => (
              <ToggleChip
                key={l.code}
                tone="darkFill"
                pressed={l.code === lang}
                lang={l.code}
                onClick={() => onChatLang(l.code)}
                className="min-h-9 rounded-[7px] px-3.5 text-sm"
              >
                {l.label}
              </ToggleChip>
            ))}
          </div>
        </div>

        <Reveal>
          <div ref={sceneRef} role="img" aria-label={tr(SCENE.sceneAria, lang)} className={GRID}>
            <div className="p-[clamp(16px,2.2vw,28px)] md:col-span-7">
              <SceneStage scene={scene} lang={lang} />
            </div>
            <div className="p-[clamp(16px,2.2vw,28px)] md:col-span-5 md:ps-0">
              <SceneChat scene={scene} lang={lang} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

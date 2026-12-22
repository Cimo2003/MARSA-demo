import { FaqPlusIcon } from '@/components/icons';
import { Reveal } from '@/components/motion/Reveal';
import { Container, type LandingCopy } from './primitives';

const QUESTIONS = [
  ['q1', 'a1'],
  ['q2', 'a2'],
  ['q3', 'a3'],
  ['q4', 'a4'],
  ['q5', 'a5'],
  ['q6', 'a6'],
  ['q7', 'a7'],
  ['q8', 'a8'],
  ['q9', 'a9'],
] as const;

/** Questions and answers, built on <details> so they work without JavaScript. */
export function Faq({ c }: { c: LandingCopy }) {
  return (
    <section id="faq" aria-labelledby="faq-h" className="border-b border-line">
      <Container grid>
        <div className="px-[clamp(20px,3.4vw,48px)] pt-[clamp(56px,7vw,96px)] pb-[clamp(8px,2vw,24px)] md:col-span-4">
          <h2 id="faq-h" className="text-[clamp(30px,3vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">
            {c.faqH}
          </h2>
        </div>
        <div className="px-[clamp(20px,3.4vw,48px)] py-[clamp(28px,5vw,72px)] md:col-span-8 md:border-s md:border-line">
          {QUESTIONS.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.07} y={14} className="border-b border-line">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] text-lg font-medium">
                  <span className="transition-colors group-hover:text-brand">{c[q]}</span>
                  <FaqPlusIcon className="transition-transform duration-200 group-open:rotate-45" />
                </summary>
                <p className="mb-[22px] max-w-[38em] text-muted">{c[a]}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

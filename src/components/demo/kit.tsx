import { createContext, useContext, useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useLanguage } from '../../context/LanguageContext';

/** Shared building blocks for the product demo "videos". All data shown is synthetic. */

/** When true, scenes render straight to their final frame (used for the invisible copies that size the stage). */
export const StaticScene = createContext(false);

/** Pick the Turkish or English string. */
export function useL() {
  const { language } = useLanguage();
  return (tr: string, en: string) => (language === 'en' ? en : tr);
}

/** CSS custom properties for delay / duration of the CSS animations in index.css. */
export const d = (delay: number, dur?: number) =>
  ({ '--d': `${delay}s`, ...(dur ? { '--dur': `${dur}s` } : {}) }) as CSSProperties;

/** Reveals steps 1..count one after another; returns how many are visible. */
export function useSteps(count: number, interval = 700, start = 400) {
  const still = useContext(StaticScene);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (still) return;
    const timers = Array.from({ length: count }, (_, i) => setTimeout(() => setN(i + 1), start + interval * i));
    return () => timers.forEach(clearTimeout);
  }, [still, count, interval, start]);
  return still ? count : n;
}

/** Counts up from 0 to `to`. */
export function Counter({ to, duration = 1.4, delay = 0, decimals = 0, locale = 'tr-TR' }: { to: number; duration?: number; delay?: number; decimals?: number; locale?: string }) {
  const still = useContext(StaticScene);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (still) return;
    let raf = 0;
    const t0 = performance.now() + delay * 1000;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / (duration * 1000)));
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, to, duration, delay]);
  return <>{(still ? to : v).toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}

export type Tone = 'ok' | 'warn' | 'bad' | 'info' | 'muted' | 'gold';

export function Badge({ tone = 'muted', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`db db--${tone}`}>{children}</span>;
}

export function Panel({ title, meta, children, className = '' }: { title?: string; meta?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`dp ${className}`}>
      {(title || meta) && (
        <div className="dp__head">
          {title && <span className="dp__title">{title}</span>}
          {meta}
        </div>
      )}
      {children}
    </div>
  );
}

export function Check({ state }: { state: 'wait' | 'ok' | 'warn' }) {
  if (state === 'wait') return <span className="dk dk--wait" aria-hidden="true" />;
  return (
    <span className={`dk dk--${state} d-pop`} aria-hidden="true">
      {state === 'ok' ? '✓' : '!'}
    </span>
  );
}

export function Typing({ text, start = 300, speed = 45 }: { text: string; start?: number; speed?: number }) {
  const still = useContext(StaticScene);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (still) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const t0 = setTimeout(() => {
      let i = 0;
      id = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(id);
      }, speed);
    }, start);
    return () => {
      clearTimeout(t0);
      clearInterval(id);
    };
  }, [still, text, start, speed]);
  return (
    <>
      {still ? text : text.slice(0, n)}
      <span className="d-caret" />
    </>
  );
}

/** Deterministic pseudo-random. */
export function rand(i: number) {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const round = (n: number) => Math.round(n * 10) / 10;

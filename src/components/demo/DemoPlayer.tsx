import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { StaticScene, useL } from './kit';

export interface DemoSlide {
  title: string;
  caption: string;
  Scene: ComponentType;
}

const SLIDE_SECONDS = 7.5;

/** A product walkthrough presented like a short video: auto-advancing screens with chapters and captions. */
export function DemoPlayer({ name, slides }: { name: string; slides: DemoSlide[] }) {
  const L = useL();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [run, setRun] = useState(0); // restarts the progress bar and scene after a jump

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setUserPaused(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = inView && !userPaused;
  const go = (i: number) => {
    setIndex(((i % slides.length) + slides.length) % slides.length);
    setRun((r) => r + 1);
  };
  const { Scene } = slides[index];
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div ref={ref} className="dplayer">
      <div className="dplayer__window">
        <div className="dplayer__bar">
          <span className="dplayer__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="dplayer__url">
            <strong>{name}</strong>
            <span aria-hidden="true"> / </span>
            <span key={index} className="d-fade">
              {slides[index].title}
            </span>
          </span>
          <span className="dplayer__demo">{L('Demo verisi', 'Demo data')}</span>
        </div>
        <div className="dplayer__stage" aria-hidden="true">
          <div key={`${index}-${run}`} className="dplayer__slide">
            {seen ? <Scene /> : null}
          </div>
          {/* On phones the stage is as tall as the tallest final frame, so nothing is cut off and the height never jumps. */}
          <StaticScene.Provider value={true}>
            {slides.map(({ title, Scene: Ghost }) => (
              <div key={title} className="dplayer__ghost">
                <Ghost />
              </div>
            ))}
          </StaticScene.Provider>
        </div>
      </div>

      <div className="dplayer__controls">
        <button
          type="button"
          className="dplayer__toggle"
          aria-label={userPaused ? L('Oynat', 'Play') : L('Duraklat', 'Pause')}
          onClick={() => setUserPaused((p) => !p)}
        >
          {userPaused ? (
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
            </svg>
          )}
        </button>
        <div className="dplayer__chapters" role="tablist" aria-label={name}>
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              className="dplayer__chapter"
              onClick={() => go(i)}
            >
              <span className="dplayer__track">
                {i < index && <span className="dplayer__fill dplayer__fill--done" />}
                {i === index && (
                  <span
                    key={run}
                    className="dplayer__fill"
                    style={{ animationDuration: `${SLIDE_SECONDS}s`, animationPlayState: playing ? 'running' : 'paused' }}
                    onAnimationEnd={() => go(index + 1)}
                  />
                )}
              </span>
              <span className="dplayer__ctitle">
                <span className="font-mono">{pad(i + 1)}</span> {s.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="dplayer__captions">
        <p key={index} className="dplayer__caption d-fade" aria-live="polite">
          <span className="font-mono text-gold">
            {pad(index + 1)} / {pad(slides.length)}
          </span>
          {slides[index].caption}
        </p>
        {/* Reserve the height of the longest caption so the page below does not shift. */}
        {slides.map((s, i) => (
          <p key={s.title} className="dplayer__caption dplayer__caption--ghost" aria-hidden="true">
            <span className="font-mono">
              {pad(i + 1)} / {pad(slides.length)}
            </span>
            {s.caption}
          </p>
        ))}
      </div>
    </div>
  );
}

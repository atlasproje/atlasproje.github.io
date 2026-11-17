import { useId } from 'react';

/**
 * Atlas brand mark, inline so it can animate.
 * Geometry and colours mirror Company_Profile/logo/logo_atlas(.svg|_dark_background.svg).
 *
 * motion:
 *  - 'sheen'     trace-in once on mount, then a light band sweeps the mark on a slow loop (header)
 *  - 'starlight' North Star above the apex breathes; swoosh glows in rhythm (dark footer)
 *  - 'none'      static
 */

const SWOOSH =
  'M419 177C364 138 283 163 230 186C175 207 113 277 53 314L170 314C143 311 139 275 156 258C182 231 211 213 241 195C284 174 332 157 384 165C400 168 412 174 419 177Z';
const PEAK =
  'M232 72L114 270L119 270L217 115L303 257C318 284 318 300 302 313L401 313C378 306 362 293 351 274Z';
const REVEAL = 'M50 314C120 282 165 226 236 192C290 166 360 150 425 180';
const STAR = 'M232 15Q234.72 29.28 249 32Q234.72 34.72 232 49Q229.28 34.72 215 32Q229.28 29.28 232 15Z';
const TIP = 'M419 166Q420.76 175.24 430 177Q420.76 178.76 419 188Q417.24 178.76 408 177Q417.24 175.24 419 166Z';

const TONES = {
  light: { peak: '#001B3A', gold: '#BE9658', glint: '#F0DDB2', sheen: '#FFFFFF' },
  dark: { peak: '#FFFFFF', gold: '#C9A465', glint: '#F3E2BC', sheen: '#E8C77E' },
} as const;

type Props = {
  tone?: keyof typeof TONES;
  motion?: 'sheen' | 'starlight' | 'none';
  className?: string;
  title?: string;
};

export function AtlasMark({ tone = 'light', motion = 'none', className, title }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const id = (n: string) => `am${uid}${n}`;
  const c = TONES[tone];
  const star = motion === 'starlight';
  const sheen = motion === 'sheen';

  return (
    <svg
      viewBox={star ? '40 6 392 320' : '40 60 392 266'}
      xmlns="http://www.w3.org/2000/svg"
      className={`atlas-mark ${sheen ? 'am-sheen' : ''} ${star ? 'am-star' : ''} ${className ?? ''}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      overflow="visible"
    >
      <defs>
        <path id={id('S')} d={SWOOSH} />
        <mask id={id('gap')} maskUnits="userSpaceOnUse" x="-200" y="-200" width="900" height="800">
          <rect x="-200" y="-200" width="900" height="800" fill="#fff" />
          <use href={`#${id('S')}`} fill="#000" stroke="#000" strokeWidth="16" strokeLinejoin="round" />
        </mask>
        {sheen && (
          <>
            <mask id={id('rev')} maskUnits="userSpaceOnUse" x="-200" y="-200" width="900" height="800">
              <path className="am-rev" d={REVEAL} fill="none" stroke="#fff" strokeWidth="100" pathLength={1} />
            </mask>
            <mask id={id('sil')} maskUnits="userSpaceOnUse" x="-200" y="-200" width="900" height="800">
              <path d={PEAK} fill="#fff" mask={`url(#${id('gap')})`} />
              <use href={`#${id('S')}`} fill="#fff" />
            </mask>
            <linearGradient id={id('sh')} x1="0" x2="1">
              <stop offset="0" stopColor={c.sheen} stopOpacity="0" />
              <stop offset=".5" stopColor={c.sheen} stopOpacity=".55" />
              <stop offset="1" stopColor={c.sheen} stopOpacity="0" />
            </linearGradient>
          </>
        )}
        {star && (
          <>
            <radialGradient id={id('glow')}>
              <stop offset="0" stopColor="#fff" />
              <stop offset=".35" stopColor={c.glint} stopOpacity=".9" />
              <stop offset="1" stopColor={c.glint} stopOpacity="0" />
            </radialGradient>
            <filter id={id('bl')} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </>
        )}
      </defs>

      {star && (
        <>
          <circle className="am-halo" cx="232" cy="32" r="30" fill={`url(#${id('glow')})`} />
          <g className="am-spin">
            <path className="am-pulse" d={STAR} fill={c.gold} />
          </g>
          <use href={`#${id('S')}`} className="am-swglow" fill={c.gold} filter={`url(#${id('bl')})`} />
        </>
      )}

      <g mask={`url(#${id('gap')})`}>
        <path className={sheen ? 'am-fill' : undefined} d={PEAK} fill={c.peak} />
        {sheen && (
          <path
            className="am-outline"
            d={PEAK}
            fill="none"
            stroke={c.peak}
            strokeWidth="6"
            strokeLinejoin="round"
            pathLength={1}
          />
        )}
      </g>
      <use href={`#${id('S')}`} fill={c.gold} mask={sheen ? `url(#${id('rev')})` : undefined} />

      {sheen && (
        <>
          <g mask={`url(#${id('sil')})`}>
            <g transform="skewX(-22)">
              <rect className="am-band" x="-260" y="-40" width="150" height="480" fill={`url(#${id('sh')})`} />
            </g>
          </g>
          <path className="am-tip" d={TIP} fill={c.glint} />
        </>
      )}
      {star && <path className="am-tip am-tip--star" d={TIP} fill={c.glint} />}
    </svg>
  );
}

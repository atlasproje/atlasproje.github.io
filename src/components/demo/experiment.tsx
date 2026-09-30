import { useId } from 'react';
import type { CSSProperties } from 'react';
import { Badge, Counter, Panel, d, rand, round, useL, useSteps } from './kit';

/* 1 — Which parameters matter -------------------------------------- */
function Importance() {
  const L = useL();
  const params = [
    { k: L('Sıcaklık', 'Temperature'), v: 0.46, key: true },
    { k: L('Katalizör oranı', 'Catalyst ratio'), v: 0.31, key: true },
    { k: L('Basınç', 'Pressure'), v: 0.11, key: false },
    { k: L('Karıştırma hızı', 'Stirring speed'), v: 0.07, key: false },
    { k: L('Bekleme süresi', 'Hold time'), v: 0.05, key: false },
  ];
  const n = useSteps(1, 0, 2300);
  return (
    <div className="dscr">
      <Panel title={L('Parametre etkisi · verim', 'Parameter effect · yield')} meta={<span className="dp__meta">{L('geçmiş 46 deneme', '46 past trials')}</span>} className="dp--grow">
        <div className="dimp">
          {params.map((p, i) => (
            <div key={p.k} className="dimp__row">
              <span>{p.k}</span>
              <div className="dimp__track">
                <span className={`dimp__bar d-grow-x${p.key ? ' is-key' : ''}`} style={{ width: `${p.v * 200}%`, '--d': `${0.3 + i * 0.15}s` } as CSSProperties} />
              </div>
              <b>
                {L('%', '')}
                <Counter to={p.v * 100} delay={0.3 + i * 0.15} />
                {L('', '%')}
              </b>
            </div>
          ))}
        </div>
        {n > 0 && (
          <div className="dnote dnote--info d-fade">
            {L('Verimin %77’sini iki parametre belirliyor. Yeni deneyler bunlara odaklanmalı.', 'Two parameters explain 77% of the yield. New trials should focus on them.')}
          </div>
        )}
      </Panel>
    </div>
  );
}

/* 2 — Smaller experiment plan -------------------------------------- */
function Plan() {
  const L = useL();
  const runs = [
    [165, 1.2],
    [165, 1.8],
    [180, 1.2],
    [180, 1.8],
    [172, 1.5],
    [158, 1.5],
    [187, 1.5],
    [172, 1.0],
  ];
  const n = useSteps(runs.length, 260, 900);
  return (
    <div className="dscr dscr--2">
      <div className="dcompare">
        <div className="dkpi">
          <span>{L('Klasik tam plan', 'Full classic plan')}</span>
          <b className="is-strike">32</b>
          <small>{L('deneme', 'trials')}</small>
        </div>
        <div className="dkpi dkpi--ok">
          <span>{L('Önerilen plan', 'Suggested plan')}</span>
          <b>
            <Counter to={8} delay={0.4} />
          </b>
          <small>{L('deneme', 'trials')}</small>
        </div>
        <Badge tone="gold">{L('%75 daha az deneme', '75% fewer trials')}</Badge>
      </div>
      <Panel title={L('Deney planı', 'Experiment plan')} meta={<span className="dp__meta">{L('sıcaklık × katalizör', 'temperature × catalyst')}</span>}>
        <div className="dtable dtable--plan">
          <div className="dtable__head">
            <span>#</span>
            <span>{L('Sıcaklık °C', 'Temp °C')}</span>
            <span>{L('Katalizör %', 'Catalyst %')}</span>
          </div>
          {runs.map((r, i) =>
            n > i ? (
              <div key={i} className="dtable__row d-slide">
                <span className="font-mono">{String(i + 1).padStart(2, '0')}</span>
                <span>{r[0]}</span>
                <span>{L(r[1].toFixed(1).replace('.', ','), r[1].toFixed(1))}</span>
              </div>
            ) : null,
          )}
        </div>
      </Panel>
    </div>
  );
}

/* 3 — Predicted vs measured ---------------------------------------- */
const PW = 420;
const PH = 210;
const PAD = 28;
const px = (v: number) => round(PAD + ((v - 0.6) / 0.35) * (PW - PAD - 12));
const py = (v: number) => round(PH - PAD - ((v - 0.6) / 0.35) * (PH - PAD - 12));
const pts = Array.from({ length: 30 }, (_, i) => {
  const t = 0.63 + rand(i + 3) * 0.29;
  const off = (rand(i + 40) - 0.5) * 0.06 + (i === 11 ? 0.05 : 0);
  return { t, m: t + off, out: Math.abs(off) > 0.035 };
});

function Predict() {
  const L = useL();
  const inside = pts.filter((p) => !p.out).length;
  const clip = useId();
  return (
    <div className="dscr dscr--split">
      <Panel title={L('Tahmin ve ölçüm · test çalışmaları', 'Predicted vs measured · test runs')} meta={<Badge tone="ok">{L('R² 0,81', 'R² 0.81')}</Badge>} className="dp--grow">
        <svg viewBox={`0 0 ${PW} ${PH}`} className="dchart">
          <defs>
            <clipPath id={clip}>
              <rect x={PAD} y={0} width={PW - PAD} height={PH - PAD} />
            </clipPath>
          </defs>
          <line x1={PAD} x2={PW - 12} y1={PH - PAD} y2={PH - PAD} className="dc-ax" />
          <line x1={PAD} x2={PAD} y1={12} y2={PH - PAD} className="dc-ax" />
          <path
            d={`M${px(0.6)},${py(0.635)} L${px(0.95)},${py(0.985)} L${px(0.95)},${py(0.915)} L${px(0.6)},${py(0.565)} Z`}
            className="dc-band d-fade"
            style={d(0.3, 0.8)}
            clipPath={`url(#${clip})`}
          />
          <line x1={px(0.6)} y1={py(0.6)} x2={px(0.95)} y2={py(0.95)} pathLength={1} className="dc-ln dc-ln--fc d-draw" style={d(0.2, 0.9)} />
          <text x={PW - 12} y={PH - 8} className="dc-lbl" textAnchor="end">
            {L('tahmin', 'predicted')}
          </text>
          <text x={4} y={10} className="dc-lbl">
            {L('ölçülen', 'measured')}
          </text>
          {pts.map((p, i) => (
            <circle
              key={i}
              cx={px(p.t)}
              cy={py(p.m)}
              r={3.6}
              className={`dc-dot${p.out ? ' is-out' : ''} d-pop`}
              style={{ ...d(1 + i * 0.05), transformOrigin: `${px(p.t)}px ${py(p.m)}px` }}
            />
          ))}
        </svg>
        <div className="dlegend">
          <span>
            <i className="sw sw--band" />
            {L('%90 tahmin aralığı', '90% prediction range')}
          </span>
        </div>
      </Panel>
      <div className="dcol">
        <div className="dkpi dkpi--ok">
          <span>{L('Aralık içindeki ölçümler', 'Measurements inside the range')}</span>
          <b>
            {L('%', '')}
            <Counter to={(inside / pts.length) * 100} delay={1.6} />
            {L('', '%')}
          </b>
        </div>
        <div className="dkpi">
          <span>{L('Ortalama hata', 'Mean error')}</span>
          <b>
            <Counter to={0.05} decimals={2} delay={1.2} locale={L('tr-TR', 'en-US')} />
          </b>
          <small>mol/mol</small>
        </div>
        <div className="dkpi dkpi--warn">
          <span>{L('Aralık dışı', 'Outside the range')}</span>
          <b>{pts.length - inside}</b>
          <small>{L('ölçüm · incelenir', 'measurement · reviewed')}</small>
        </div>
      </div>
    </div>
  );
}

export function useExperimentSlides() {
  const L = useL();
  return [
    { title: L('Neyin önemli olduğu', 'What matters'), caption: L('Geçmiş denemelerden hangi parametrelerin sonucu gerçekten etkilediği bulunur.', 'Past trials reveal which parameters really drive the result.'), Scene: Importance },
    { title: L('Daha küçük plan', 'A smaller plan'), caption: L('Yalnızca önemli parametreleri test eden, çok daha az denemeli bir plan.', 'A plan that tests only the parameters that matter, with far fewer trials.'), Scene: Plan },
    { title: L('Denemeden önce tahmin', 'Predict before testing'), caption: L('Model sonucu deneme yapılmadan tahmin eder ve ne kadar emin olduğunu gösterir.', 'The model predicts the result before a trial is run, and shows how sure it is.'), Scene: Predict },
  ];
}

import { Badge, Counter, Panel, d, rand, round, useL, useSteps } from './kit';

/* 1 — Forecast with uncertainty ------------------------------------ */
const FW = 420;
const FH = 190;
const HIST = 22;
const FUT = 9;
const mean = (i: number) => 60 + 18 * Math.sin(i / 3.2);
const series = Array.from({ length: HIST }, (_, i) => mean(i) + (rand(i + 7) - 0.5) * 16);
const fx = (i: number) => round(20 + (i / (HIST + FUT - 1)) * (FW - 30));
const fy = (v: number) => round(FH - 18 - (v / 120) * (FH - 30));
const hist = series.map((v, i) => `${i ? 'L' : 'M'}${fx(i)},${fy(v)}`).join(' ');
const fut = Array.from({ length: FUT + 1 }, (_, k) => HIST - 1 + k);
const at = (i: number, k: number) => (k ? mean(i) : series[HIST - 1]);
const fc = fut.map((i, k) => `${k ? 'L' : 'M'}${fx(i)},${fy(at(i, k))}`).join(' ');
const band =
  fut.map((i, k) => `${k ? 'L' : 'M'}${fx(i)},${fy(at(i, k) + 4 + k * 2.6)}`).join(' ') +
  ' ' +
  [...fut]
    .reverse()
    .map((i) => {
      const k = i - HIST + 1;
      return `L${fx(i)},${fy(at(i, k) - 4 - k * 2.6)}`;
    })
    .join(' ') +
  ' Z';
const dots = Array.from({ length: 24 }, (_, i) => ([6, 13].includes(i) ? 'warn' : i === 17 ? 'bad' : 'ok'));

function Forecast() {
  const L = useL();
  const n = useSteps(24, 55, 1500);
  return (
    <div className="dscr dscr--split">
      <Panel title={L('Ürün DF-2210 · Tahrik flanşı', 'Item DF-2210 · Drive flange')} meta={<Badge tone="info">{L('Model 3', 'Model 3')}</Badge>} className="dp--grow">
        <svg viewBox={`0 0 ${FW} ${FH}`} className="dchart">
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={20} x2={FW - 10} y1={20 + k * 42} y2={20 + k * 42} className="dc-grid" />
          ))}
          <line x1={fx(HIST - 1)} x2={fx(HIST - 1)} y1={10} y2={FH - 16} className="dc-thr" />
          <text x={fx(HIST - 1) + 4} y={16} className="dc-lbl">
            {L('bugün', 'today')}
          </text>
          <path d={band} className="dc-band d-fade" style={d(1.2, 0.8)} />
          <path d={hist} pathLength={1} className="dc-ln dc-ln--hist d-draw" style={d(0, 1.3)} />
          <path d={fc} pathLength={1} className="dc-ln dc-ln--fc d-draw" style={d(1, 0.9)} />
        </svg>
        <div className="dlegend">
          <span>
            <i className="sw sw--hist" />
            {L('Geçmiş', 'History')}
          </span>
          <span>
            <i className="sw sw--fc" />
            {L('Tahmin', 'Forecast')}
          </span>
          <span>
            <i className="sw sw--band" />
            {L('%10–%90 aralığı', 'P10–P90 range')}
          </span>
        </div>
      </Panel>
      <div className="dcol">
        <Panel title={L('Güvenilirlik', 'Reliability')} className="dp--row">
          <div className="dbig">
            <Counter to={94.3} decimals={1} duration={2} delay={1.4} />
            <small>/100</small>
          </div>
          <div className="drel">
            {dots.map((x, i) => (
              <i key={i} className={i < n ? `on-${x}` : ''} />
            ))}
          </div>
        </Panel>
        <Panel title={L('Önerilen sipariş', 'Suggested order')} className="dp--row">
          <div className="dbig">
            <Counter to={4132} duration={1.6} delay={0.8} />
            <small>{L(' adet', ' pcs')}</small>
          </div>
          <Badge tone="ok">{L('Hizmet seviyesi %98', 'Service level 98%')}</Badge>
        </Panel>
      </div>
    </div>
  );
}

/* 2 — Reorder decision --------------------------------------------- */
const qs = ['P50', 'P70', 'P80', 'P85', 'P90', 'P95', 'P99'];
const holding = [100, 220, 380, 600, 900, 1400, 2100];
const shortage = [2200, 1500, 980, 620, 420, 300, 240];
const total = holding.map((h, i) => h + shortage[i]);
const CW = 420;
const CH = 150;
const cx = (i: number) => round(30 + (i / (qs.length - 1)) * (CW - 44));
const cy = (v: number) => round(CH - 20 - (v / 2400) * (CH - 30));
const path = (arr: number[]) => arr.map((v, i) => `${i ? 'L' : 'M'}${cx(i)},${cy(v)}`).join(' ');
const OPT = 3;

function Decision() {
  const L = useL();
  const n = useSteps(4, 450, 300);
  const scenarios = [
    { tag: L('Yalın', 'Lean'), q: 'P90', rop: '25.270', ss: '3.146', tone: 'info' as const },
    { tag: L('Dengeli', 'Balanced'), q: 'P95', rop: '26.250', ss: '4.132', tone: 'ok' as const },
    { tag: L('Korumalı', 'Protected'), q: 'P99', rop: '27.140', ss: '5.023', tone: 'gold' as const },
  ];
  return (
    <div className="dscr dscr--2">
      <Panel title={L('Sipariş senaryoları', 'Restocking scenarios')} meta={<span className="dp__meta">{L('tedarik süresi talebi 22.120', 'lead-time demand 22,120')}</span>}>
        <div className="dtable">
          <div className="dtable__head">
            <span>{L('Senaryo', 'Scenario')}</span>
            <span>{L('Sipariş noktası', 'Reorder point')}</span>
            <span>{L('Emniyet stoğu', 'Safety stock')}</span>
          </div>
          {scenarios.map((s, i) =>
            n > i ? (
              <div key={s.tag} className={`dtable__row d-slide${i === 1 && n >= 4 ? ' is-sel' : ''}`}>
                <span>
                  <Badge tone={s.tone}>{s.tag}</Badge> <small>{s.q}</small>
                </span>
                <span>{s.rop}</span>
                <span>{s.ss}</span>
              </div>
            ) : null,
          )}
        </div>
      </Panel>
      <Panel title={L('Hizmet maliyeti eğrisi', 'Cost-of-service curve')} meta={<Badge tone="ok">{L('Optimum P85', 'Optimum P85')}</Badge>} className="dp--grow">
        <svg viewBox={`0 0 ${CW} ${CH}`} className="dchart">
          <line x1={30} x2={CW - 14} y1={CH - 20} y2={CH - 20} className="dc-ax" />
          {qs.map((q, i) => (
            <text key={q} x={cx(i)} y={CH - 6} className="dc-lbl" textAnchor="middle">
              {q}
            </text>
          ))}
          <path d={path(holding)} pathLength={1} className="dc-ln dc-ln--hold d-draw" style={d(1.6, 1.1)} />
          <path d={path(shortage)} pathLength={1} className="dc-ln dc-ln--short d-draw" style={d(1.8, 1.1)} />
          <path d={path(total)} pathLength={1} className="dc-ln dc-ln--total d-draw" style={d(2.3, 1.2)} />
          <circle cx={cx(OPT)} cy={cy(total[OPT])} r={6} className="dc-opt d-pop" style={{ ...d(3.4), transformOrigin: `${cx(OPT)}px ${cy(total[OPT])}px` }} />
        </svg>
        <div className="dlegend">
          <span>
            <i className="sw sw--total" />
            {L('Toplam maliyet', 'Total cost')}
          </span>
          <span>
            <i className="sw sw--hold" />
            {L('Stok tutma', 'Holding')}
          </span>
          <span>
            <i className="sw sw--short" />
            {L('Stoksuzluk', 'Shortage')}
          </span>
        </div>
      </Panel>
    </div>
  );
}

/* 3 — Exceptions first --------------------------------------------- */
function Exceptions() {
  const L = useL();
  const n = useSteps(5, 420, 500);
  const rows = [
    { item: 'PN-4471', name: L('Conta seti', 'Gasket set'), why: L('Talep yükseliyor', 'Demand rising'), tone: 'warn' as const, tag: L('İncele', 'Review') },
    { item: 'PN-8802', name: L('Rulman 6204', 'Bearing 6204'), why: L('Stok 9 gün içinde biter', 'Stock out in 9 days'), tone: 'bad' as const, tag: L('Acil', 'Urgent') },
    { item: 'DF-2210', name: L('Tahrik flanşı', 'Drive flange'), why: L('Tahmin güvenilir', 'Forecast reliable'), tone: 'ok' as const, tag: L('Onayla', 'Approve') },
    { item: 'KP-1190', name: L('Kaplin', 'Coupling'), why: L('Veri yetersiz', 'Too little data'), tone: 'muted' as const, tag: L('Manuel', 'Manual') },
    { item: 'VS-3307', name: L('Valf gövdesi', 'Valve body'), why: L('Fazla stok', 'Excess stock'), tone: 'warn' as const, tag: L('Ertele', 'Postpone') },
  ];
  return (
    <div className="dscr">
      <div className="dkpis">
        <div className="dkpi">
          <span>{L('Otomatik onaylanan', 'Auto-approved')}</span>
          <b>
            <Counter to={287} delay={0.2} />
          </b>
        </div>
        <div className="dkpi dkpi--warn">
          <span>{L('İnceleme bekleyen', 'Needs review')}</span>
          <b>
            <Counter to={14} delay={0.2} />
          </b>
        </div>
        <div className="dkpi dkpi--bad">
          <span>{L('Acil', 'Urgent')}</span>
          <b>
            <Counter to={3} delay={0.2} />
          </b>
        </div>
      </div>
      <Panel title={L('Bu hafta dikkat gerektirenler', 'Needs attention this week')} meta={<span className="dp__meta">{L('301 ürün', '301 items')}</span>}>
        <div className="dlist">
          {rows.map((r, i) =>
            n > i ? (
              <div key={r.item} className="dlist__row d-slide">
                <span className="font-mono">{r.item}</span>
                <span className="dlist__main">{r.name}</span>
                <span className="dlist__sub">{r.why}</span>
                <Badge tone={r.tone}>{r.tag}</Badge>
              </div>
            ) : null,
          )}
        </div>
      </Panel>
    </div>
  );
}

export function useDemandSlides() {
  const L = useL();
  return [
    { title: L('Belirsizlikle tahmin', 'Forecast with uncertainty'), caption: L('Tek bir sayı değil: bir aralık ve ne zaman güvenilebileceğini gösteren bir güvenilirlik puanı.', 'Not a single number: a range and a reliability score that show when it is safe to act.'), Scene: Forecast },
    { title: L('Sipariş kararı', 'Reorder decision'), caption: L('Senaryolar yan yana; maliyet eğrisi ekonomik optimumu gösterir.', 'Scenarios side by side, and the cost curve that marks the economic optimum.'), Scene: Decision },
    { title: L('Önce istisnalar', 'Exceptions first'), caption: L('Sorunsuz ürünler otomatik ilerler; ekip yalnızca dikkat gerektiren ürünlere bakar.', 'Healthy items flow through; the team only looks at the items that need attention.'), Scene: Exceptions },
  ];
}

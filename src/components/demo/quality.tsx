import type { CSSProperties } from 'react';
import { Badge, Check, Counter, Panel, Typing, useL, useSteps } from './kit';

/* 1 — Search in your own language ---------------------------------- */
function Search() {
  const L = useL();
  const QUERY = L('talaşlı işlem sonrası çapak kalıntısı', 'residual burr after deburring');
  const shown = useSteps(3, 380, 300 + QUERY.length * 45 + 500);
  const results = [
    { score: 86, path: [L('Çapak alma · Tahrik flanşı', 'Deburring · Drive flange'), L('Adım 40 · Titreşimli çapak alma', 'Step 40 · Vibratory deburring')], mode: L('Kenar radyüsü ve izin verilen çapak kontrol planında tanımlı değil', 'Edge radius and maximum residual burr not defined in the control plan'), sod: [6, 5, 6], ap: 'M' },
    { score: 81, path: [L('Çapak alma · Düz dişli', 'Deburring · Spur gear'), L('Adım 30 · Fırça ile çapak alma', 'Step 30 · Brush deburring')], mode: L('Azdırma sonrası diş yüzeyindeki çapak alınmamış', 'Burr on tooth flank after hobbing not removed'), sod: [7, 4, 5], ap: 'M' },
    { score: 77, path: [L('İşleme · Pompa gövdesi', 'Machining · Pump housing'), L('Adım 20 · Delme', 'Step 20 · Drilling')], mode: L('Kesişen deliklerde çıkış çapağı', 'Exit burr at cross-hole intersection'), sod: [8, 4, 6], ap: 'H' },
  ];
  return (
    <div className="dscr">
      <div className="dsearch">
        <span className="dsearch__icon">⌕</span>
        <span className="dsearch__q">
          <Typing text={QUERY} />
        </span>
        <span className="dlangs">
          <b>{L('TR', 'EN')}</b>
          <span>IT</span>
          <span>DE</span>
        </span>
      </div>
      <div className="dres-meta">
        <span>{L('2.852 kayıt · 63 kaynak', '2,852 records · 63 sources')}</span>
        {shown > 0 && <span className="d-fade">{L('30 sonuç · 0,8 sn', '30 results · 0.8 s')}</span>}
      </div>
      <div className="dres-list">
        {results.map((r, i) =>
          shown > i ? (
            <div key={i} className="dp dres d-fade">
              <div className="dres__top">
                <span className="dres__path">
                  <Badge tone="info">PFMEA</Badge> {r.path[0]} <span>›</span> {r.path[1]}
                </span>
                <Badge tone="ok">{L(`%${r.score}`, `${r.score}%`)}</Badge>
              </div>
              <p>
                <em>{L('Hata türü', 'Failure mode')}</em> {r.mode}
              </p>
              <div className="dsod">
                <span>S {r.sod[0]}</span>
                <span>O {r.sod[1]}</span>
                <span>D {r.sod[2]}</span>
                <Badge tone={r.ap === 'H' ? 'bad' : 'warn'}>AP {r.ap}</Badge>
              </div>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

/* 2 — From the 8D report ------------------------------------------- */
function useModes() {
  const L = useL();
  return [
    L('Döküm cidarında gözeneklilik', 'Porosity in casting wall'),
    L('Sızdırmazlık yüzeyi çizik', 'Sealing face scratched'),
    L('Sızdırmazlık testi basıncına ulaşılamadı', 'Leak-test pressure not reached'),
    L('Kapak tork değeri tolerans dışı', 'Cover torque out of specification'),
  ];
}

function EightD() {
  const L = useL();
  const modes = useModes();
  const n = useSteps(modes.length, 700, 1400);
  return (
    <div className="dscr dscr--2">
      <Panel title={L('8D raporu · Q-2026-114', '8D report · Q-2026-114')} meta={<span className="dp__meta">{L('Valf gövdesi · müşteride kaçak', 'Valve housing · leak at customer')}</span>}>
        <div className="ddoc">
          {[L('D2 · Problem tanımı', 'D2 · Problem description'), L('D4 · Kök neden analizi', 'D4 · Root cause analysis')].map((h, hi) => (
            <div key={h} className="ddoc__sec">
              <b>{h}</b>
              {[92, 78, 88, 64].map((w, li) => {
                const mark = (hi === 0 && li === 1) || (hi === 1 && (li === 0 || li === 2));
                return (
                  <span key={li} className="ddoc__line" style={{ width: `${w}%` }}>
                    {mark && <i className="ddoc__mark d-grow-x" style={{ '--d': `${0.6 + hi * 0.5 + li * 0.2}s` } as CSSProperties} />}
                  </span>
                );
              })}
            </div>
          ))}
          <span className="ddoc__scan" />
        </div>
      </Panel>
      <Panel title={L('Çıkarılan hata türleri', 'Failure modes derived')} meta={<Badge tone="gold">{L('YZ · yerel model', 'AI · local model')}</Badge>}>
        <div className="dchips">
          {modes.map((m, i) =>
            n > i ? (
              <div key={m} className="dchip d-slide">
                <span className="font-mono">{String(i + 1).padStart(2, '0')}</span>
                {m}
              </div>
            ) : null,
          )}
        </div>
      </Panel>
    </div>
  );
}

/* 3 — Coverage check ----------------------------------------------- */
function Coverage() {
  const L = useL();
  const modes = useModes();
  const verdicts = [
    { v: L('Karşılanıyor', 'Covered'), tone: 'ok' as const, rec: 'PFMEA 40-020 · rec 3' },
    { v: L('Karşılanıyor', 'Covered'), tone: 'ok' as const, rec: 'PFMEA 40-050 · rec 1' },
    { v: L('Kısmen', 'Partial'), tone: 'warn' as const, rec: 'PFMEA 40-070 · rec 2' },
    { v: L('Karşılanmıyor', 'Not covered'), tone: 'bad' as const, rec: L('eşleşen kayıt yok', 'no matching record') },
  ];
  const n = useSteps(modes.length, 900, 800);
  const count = (t: string) => verdicts.slice(0, n).filter((x) => x.tone === t).length;
  return (
    <div className="dscr">
      <div className="dkpis">
        <div className="dkpi dkpi--ok">
          <span>{L('Karşılanıyor', 'Covered')}</span>
          <b>{count('ok')}</b>
        </div>
        <div className="dkpi dkpi--warn">
          <span>{L('Kısmen', 'Partial')}</span>
          <b>{count('warn')}</b>
        </div>
        <div className="dkpi dkpi--bad">
          <span>{L('Karşılanmıyor', 'Not covered')}</span>
          <b>{count('bad')}</b>
        </div>
      </div>
      <Panel title={L('8D Q-2026-114 ↔ PFMEA Valf gövdesi', '8D Q-2026-114 ↔ PFMEA Valve housing')}>
        <div className="dlist">
          {modes.map((m, i) => (
            <div key={m} className="dlist__row">
              <span className="font-mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="dlist__main">{m}</span>
              <span className="dlist__sub">{n > i ? verdicts[i].rec : L('PFMEA taranıyor…', 'searching PFMEA…')}</span>
              {n > i ? (
                <span className="d-pop">
                  <Badge tone={verdicts[i].tone}>{verdicts[i].v}</Badge>
                </span>
              ) : (
                <Check state="wait" />
              )}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* 4 — Verifiable conclusion ---------------------------------------- */
function Conclusion() {
  const L = useL();
  const n = useSteps(3, 1100, 500);
  return (
    <div className="dscr">
      <Panel title={L('Sonuç', 'Conclusion')} meta={<Badge tone="warn">{L('Kısmen karşılanıyor', 'Partially covered')}</Badge>}>
        <p className="dtext">
          {L(
            'Dört hata türünden ikisi, eşleşen neden ve kontrol yöntemleriyle PFMEA kayıtlarında bulunuyor. Sızdırmazlık testi basıncı kısmen ele alınmış; kapak torku 60. adımda analiz edilmemiş.',
            'Two of four failure modes are traced to PFMEA records with matching causes and detection controls. Leak-test pressure is only partly covered; cover torque is not analysed at step 60.',
          )}
        </p>
        <div className="dcites">
          {['PFMEA 40-020 · rec 3', 'PFMEA 40-050 · rec 1', 'PFMEA 40-070 · rec 2'].map((c, i) => (
            <span key={c} className="dcite d-fade" style={{ '--d': `${0.3 + i * 0.15}s` } as CSSProperties}>
              {c}
            </span>
          ))}
        </div>
      </Panel>
      {n >= 1 && (
        <div className="d-fade">
          <Panel title={L('Önerilen aksiyon', 'Recommended action')} meta={<span className="dp__meta">{L('adım 60 · Montaj', 'step 60 · Assembly')}</span>}>
            <p className="dtext">
              {L(
                '“Kapak torku tolerans dışı” hata türünü nedeniyle birlikte ekleyin; %100 tork izlemeyi kontrol yöntemi yapın ve S/O/D puanlarını yeniden değerlendirin.',
                'Add “cover torque out of specification” with its cause, use 100% torque monitoring as detection control, and re-rate S/O/D.',
              )}
            </p>
          </Panel>
        </div>
      )}
      {n >= 2 && (
        <div className={`dreview d-fade${n >= 3 ? ' is-done' : ''}`}>
          <Check state={n >= 3 ? 'ok' : 'wait'} />
          <span>{n >= 3 ? L('Kalite mühendisi tarafından incelendi ve onaylandı', 'Reviewed and accepted by the quality engineer') : L('Uzman onayı bekleniyor', 'Waiting for expert review')}</span>
          <span className="dreview__trace">
            <Counter to={5} /> {L('sorgu · iz kaydı', 'queries · traced')}
          </span>
        </div>
      )}
    </div>
  );
}

export function useQualitySlides() {
  const L = useL();
  return [
    { title: L('Kendi dilinizde sorun', 'Ask in your own language'), caption: L('Doğal dilde bir soru; ilgili hata türleri, nedenleri ve risk seviyeleriyle bulunur.', 'A plain-language question finds the relevant failure modes, causes and risk levels.'), Scene: Search },
    { title: L('8D raporundan', 'From the 8D report'), caption: L('Yapay zekâ 8D raporunu okur ve kontrol edilecek hata türlerini çıkarır.', 'The AI reads the 8D report and derives the failure modes to verify.'), Scene: EightD },
    { title: L('Kapsam kontrolü', 'Coverage check'), caption: L('Her hata türü PFMEA’da aranır: karşılanıyor, kısmen ya da karşılanmıyor.', 'Each failure mode is searched in the PFMEA: covered, partially covered or not covered.'), Scene: Coverage },
    { title: L('Doğrulanabilir sonuç', 'A verifiable conclusion'), caption: L('Kaynak gösteren bir sonuç ve öneri; son karar kalite uzmanında.', 'A conclusion with cited records and a suggested action; the decision stays with the expert.'), Scene: Conclusion },
  ];
}

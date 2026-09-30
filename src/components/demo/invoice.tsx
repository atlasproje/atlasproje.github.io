import type { CSSProperties } from 'react';
import { Badge, Check, Panel, useL, useSteps } from './kit';

/* All company names, amounts and bank details are fictional; the IBAN is masked by design. */

/* 1 — Reading ------------------------------------------------------- */
function Reading() {
  const L = useL();
  const fields = [
    { k: L('Tedarikçi', 'Supplier'), v: L('Örnek Endüstri A.Ş.', 'Sample Industrial Ltd.') },
    { k: L('Fatura no', 'Invoice no.'), v: 'FTR-2026-0418' },
    { k: L('Tutar', 'Amount'), v: '₺84.250,00' },
    { k: L('Vade', 'Due date'), v: L('14 Ekim 2026', '14 Oct 2026') },
    { k: 'IBAN', v: 'TR•• •••• •••• •••• 4521' },
  ];
  const n = useSteps(fields.length, 420, 1500);
  return (
    <div className="dscr dscr--2">
      <Panel title={L('Parti PB-0107 · 3 / 12', 'Batch PB-0107 · 3 of 12')} meta={<Badge tone="info">{L('OCR · kendi sunucunuzda', 'OCR · on-premise')}</Badge>}>
        <div className="dinv">
          <div className="dinv__head">
            <b>{L('Örnek Endüstri A.Ş.', 'Sample Industrial Ltd.')}</b>
            <span>{L('FATURA', 'INVOICE')}</span>
          </div>
          {[70, 52, 60].map((w, i) => (
            <span key={i} className="ddoc__line" style={{ width: `${w}%` }} />
          ))}
          <div className="dinv__table">
            {[1, 2, 3, 4].map((r) => (
              <div key={r}>
                <span style={{ width: `${40 + r * 9}%` }} />
                <span />
              </div>
            ))}
          </div>
          <div className="dinv__total">
            <span>{L('Toplam', 'Total')}</span>
            <b>₺84.250,00</b>
          </div>
          <span className="ddoc__scan" />
        </div>
      </Panel>
      <Panel title={L('Okunan bilgiler', 'What we read')} meta={<span className="dp__meta">{L('yerel model', 'local model')}</span>}>
        <div className="dkv">
          {fields.map((f, i) => (
            <div key={f.k} className="dkv__row">
              <span>{f.k}</span>
              {n > i ? <b className="d-slide">{f.v}</b> : <i className="dkv__skel" />}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* 2 — Checks -------------------------------------------------------- */
function Checks() {
  const L = useL();
  const checks = [
    { k: L('Alıcı bilgisi fatura başlığıyla eşleşiyor', 'Recipient matches invoice header'), s: 'ok' as const },
    { k: L('IBAN biçimi ve kontrol hanesi', 'IBAN format and checksum'), s: 'ok' as const },
    { k: L('Tutar ödeme politikası içinde', 'Amount within payment policy'), s: 'ok' as const },
    { k: L('Daha önce ödenmemiş', 'Not already paid'), s: 'ok' as const },
    { k: L('Vade tarihi okundu', 'Due date read'), s: 'ok' as const },
    { k: L('Tedarikçi kayıtlarda var', 'Supplier in master data'), s: 'warn' as const },
  ];
  const n = useSteps(checks.length, 520, 500);
  return (
    <div className="dscr">
      <Panel title={L('Sistemin kontrol ettikleri', 'What the system checked')} meta={<span className="dp__meta">FTR-2026-0418 · ₺84.250,00</span>}>
        <div className="dchecks">
          {checks.map((c, i) => (
            <div key={c.k} className={`dchecks__row${n > i && c.s === 'warn' ? ' is-warn' : ''}`}>
              <Check state={n > i ? c.s : 'wait'} />
              <span>{c.k}</span>
              {n > i && <Badge tone={c.s === 'ok' ? 'ok' : 'warn'}>{c.s === 'ok' ? L('Geçerli', 'Valid') : L('Yeni tedarikçi', 'New supplier')}</Badge>}
            </div>
          ))}
        </div>
        {n >= checks.length && (
          <div className="dnote d-fade">
            {L('Yeni tedarikçi ve banka hesabı: onaylamadan önce güvenilir bir kaynaktan doğrulayın.', 'New supplier and bank account: verify them against a trusted source before approving.')}
          </div>
        )}
      </Panel>
    </div>
  );
}

/* 3 — Human decision ------------------------------------------------ */
function Decide() {
  const L = useL();
  const n = useSteps(3, 1200, 700);
  const options = [L('Onayla', 'Approve'), L('Taksitle öde', 'Pay in instalments'), L('Tedarikçiyi kaydet ve onayla', 'Register supplier and approve'), L('Ödemeden çıkar', 'Exclude from payment')];
  return (
    <div className="dscr dscr--center">
      <div className="ddecide">
        <b>{L('Siz karar vermeden hiçbir ödeme yapılmaz.', 'Nothing is paid until you decide.')}</b>
        <span>{L('FTR-2026-0418 · Örnek Endüstri A.Ş. · ₺84.250,00 · vade 14 Ekim', 'FTR-2026-0418 · Sample Industrial Ltd. · ₺84,250.00 · due 14 Oct')}</span>
      </div>
      <div className="dopts">
        {options.map((o, i) => (
          <div key={o} className={`dopt d-fade${i === 2 && n >= 2 ? ' is-picked' : ''}`} style={{ '--d': `${i * 0.1}s` } as CSSProperties}>
            {o}
          </div>
        ))}
        <span className={`dpointer${n >= 1 ? ' is-on' : ''}${n >= 2 ? ' is-click' : ''}`} />
      </div>
      {n >= 3 && (
        <div className="dtoast d-fade">
          <Check state="ok" />
          <div>
            <b>{L('14 Ekim 2026 için planlandı', 'Scheduled for 14 Oct 2026')}</b>
            <span>{L('Onaylayan: A. Yılmaz, finans · tedarikçi telefonla doğrulandı', 'Approved by A. Yılmaz, finance · supplier verified by phone')}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* 4 — Outflow and audit -------------------------------------------- */
const wk = [
  { w: '5.10', s: 38, dd: 12, a: 0 },
  { w: '12.10', s: 62, dd: 0, a: 18 },
  { w: '19.10', s: 24, dd: 12, a: 30 },
  { w: '26.10', s: 44, dd: 0, a: 22 },
  { w: '2.11', s: 18, dd: 12, a: 40 },
  { w: '9.11', s: 10, dd: 0, a: 26 },
];

function Outflow() {
  const L = useL();
  const audit = [
    [L('Yetki kontrolü', 'Verify authorization'), L('İZİN · politika v1.0', 'ALLOW · policy v1.0'), '45 ms'],
    [L('Partiyi yükle', 'Load batch'), L('12 doküman', '12 documents'), '50 ms'],
    [L('Dokümanları tanı', 'Recognise documents'), L('OCR · kendi sunucunuzda', 'OCR · on-premise'), '26 s'],
    [L('Faturaları çıkar', 'Extract invoices'), L('yerel model', 'local model'), '31 s'],
    [L('Politika kontrolleri', 'Policy checks'), L('11 geçerli · 1 işaretli', '11 valid · 1 flagged'), '2 s'],
    [L('İnsan kararı', 'Human decision'), L('A. Yılmaz · onaylandı', 'A. Yılmaz · approved'), '—'],
  ];
  const n = useSteps(audit.length, 450, 900);
  return (
    <div className="dscr dscr--2">
      <Panel title={L('Ödeme çıkışı · önümüzdeki 6 hafta', 'Outflow · next 6 weeks')} meta={<span className="dp__meta">{L('bin ₺', '₺ thousands')}</span>}>
        <div className="dbars">
          {wk.map((w, i) => (
            <div key={w.w} className="dbars__col">
              <div className="dbars__bar">
                <span className="seg seg--a d-grow-y" style={{ height: `${w.a}%`, '--d': `${0.3 + i * 0.1}s` } as CSSProperties} />
                <span className="seg seg--d d-grow-y" style={{ height: `${w.dd}%`, '--d': `${0.4 + i * 0.1}s` } as CSSProperties} />
                <span className="seg seg--s d-grow-y" style={{ height: `${w.s}%`, '--d': `${0.5 + i * 0.1}s` } as CSSProperties} />
              </div>
              <small>{w.w}</small>
            </div>
          ))}
        </div>
        <div className="dlegend">
          <span>
            <i className="sw sw--s" />
            {L('Planlandı', 'Scheduled')}
          </span>
          <span>
            <i className="sw sw--d" />
            {L('Otomatik ödeme', 'Direct debit')}
          </span>
          <span>
            <i className="sw sw--a" />
            {L('Onay bekliyor', 'Awaiting approval')}
          </span>
        </div>
      </Panel>
      <Panel title={L('İz kaydı', 'Audit trail')} meta={<span className="dp__meta">{L('tek işlem kimliği', 'one correlation id')}</span>}>
        <ol className="daudit">
          {audit.map(([step, detail, dur], i) =>
            n > i ? (
              <li key={step} className="d-slide">
                <i />
                <div>
                  <b>{step}</b>
                  <span>{detail}</span>
                </div>
                <small>{dur}</small>
              </li>
            ) : null,
          )}
        </ol>
      </Panel>
    </div>
  );
}

export function useInvoiceSlides() {
  const L = useL();
  return [
    { title: L('Okuma', 'Reading'), caption: L('Faturalar tanınır ve bilgiler çıkarılır: tedarikçi, tutar, vade, banka bilgisi.', 'Invoices are recognised and their data extracted: supplier, amount, due date, bank details.'), Scene: Reading },
    { title: L('Kontroller', 'Checks'), caption: L('Alıcı, IBAN, tutar, önceki ödemeler ve vade kontrol edilir; şüpheli durumlar işaretlenir.', 'Recipient, IBAN, amount, previous payments and due dates are verified; doubts are flagged.'), Scene: Checks },
    { title: L('İnsan kararı', 'Human decision'), caption: L('Açık bir karar olmadan hiçbir ödeme çıkmaz: onayla, taksitlendir ya da çıkar.', 'No payment leaves without an explicit decision: approve, pay in instalments or exclude.'), Scene: Decide },
    { title: L('Çıkış ve iz kaydı', 'Outflow and audit'), caption: L('Haftalık beklenen ödemeler ve yetkiler dahil her adımın eksiksiz kaydı.', 'Expected outflows week by week and a complete trace of every step, authorisations included.'), Scene: Outflow },
  ];
}

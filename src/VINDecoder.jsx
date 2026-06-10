import React, { useState, useEffect, useRef } from 'react';
import {
  cleanVin, illegalChars, wmiInfo, checkDigit, decodeYear, segMeta,
  certRef, fmtDate, makeList, modelList, yearList,
  statusLight, statusCert, makeKindOf,
  buildPrompt, parseReport, fallbackReport, positionGuide,
  CURRENT_YEAR,
} from './vinLogic';

/* ── Tiny icon helper using Lucide (loaded via CDN) ──────────────────────── */
function Icon({ name, size = 18, style, className }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && window.lucide) {
      window.lucide.createIcons({ nodes: [ref.current] });
    }
  });
  return (
    <i
      ref={ref}
      data-lucide={name}
      style={{ width: size, height: size, display: 'inline-block', flexShrink: 0, ...style }}
      className={className}
    />
  );
}

/* ── Chevron for selects ─────────────────────────────────────────────────── */
function SelectWrap({ label, value, onChange, options, placeholder = 'Select' }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
      <span style={{ font: '500 13px/1 var(--font-ui)', color: 'var(--fg-secondary)' }}>{label}</span>
      <span style={{ position: 'relative', display: 'block' }}>
        <select
          value={value}
          onChange={onChange}
          style={{
            width: '100%', height: 44, borderRadius: 8,
            border: '1px solid var(--border-default)',
            background: '#fff', padding: '0 38px 0 13px',
            font: '400 14px/1 var(--font-ui)', color: 'var(--fg-primary)',
            appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer',
          }}
        >
          <option value="">{placeholder}</option>
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <Icon name="chevron-down" size={18} style={{ position: 'absolute', right: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-muted)', pointerEvents: 'none' }} />
      </span>
    </label>
  );
}

/* ── AI call ─────────────────────────────────────────────────────────────── */
async function callAI(decoded) {
  try {
    const res = await fetch('/api/decode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: buildPrompt(decoded) }),
    });
    if (!res.ok) throw new Error('API error ' + res.status);
    const data = await res.json();
    const rep = parseReport(data.text || '');
    if (!rep || !rep.headline) throw new Error('parse');
    return { ...rep, source: 'ai' };
  } catch {
    return { ...fallbackReport(decoded), source: 'fallback' };
  }
}

/* ── Main component ──────────────────────────────────────────────────────── */
export default function VINDecoder() {
  const [vin, setVin] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [autoMake, setAutoMake] = useState(false);
  const [decoded, setDecoded] = useState(null);
  const [aiState, setAiState] = useState('idle'); // idle | loading | done
  const [report, setReport] = useState(null);
  const [decodedAt, setDecodedAt] = useState(null);

  /* Lucide icons after any render */
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });

  /* ── Input handler ── */
  function handleVin(e) {
    const v = cleanVin(e.target.value);
    setVin(v);
    const info = wmiInfo(v);
    if (v.length >= 3 && info.make && (!make || autoMake)) {
      if (info.make !== make) {
        setMake(info.make);
        setAutoMake(true);
        setModel('');
      }
    }
    if (v.length >= 10 && !year) {
      const yr = decodeYear(v, null);
      if (yr) setYear(String(yr.year));
    }
  }

  function loadSample(v, mk, mo, yr) {
    setVin(cleanVin(v));
    setMake(mk); setModel(mo); setYear(yr);
    setAutoMake(false); setDecoded(null); setAiState('idle'); setReport(null);
  }

  function canDecode() {
    const v = cleanVin(vin);
    return v.length === 17 && illegalChars(v).length === 0 && !!make && !!model && !!year;
  }

  async function doDecode() {
    if (!canDecode()) return;
    const v = cleanVin(vin);
    const info = wmiInfo(v);
    const cd = checkDigit(v);
    const yr = decodeYear(v, year);
    const userYear = +year;
    const discrepancy = (yr && yr.candidates.length && !yr.candidates.includes(userYear))
      ? { flag: true, userYear, candidates: yr.candidates }
      : { flag: false };
    const d = { vin: v, info, cd, yr, userMake: make, userModel: model, userYear: year, discrepancy };
    const ts = Date.now();
    setDecoded(d); setDecodedAt(ts); setAiState('loading'); setReport(null);
    const rep = await callAI(d);
    setReport(rep); setAiState('done');
  }

  function doReset() {
    setVin(''); setMake(''); setModel(''); setYear('');
    setAutoMake(false); setDecoded(null); setAiState('idle'); setReport(null);
  }

  /* ── Derived values ── */
  const cleanedVin = cleanVin(vin);
  const n = cleanedVin.length;
  const illegal = illegalChars(cleanedVin);
  const cdLive = n === 17 ? checkDigit(cleanedVin) : null;
  const liveInfo = n >= 1 ? wmiInfo(cleanedVin) : null;
  const cdApplicableLive = !!liveInfo && liveInfo.region === 'North America';

  /* Validation checks */
  const checks = [];
  checks.push(n === 17
    ? { label: 'Length', detail: '17 characters', ok: true }
    : { label: 'Length', detail: n + ' / 17 characters', ok: false });
  checks.push(illegal.length === 0
    ? { label: 'Characters', detail: 'No I, O or Q', ok: true }
    : { label: 'Characters', detail: 'Remove: ' + illegal.join(', '), ok: false });
  if (n === 17 && illegal.length === 0) {
    if (cdLive && cdLive.computable) {
      if (cdApplicableLive) {
        checks.push(cdLive.valid
          ? { label: 'Check digit', detail: 'Valid (position 9 = ' + cdLive.expected + ')', ok: true }
          : { label: 'Check digit', detail: 'Mismatch — expected ' + cdLive.expected + ', found ' + cdLive.actual, ok: false });
      } else {
        checks.push(cdLive.valid
          ? { label: 'Check digit', detail: 'Valid — optional for ' + (liveInfo?.region || '') + ' vehicles', ok: true }
          : { label: 'Check digit', detail: 'Not required for ' + (liveInfo?.region || '') + ' vehicles', ok: null });
      }
    } else {
      checks.push({ label: 'Check digit', detail: 'Not computable', ok: false });
    }
  } else {
    checks.push({ label: 'Check digit', detail: 'Enter all 17 characters', ok: null });
  }
  const styledChecks = checks.map(c => {
    if (c.ok === true)  return { ...c, icon: 'check-circle', color: 'var(--success)',   bg: 'var(--success-light)' };
    if (c.ok === false) return { ...c, icon: 'x-circle',     color: 'var(--error)',     bg: 'var(--error-light)' };
    return                    { ...c, icon: 'circle',       color: 'var(--fg-muted)',  bg: 'transparent' };
  });

  const can = canDecode();
  const vinBorder = n === 17 ? 'var(--success)' : (n > 0 && illegal.length > 0 ? 'var(--error)' : 'var(--border-default)');
  const vinCountColor = n === 17 ? 'var(--success)' : (n > 17 ? 'var(--error)' : 'var(--fg-muted)');

  /* ── Results derived ── */
  let strip = [], groups = [], certRows = [], issues = [], posGuide = [], dv = {};
  const d = decoded;
  if (d) {
    strip = d.vin.split('').map((ch, i) => {
      const pos = i + 1; const m = segMeta(pos);
      return { pos, ch, bg: m.bg, fg: m.fg, bd: m.bd, label: m.label };
    });

    const code = d.info.code;
    const cd = d.cd;
    const cdApplicable = d.info.region === 'North America';
    const cdKind = cdApplicable
      ? ((cd && cd.valid) ? 'verified' : 'mismatch')
      : ((cd && cd.valid) ? 'verified' : 'na');
    const mkKind = makeKindOf(d);
    const yearKind = d.discrepancy.flag ? 'review' : 'verified';

    let cdResultText, cdCertSub;
    if (cdApplicable) {
      cdResultText = (cd && cd.valid)
        ? ('Valid — position 9 correctly reads ' + cd.expected)
        : ('Mismatch — should be ' + (cd ? cd.expected : '?') + ', VIN shows ' + (cd ? cd.actual : '?'));
      cdCertSub = (cd && cd.valid)
        ? ('Position 9 valid (' + cd.expected + ')')
        : ('Mismatch — expected ' + (cd ? cd.expected : '?') + ', shows ' + (cd ? cd.actual : '?'));
    } else {
      cdResultText = (cd && cd.valid)
        ? ('Not required for ' + d.info.region + '-built vehicles — though position 9 does match the calculated ' + cd.expected + '.')
        : ('Not required for ' + d.info.region + '-built vehicles. ' + (d.info.make || 'This manufacturer') + ' is not obliged to encode a check digit, so a non-matching position 9 is normal — not an error.');
      cdCertSub = (cd && cd.valid)
        ? ('Optional for ' + d.info.region + ' · matches anyway')
        : ('Optional outside North America');
    }

    /* Grouped breakdown */
    const charBox = pos => {
      const m = segMeta(pos);
      return { ch: d.vin[pos - 1], bg: m.bg, fg: m.fg };
    };
    const charsOf = (a, b) => { const o = []; for (let p = a; p <= b; p++) o.push(charBox(p)); return o; };
    const mkRow = (label, value, kind) => {
      if (!kind) return { label, value, hasStatus: false, rowBg: '#fff' };
      const st = statusLight(kind);
      return { label, value, hasStatus: true, rowBg: st.rowBg, statusBg: st.bg, statusFg: st.fg, statusIcon: st.icon, statusLabel: st.label };
    };
    groups = [
      { tag: 'WMI 1–3', title: 'Manufacturer identifier', blurb: 'Who built the vehicle and the country it was made in.',
        chars: charsOf(1, 3), tagBg: 'var(--at-blue-100)', tagFg: 'var(--at-blue-dark)', headBg: 'var(--at-blue-50)', borderColor: 'var(--border-subtle)',
        rows: [
          mkRow('Country / region of origin', d.info.country + ' · ' + d.info.region, null),
          mkRow('Manufacturer — read from VIN', d.info.make || ('Not in registry (code ' + code + ')'), mkKind),
          mkRow('Make — confirmed', d.userMake, null),
        ] },
      { tag: 'VDS 4–8', title: 'Vehicle descriptor', blurb: 'Model, body, engine & trim codes — defined by each manufacturer, not publicly standardised.',
        chars: charsOf(4, 8), tagBg: 'var(--highlight-light)', tagFg: 'var(--highlight-dark)', headBg: '#faf8fe', borderColor: 'var(--border-subtle)',
        rows: [
          mkRow('Descriptor code (positions 4–8)', d.vin.slice(3, 8), null),
          mkRow('Model — confirmed', d.userModel, null),
        ] },
      { tag: 'Pos 9', title: 'Check digit', blurb: 'A mod-11 integrity check. Mandatory only for North American vehicles — European and South African manufacturers are not required to encode it.',
        chars: charsOf(9, 9), tagBg: 'var(--warning-light)', tagFg: 'var(--warning-dark)', headBg: '#fffdf4', borderColor: cdKind === 'mismatch' ? 'var(--error)' : 'var(--border-subtle)',
        rows: [mkRow('Result', cdResultText, cdKind)] },
      { tag: 'VIS 10–17', title: 'Vehicle identity', blurb: 'When and where it was built, plus its unique serial number.',
        chars: charsOf(10, 17), tagBg: 'var(--success-light)', tagFg: 'var(--success-dark)', headBg: '#f5fbf7', borderColor: 'var(--border-subtle)',
        rows: [
          mkRow('Model year — read from VIN', d.yr ? d.yr.candidates.join(' or ') : '—', yearKind),
          mkRow('Year of first registration — confirmed', d.userYear, yearKind),
          mkRow('Assembly plant (position 11)', d.vin[10], null),
          mkRow('Production serial (positions 12–17)', d.vin.slice(11), null),
        ] },
    ];

    /* Issues */
    if (cdKind === 'mismatch') issues.push({ text: 'Check digit mismatch — position 9 should be ' + cd.expected + ' but the VIN shows ' + cd.actual + '. The VIN may be mistyped or altered.', icon: 'x-circle', color: 'var(--error-dark)' });
    if (d.discrepancy.flag) issues.push({ text: 'Year mismatch — the VIN indicates ' + d.yr.candidates.join(' or ') + ', but ' + d.userYear + ' was entered as the year of first registration.', icon: 'alert-triangle', color: 'var(--warning-dark)' });
    const um = (d.userMake || '').toLowerCase(), vm = (d.info.make || '').toLowerCase();
    if (d.info.make && vm !== um && vm.indexOf(um) < 0 && um.indexOf(vm) < 0) {
      issues.push({ text: 'Make mismatch — the VIN points to ' + d.info.make + ' but ' + d.userMake + ' was selected.', icon: 'alert-triangle', color: 'var(--warning-dark)' });
    }
    if (!d.info.make) issues.push({ text: 'Manufacturer code ' + code + ' is not in the local registry — confirm the make manually.', icon: 'alert-triangle', color: 'var(--warning-dark)' });

    /* Certificate */
    let overall;
    if (cdKind === 'mismatch') overall = 'attention';
    else if (d.discrepancy.flag || mkKind !== 'verified') overall = 'review';
    else overall = 'verified';
    const cbMap = {
      verified:  { bg: 'var(--success-light)', fg: 'var(--success-dark)', icon: 'shield-check',   label: 'Verified' },
      review:    { bg: 'var(--warning-light)', fg: 'var(--warning-dark)', icon: 'alert-triangle', label: 'Review needed' },
      attention: { bg: 'var(--error-light)',   fg: 'var(--error-dark)',   icon: 'shield-alert',   label: 'Attention' },
    };
    const cb = cbMap[overall];
    const wrapC = kind => { const sx = statusCert(kind); return { statusColor: sx.color, statusIcon: sx.icon, statusLabel: sx.label }; };
    certRows = [
      { icon: 'scan-line',  iconBg: 'var(--at-blue)',      title: 'VIN format',        sub: '17 characters · no illegal letters (I, O, Q)', ...wrapC('verified') },
      { icon: 'calculator', iconBg: 'var(--success)',      title: 'Check digit',       sub: cdCertSub, ...wrapC(cdKind) },
      { icon: 'building-2', iconBg: 'var(--highlight)',    title: 'Manufacturer',      sub: d.info.make ? (d.info.make + ' · ' + code) : ('Code ' + code + ' — not in registry'), ...wrapC(mkKind) },
      { icon: 'calendar',   iconBg: '#0D9488',             title: 'Model year',        sub: d.discrepancy.flag ? ('VIN ' + d.yr.candidates.join('/') + ' vs entered ' + d.userYear) : ((d.yr ? d.yr.candidates.join(' or ') : '—') + ' · confirmed'), ...wrapC(yearKind) },
      { icon: 'globe',      iconBg: 'var(--at-blue-dark)', title: 'Country of origin', sub: d.info.country + ' · ' + d.info.region, ...wrapC('verified') },
    ];

    posGuide = positionGuide(d.vin);

    dv = {
      title: [d.userYear, d.userMake, d.userModel].filter(Boolean).join(' ') || (d.userMake || 'Vehicle'),
      vinDisplay: d.vin,
      wmiCode: code,
      certId: certRef(d.vin),
      issuedOn: fmtDate(decodedAt),
      certBadgeBg: cb.bg, certBadgeFg: cb.fg, certBadgeIcon: cb.icon, certBadgeLabel: cb.label,
    };
  }
  const hasIssues = issues.length > 0;

  /* ─────────────────────── RENDER ──────────────────────────────────────── */
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)', fontFamily: 'var(--font-ui)', color: 'var(--fg-primary)', WebkitFontSmoothing: 'antialiased' }}>
      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 940, margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img src="/logo-wordmark-colour.svg" alt="AutoTrader" style={{ height: 22, width: 'auto' }} />
            <span style={{ width: 1, height: 22, background: 'var(--border-subtle)', display: 'inline-block' }} />
            <span style={{ font: '500 15px/1 var(--font-ui)', color: 'var(--fg-primary)' }}>VIN decoder</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--fg-secondary)', font: '400 13px/1 var(--font-ui)' }}>
            <Icon name="shield-check" size={16} style={{ color: 'var(--at-blue)' }} />
            <span>ISO&nbsp;3779 verified decode</span>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 940, margin: '0 auto', padding: '28px 24px 64px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* ── Input card ── */}
        <section style={{ background: '#fff', border: '1px solid var(--border-subtle)', borderRadius: 12, boxShadow: 'var(--shadow-s)', overflow: 'hidden' }}>
          <div style={{ padding: '24px 24px 8px' }}>
            <p style={{ font: '700 12px/1 var(--font-label)', letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--at-blue)', margin: '0 0 8px' }}>Vehicle identification</p>
            <h1 style={{ font: '500 28px/1.15 var(--font-ui)', color: 'var(--fg-primary)', margin: '0 0 6px' }}>Decode &amp; verify a VIN</h1>
            <p style={{ font: '400 15px/1.45 var(--font-ui)', color: 'var(--fg-secondary)', margin: 0, maxWidth: 620 }}>
              Enter a 17-character Vehicle Identification Number and confirm the make, model and year. We validate it against the ISO&nbsp;3779 standard and build a full vehicle profile.
            </p>
          </div>

          <div style={{ padding: '18px 24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* VIN field */}
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
                <label htmlFor="vin-in" style={{ font: '500 13px/1 var(--font-ui)', color: 'var(--fg-secondary)' }}>VIN — 17 characters</label>
                <span style={{ font: '500 12px/1 var(--font-label)', color: vinCountColor }}>{n} / 17</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 56, border: '1.5px solid ' + vinBorder, borderRadius: 8, background: '#fff', padding: '0 14px' }}>
                <Icon name="scan-line" size={22} style={{ color: 'var(--fg-muted)', flexShrink: 0 }} />
                <input
                  id="vin-in"
                  value={vin}
                  onChange={handleVin}
                  placeholder="e.g. 1HGCM82633A004352"
                  spellCheck={false}
                  autoComplete="off"
                  style={{
                    flex: 1, minWidth: 0, border: 0, outline: 'none', background: 'transparent',
                    font: '600 21px/1 ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
                    letterSpacing: 3, textTransform: 'uppercase', color: 'var(--fg-primary)',
                  }}
                />
              </div>

              {/* Character preview strip */}
              {n > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 12 }}>
                  {cleanedVin.split('').map((ch, i) => {
                    const pos = i + 1;
                    if (/[IOQ]/.test(ch)) {
                      return <span key={i} title="Illegal character (I, O, Q not allowed)" style={{ width: 24, height: 30, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 14px/1 ui-monospace, monospace', background: 'var(--error-light)', color: 'var(--error-dark)', border: '1px solid var(--error)' }}>{ch}</span>;
                    }
                    const m = segMeta(pos);
                    return <span key={i} title={`Position ${pos} · ${m.label}`} style={{ width: 24, height: 30, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 14px/1 ui-monospace, monospace', background: m.bg, color: m.fg, border: '1px solid transparent' }}>{ch}</span>;
                  })}
                </div>
              )}
            </div>

            {/* Dropdowns */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              <SelectWrap label="Make" value={make} onChange={e => { setMake(e.target.value); setAutoMake(false); setModel(''); }} options={makeList(make)} placeholder="Select make" />
              <SelectWrap label="Model" value={model} onChange={e => setModel(e.target.value)} options={modelList(make, model)} placeholder="Select model" />
              <SelectWrap label="Year of first registration" value={year} onChange={e => setYear(e.target.value)} options={yearList()} placeholder="Select year" />
            </div>

            {/* Info + samples */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', font: '400 13px/1.4 var(--font-ui)', color: 'var(--fg-muted)' }}>
              <Icon name="info" size={15} style={{ flexShrink: 0 }} />
              <span>Make &amp; model are suggested from the VIN's manufacturer code — confirm or correct them.</span>
              <span style={{ color: 'var(--border-strong)' }}>·</span>
              <button onClick={() => loadSample('1HGCM82633A004352', 'Honda', 'Accord', '2003')} style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', font: '500 13px/1 var(--font-ui)', color: 'var(--at-blue)' }}>Try a sample VIN</button>
              <button onClick={() => loadSample('1HGCM82633A004352', 'Honda', 'Accord', '2013')} style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', font: '500 13px/1 var(--font-ui)', color: 'var(--at-blue)' }}>· year mismatch</button>
              <button onClick={() => loadSample('AAVZZZ6RZJU000123', 'Volkswagen', 'Polo', '2018')} style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', font: '500 13px/1 var(--font-ui)', color: 'var(--at-blue)' }}>· SA-built VW</button>
            </div>

            {/* Validation panel */}
            {n > 0 && (
              <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 10, overflow: 'hidden' }}>
                {styledChecks.map((c, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 16px', borderBottom: i < styledChecks.length - 1 ? '1px solid var(--border-subtle)' : 'none', background: c.bg }}>
                    <Icon name={c.icon} size={18} style={{ color: c.color, flexShrink: 0 }} />
                    <span style={{ font: '500 14px/1.3 var(--font-ui)', color: 'var(--fg-primary)', flexShrink: 0 }}>{c.label}</span>
                    <span style={{ font: '400 13px/1.3 var(--font-ui)', color: c.color, marginLeft: 'auto', textAlign: 'right' }}>{c.detail}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={doDecode}
                disabled={!can}
                style={{
                  height: 48, padding: '0 26px', border: 0, borderRadius: 6,
                  font: '700 16px/1 var(--font-label)',
                  display: 'inline-flex', alignItems: 'center', gap: 9,
                  background: can ? 'var(--at-blue)' : 'var(--neutral-200)',
                  color: can ? '#fff' : 'var(--fg-muted)',
                  cursor: can ? 'pointer' : 'not-allowed',
                }}
              >
                <Icon name="sparkles" size={18} />
                Decode VIN
              </button>
              {decoded && (
                <button
                  onClick={doReset}
                  style={{
                    height: 48, padding: '0 22px', border: '1px solid var(--neutral-300)', borderRadius: 6,
                    font: '700 14px/1 var(--font-label)',
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    background: '#fff', color: 'var(--at-blue-dark)', cursor: 'pointer',
                  }}
                >
                  <Icon name="refresh-cw" size={16} />
                  Decode another
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Results ── */}
        {decoded && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Verification certificate */}
            <section style={{ background: '#fff', border: '1px solid var(--border-subtle)', borderRadius: 16, boxShadow: 'var(--shadow-m)', overflow: 'hidden' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, padding: '22px 24px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--at-blue-50)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <img src="/logo-wordmark-colour.svg" alt="AutoTrader" style={{ height: 20, width: 'auto' }} />
                  <span style={{ font: '700 12px/1 var(--font-label)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--at-blue-dark)' }}>VIN verification certificate</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ font: '400 10px/1 var(--font-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginBottom: 6 }}>Reference</div>
                  <div style={{ font: '600 13px/1 ui-monospace, monospace', letterSpacing: 1, color: 'var(--fg-primary)' }}>{dv.certId}</div>
                </div>
              </div>

              {/* Vehicle hero */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '22px 24px', borderBottom: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 210 }}>
                  <div style={{ font: '400 11px/1 var(--font-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginBottom: 7 }}>Vehicle</div>
                  <div style={{ font: '500 22px/1.2 var(--font-ui)', color: 'var(--fg-primary)', marginBottom: 9 }}>{dv.title}</div>
                  <div style={{ font: '600 16px/1 ui-monospace, monospace', letterSpacing: 2, color: 'var(--fg-primary)', marginBottom: 13, wordBreak: 'break-all' }}>{dv.vinDisplay}</div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: '700 12px/1 var(--font-label)', letterSpacing: '.06em', textTransform: 'uppercase', padding: '8px 14px', borderRadius: 999, background: dv.certBadgeBg, color: dv.certBadgeFg }}>
                    <Icon name={dv.certBadgeIcon} size={15} />
                    {dv.certBadgeLabel}
                  </span>
                </div>
              </div>

              {/* Certificate rows */}
              {certRows.map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 15, padding: '15px 24px', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ width: 40, height: 40, borderRadius: 11, background: r.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon name={r.icon} size={20} style={{ color: '#fff' }} />
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ font: '500 15px/1.2 var(--font-ui)', color: 'var(--fg-primary)' }}>{r.title}</div>
                    <div style={{ font: '400 13px/1.35 var(--font-ui)', color: 'var(--fg-secondary)', marginTop: 3 }}>{r.sub}</div>
                  </div>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: '700 12px/1 var(--font-label)', letterSpacing: '.05em', textTransform: 'uppercase', color: r.statusColor, flexShrink: 0 }}>
                    {r.statusLabel}
                    <Icon name={r.statusIcon} size={18} />
                  </span>
                </div>
              ))}

              {/* Footer */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 32, padding: '20px 24px', flexWrap: 'wrap', background: 'var(--neutral-50)' }}>
                <div>
                  <div style={{ font: '400 10px/1 var(--font-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginBottom: 7 }}>Decoded on</div>
                  <div style={{ font: '500 14px/1.3 var(--font-ui)', color: 'var(--fg-primary)' }}>{dv.issuedOn}</div>
                </div>
                <div>
                  <div style={{ font: '400 10px/1 var(--font-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginBottom: 7 }}>Standard</div>
                  <div style={{ font: '500 14px/1.3 var(--font-ui)', color: 'var(--fg-primary)' }}>ISO 3779</div>
                </div>
                <div>
                  <div style={{ font: '400 10px/1 var(--font-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg-muted)', marginBottom: 7 }}>WMI code</div>
                  <div style={{ font: '500 14px/1.3 ui-monospace, monospace', color: 'var(--fg-primary)' }}>{dv.wmiCode}</div>
                </div>
              </div>
            </section>

            {/* Character strip */}
            <section style={{ background: '#fff', border: '1px solid var(--border-subtle)', borderRadius: 12, boxShadow: 'var(--shadow-s)', padding: '22px 24px' }}>
              <h3 style={{ font: '500 17px/1 var(--font-ui)', color: 'var(--fg-primary)', margin: '0 0 4px' }}>VIN structure</h3>
              <p style={{ font: '400 13px/1.4 var(--font-ui)', color: 'var(--fg-secondary)', margin: '0 0 16px' }}>Each position colour-coded by ISO&nbsp;3779 section.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {strip.map(s => (
                  <div key={s.pos} title={`Position ${s.pos} · ${s.label}`} style={{ width: 46, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <span style={{ font: '500 10px/1 var(--font-label)', color: 'var(--fg-muted)' }}>{s.pos}</span>
                    <span style={{ width: '100%', height: 48, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 20px/1 ui-monospace, monospace', background: s.bg, color: s.fg, border: s.bd }}>{s.ch}</span>
                    <span style={{ font: '500 9px/1.1 var(--font-label)', letterSpacing: '.03em', textTransform: 'uppercase', color: s.fg, textAlign: 'center' }}>{s.label}</span>
                  </div>
                ))}
              </div>
              {/* Legend */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
                <LegendItem color="var(--at-blue-100)" border="var(--at-blue-200)" label="WMI · positions 1–3 (manufacturer)" />
                <LegendItem color="var(--highlight-light)" border="#d9cdf3" label="VDS · 4–8 (attributes)" />
                <LegendItem color="var(--warning-light)" border="#f0e0a8" label="Check · 9" />
                <LegendItem color="var(--success-light)" border="#bfe6cd" label="VIS · 10–17 (year, plant, serial)" />
              </div>
            </section>

            {/* Decode breakdown */}
            <section style={{ background: '#fff', border: '1px solid var(--border-subtle)', borderRadius: 12, boxShadow: 'var(--shadow-s)', padding: '22px 24px' }}>
              <h3 style={{ font: '500 17px/1 var(--font-ui)', color: 'var(--fg-primary)', margin: '0 0 4px' }}>Decode breakdown</h3>
              <p style={{ font: '400 13px/1.4 var(--font-ui)', color: 'var(--fg-secondary)', margin: '0 0 16px' }}>Grouped by ISO&nbsp;3779 section, with anything that needs checking flagged.</p>

              {/* Status banner */}
              {hasIssues ? (
                <div style={{ border: '1px solid #f0e0a8', background: 'var(--warning-light)', borderRadius: 10, padding: '14px 16px', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 9 }}>
                    <Icon name="alert-triangle" size={17} style={{ color: 'var(--warning-dark)' }} />
                    <span style={{ font: '500 14px/1 var(--font-ui)', color: 'var(--warning-dark)' }}>Needs a check before you proceed</span>
                  </div>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {issues.map((iss, i) => (
                      <li key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
                        <Icon name={iss.icon} size={16} style={{ flexShrink: 0, marginTop: 2, color: iss.color }} />
                        <span style={{ font: '400 13px/1.5 var(--font-ui)', color: '#8a5a08' }}>{iss.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, border: '1px solid #bfe6cd', background: 'var(--success-light)', borderRadius: 10, padding: '13px 16px', marginBottom: 16 }}>
                  <Icon name="check-circle" size={18} style={{ flexShrink: 0, color: 'var(--success)' }} />
                  <span style={{ font: '500 14px/1.3 var(--font-ui)', color: 'var(--success-dark)' }}>All checks passed — the VIN structure is consistent with the details entered.</span>
                </div>
              )}

              {/* Grouped sections */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {groups.map((g, gi) => (
                  <div key={gi} style={{ border: '1px solid ' + g.borderColor, borderRadius: 12, overflow: 'hidden' }}>
                    {/* Group header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px 16px', background: g.headBg, flexWrap: 'wrap' }}>
                      <span style={{ font: '700 11px/1 var(--font-label)', letterSpacing: '.03em', padding: '5px 9px', borderRadius: 6, background: g.tagBg, color: g.tagFg, flexShrink: 0 }}>{g.tag}</span>
                      <div style={{ flex: 1, minWidth: 140 }}>
                        <div style={{ font: '500 15px/1.2 var(--font-ui)', color: 'var(--fg-primary)' }}>{g.title}</div>
                        <div style={{ font: '400 12px/1.4 var(--font-ui)', color: 'var(--fg-secondary)', marginTop: 2 }}>{g.blurb}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {g.chars.map((c, ci) => (
                          <span key={ci} style={{ width: 30, height: 34, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 15px/1 ui-monospace, monospace', background: c.bg, color: c.fg, border: '1px solid transparent' }}>{c.ch}</span>
                        ))}
                      </div>
                    </div>
                    {/* Rows */}
                    {g.rows.map((row, ri) => (
                      <div key={ri} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px', borderTop: '1px solid var(--border-subtle)', background: row.rowBg }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ font: '400 12px/1.2 var(--font-ui)', color: 'var(--fg-muted)', marginBottom: 4 }}>{row.label}</div>
                          <div style={{ font: '500 15px/1.35 var(--font-ui)', color: 'var(--fg-primary)' }}>{row.value}</div>
                        </div>
                        {row.hasStatus && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: '700 11px/1 var(--font-label)', letterSpacing: '.04em', textTransform: 'uppercase', padding: '6px 11px', borderRadius: 999, background: row.statusBg, color: row.statusFg, flexShrink: 0 }}>
                            <Icon name={row.statusIcon} size={14} />
                            {row.statusLabel}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Position guide */}
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border-subtle)' }}>
                <h4 style={{ font: '500 14px/1 var(--font-ui)', color: 'var(--fg-primary)', margin: '0 0 4px' }}>What each position means</h4>
                <p style={{ font: '400 12px/1.4 var(--font-ui)', color: 'var(--fg-secondary)', margin: '0 0 14px' }}>A quick reference for every character in this VIN.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(248px, 1fr))', gap: 8 }}>
                  {posGuide.map(p => (
                    <div key={p.pos} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 11px', border: '1px solid var(--border-subtle)', borderRadius: 9 }}>
                      <span style={{ font: '500 11px/1 var(--font-label)', color: 'var(--fg-muted)', width: 18, textAlign: 'right', flexShrink: 0 }}>{p.pos}</span>
                      <span style={{ width: 28, height: 30, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 14px/1 ui-monospace, monospace', background: p.bg, color: p.fg, flexShrink: 0 }}>{p.ch}</span>
                      <span style={{ font: '400 12px/1.35 var(--font-ui)', color: 'var(--fg-secondary)' }}>{p.exp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* AI report */}
            <section style={{ background: '#fff', border: '1px solid var(--border-subtle)', borderRadius: 12, boxShadow: 'var(--shadow-s)', padding: '22px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 16 }}>
                <Icon name="sparkles" size={19} style={{ color: 'var(--at-blue)' }} />
                <h3 style={{ font: '500 17px/1 var(--font-ui)', color: 'var(--fg-primary)', margin: 0 }}>Vehicle report</h3>
              </div>

              {aiState === 'loading' && (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11, color: 'var(--fg-secondary)', font: '400 14px/1 var(--font-ui)', padding: '6px 0 14px' }}>
                    <Icon name="loader-2" size={18} style={{ color: 'var(--at-blue)', animation: 'vinspin .9s linear infinite' }} />
                    Analysing the decoded VIN and building your report…
                  </div>
                  <div style={{ height: 14, width: '60%', background: 'var(--neutral-100)', borderRadius: 6, marginBottom: 10 }} />
                  <div style={{ height: 14, width: '92%', background: 'var(--neutral-100)', borderRadius: 6, marginBottom: 10 }} />
                  <div style={{ height: 14, width: '78%', background: 'var(--neutral-100)', borderRadius: 6 }} />
                </div>
              )}

              {aiState === 'done' && report && (
                <div>
                  {report.source === 'fallback' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 13px', borderRadius: 8, background: 'var(--at-blue-50)', border: '1px solid var(--at-blue-200)', marginBottom: 16, font: '400 13px/1.4 var(--font-ui)', color: 'var(--at-blue-dark)' }}>
                      <Icon name="info" size={16} style={{ flexShrink: 0 }} />
                      Live AI was unavailable, so this is a sample analysis built from the decoded data.
                    </div>
                  )}
                  <h4 style={{ font: '500 19px/1.3 var(--font-ui)', color: 'var(--fg-primary)', margin: '0 0 10px' }}>{report.headline}</h4>
                  <p style={{ font: '400 15px/1.6 var(--font-ui)', color: 'var(--fg-secondary)', margin: '0 0 20px', whiteSpace: 'pre-wrap' }}>{report.overview}</p>

                  <p style={{ font: '700 12px/1 var(--font-label)', letterSpacing: '.04em', textTransform: 'uppercase', color: 'var(--fg-muted)', margin: '0 0 11px' }}>Engine &amp; mechanical</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10, marginBottom: 20 }}>
                    {report.specs && report.specs.map((sp, i) => (
                      <div key={i} style={{ border: '1px solid var(--border-subtle)', borderRadius: 9, padding: '11px 13px' }}>
                        <div style={{ font: '400 12px/1 var(--font-ui)', color: 'var(--fg-muted)', marginBottom: 5 }}>{sp.label}</div>
                        <div style={{ font: '500 14px/1.3 var(--font-ui)', color: 'var(--fg-primary)' }}>{sp.value}</div>
                      </div>
                    ))}
                  </div>

                  {report.discrepancy && (
                    <div style={{ display: 'flex', gap: 11, padding: '14px 16px', borderRadius: 9, background: 'var(--warning-light)', border: '1px solid #f0e0a8' }}>
                      <Icon name="alert-triangle" size={18} style={{ flexShrink: 0, color: 'var(--warning-dark)', marginTop: 1 }} />
                      <div>
                        <div style={{ font: '500 13px/1 var(--font-ui)', color: 'var(--warning-dark)', marginBottom: 5 }}>Year discrepancy</div>
                        <div style={{ font: '400 14px/1.5 var(--font-ui)', color: '#8a5a08', whiteSpace: 'pre-wrap' }}>{report.discrepancy}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        )}

        <p style={{ font: '400 12px/1.5 var(--font-ui)', color: 'var(--fg-muted)', textAlign: 'center', margin: '8px 0 0' }}>
          Decoded from the ISO&nbsp;3779 standard &amp; Wikibooks WMI registry. Manufacturer-specific descriptor positions are not publicly standardised. For guidance only — verify with official records before purchase.
        </p>
      </main>
    </div>
  );
}

function LegendItem({ color, border, label }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: '400 12px/1 var(--font-ui)', color: 'var(--fg-secondary)' }}>
      <span style={{ width: 12, height: 12, borderRadius: 3, background: color, border: '1px solid ' + border, flexShrink: 0 }} />
      {label}
    </span>
  );
}

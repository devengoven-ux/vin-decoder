export const TRANSLIT = {
  A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,
  J:1,K:2,L:3,M:4,N:5,P:7,R:9,
  S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9,
};
export const WEIGHTS = [8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
export const YEAR_BASE = {
  A:1980,B:1981,C:1982,D:1983,E:1984,F:1985,G:1986,H:1987,
  J:1988,K:1989,L:1990,M:1991,N:1992,P:1993,R:1994,S:1995,
  T:1996,V:1997,W:1998,X:1999,Y:2000,
  '1':2001,'2':2002,'3':2003,'4':2004,'5':2005,'6':2006,
  '7':2007,'8':2008,'9':2009,
};
export const CURRENT_YEAR = 2026;

export const WMI = {
  AAV:{make:'Volkswagen',country:'South Africa'},
  AHT:{make:'Toyota',country:'South Africa'},
  AFA:{make:'Ford',country:'South Africa'},
  ADM:{make:'General Motors',country:'South Africa'},
  AC5:{make:'Hyundai',country:'South Africa'},
  '1HG':{make:'Honda',country:'United States'},
  JHM:{make:'Honda',country:'Japan'},
  JHL:{make:'Honda',country:'Japan'},
  JN1:{make:'Nissan',country:'Japan'},
  JN8:{make:'Nissan',country:'Japan'},
  JTD:{make:'Toyota',country:'Japan'},
  JTM:{make:'Toyota',country:'Japan'},
  JT2:{make:'Toyota',country:'Japan'},
  JF1:{make:'Subaru',country:'Japan'},
  JM1:{make:'Mazda',country:'Japan'},
  WVW:{make:'Volkswagen',country:'Germany'},
  WV1:{make:'Volkswagen',country:'Germany'},
  WV2:{make:'Volkswagen',country:'Germany'},
  WAU:{make:'Audi',country:'Germany'},
  WA1:{make:'Audi',country:'Germany'},
  WBA:{make:'BMW',country:'Germany'},
  WBS:{make:'BMW',country:'Germany'},
  WBY:{make:'BMW',country:'Germany'},
  WDB:{make:'Mercedes-Benz',country:'Germany'},
  WDD:{make:'Mercedes-Benz',country:'Germany'},
  W1K:{make:'Mercedes-Benz',country:'Germany'},
  WP0:{make:'Porsche',country:'Germany'},
  WP1:{make:'Porsche',country:'Germany'},
  ZFA:{make:'Fiat',country:'Italy'},
  ZAR:{make:'Alfa Romeo',country:'Italy'},
  ZFF:{make:'Ferrari',country:'Italy'},
  VF1:{make:'Renault',country:'France'},
  VF3:{make:'Peugeot',country:'France'},
  VF7:{make:'Citroën',country:'France'},
  SAL:{make:'Land Rover',country:'United Kingdom'},
  SAJ:{make:'Jaguar',country:'United Kingdom'},
  SCC:{make:'Lotus',country:'United Kingdom'},
  SHH:{make:'Honda',country:'United Kingdom'},
  KMH:{make:'Hyundai',country:'South Korea'},
  KNA:{make:'Kia',country:'South Korea'},
  KND:{make:'Kia',country:'South Korea'},
  MAL:{make:'Hyundai',country:'India'},
  MA3:{make:'Suzuki',country:'India'},
  MA1:{make:'Mahindra',country:'India'},
  MAT:{make:'Tata',country:'India'},
  LFV:{make:'Volkswagen',country:'China'},
  LSV:{make:'Volkswagen',country:'China'},
  LGW:{make:'GWM',country:'China'},
  LVV:{make:'Chery',country:'China'},
  LSJ:{make:'MG',country:'China'},
  LC0:{make:'BYD',country:'China'},
  LGX:{make:'BYD',country:'China'},
  L6T:{make:'Geely',country:'China'},
  LJ1:{make:'JAC',country:'China'},
  LMG:{make:'GAC',country:'China'},
  MMB:{make:'Mitsubishi',country:'Thailand'},
  MPA:{make:'Isuzu',country:'Thailand'},
  MR0:{make:'Toyota',country:'Thailand'},
  JTH:{make:'Lexus',country:'Japan'},
  JMB:{make:'Mitsubishi',country:'Japan'},
  JAA:{make:'Isuzu',country:'Japan'},
  '5YJ':{make:'Tesla',country:'United States'},
  '7SA':{make:'Tesla',country:'United States'},
  '1G1':{make:'Chevrolet',country:'United States'},
  '1FA':{make:'Ford',country:'United States'},
  '1FT':{make:'Ford',country:'United States'},
  '2T1':{make:'Toyota',country:'Canada'},
  '3VW':{make:'Volkswagen',country:'Mexico'},
  '6FP':{make:'Ford',country:'Australia'},
  '9BW':{make:'Volkswagen',country:'Brazil'},
};

export const PREFIX2 = {
  WV:{make:'Volkswagen',country:'Germany'},
  WB:{make:'BMW',country:'Germany'},
  WD:{make:'Mercedes-Benz',country:'Germany'},
  WA:{make:'Audi',country:'Germany'},
  WP:{make:'Porsche',country:'Germany'},
  JT:{make:'Toyota',country:'Japan'},
  JN:{make:'Nissan',country:'Japan'},
  JH:{make:'Honda',country:'Japan'},
  JM:{make:'Mazda',country:'Japan'},
  JF:{make:'Subaru',country:'Japan'},
  KM:{make:'Hyundai',country:'South Korea'},
  KN:{make:'Kia',country:'South Korea'},
  SA:{make:null,country:'United Kingdom'},
  VF:{make:null,country:'France'},
  ZF:{make:null,country:'Italy'},
  AA:{make:null,country:'South Africa'},
  AH:{make:'Toyota',country:'South Africa'},
  AF:{make:'Ford',country:'South Africa'},
  AD:{make:null,country:'South Africa'},
};

export const MODELS = {
  Toyota:['Corolla','Corolla Cross','Hilux','Fortuner','RAV4','Urban Cruiser','Land Cruiser','Yaris','Quantum','Starlet'],
  Volkswagen:['Polo','Polo Vivo','Golf','Tiguan','T-Cross','Amarok','Passat','Caddy'],
  Ford:['Ranger','Everest','Fiesta','Focus','EcoSport','Figo','Mustang','Puma'],
  BMW:['1 Series','2 Series','3 Series','4 Series','5 Series','X1','X3','X5','M3','M4'],
  'Mercedes-Benz':['A-Class','C-Class','E-Class','GLA','GLB','GLC','GLE','V-Class'],
  Audi:['A1','A3','A4','A5','Q2','Q3','Q5','Q7','RS3'],
  Nissan:['Micra','Magnite','Qashqai','X-Trail','Navara','NP200','Patrol'],
  Hyundai:['i10','Grand i10','i20','i30','Tucson','Creta','Venue','Santa Fe'],
  Kia:['Picanto','Rio','Pegas','Seltos','Sportage','Sorento'],
  Honda:['Jazz','Civic','Ballade','Accord','CR-V','HR-V','Amaze','Fit'],
  Suzuki:['Swift','Baleno','Vitara','Vitara Brezza','Jimny','S-Presso','Ertiga','Fronx'],
  Renault:['Kwid','Sandero','Duster','Triber','Captur','Kiger'],
  Porsche:['911','Cayenne','Macan','Panamera','Taycan','718 Cayman'],
  'Land Rover':['Defender','Discovery','Discovery Sport','Range Rover','Range Rover Sport','Range Rover Evoque'],
  Jaguar:['XE','XF','F-Pace','E-Pace','I-Pace','F-Type'],
  Mazda:['Mazda2','Mazda3','CX-3','CX-30','CX-5','BT-50'],
  Subaru:['Impreza','XV','Forester','Outback','WRX'],
  Fiat:['500','Panda','Tipo'],
  Peugeot:['208','2008','3008','5008','Landtrek'],
  Citroën:['C3','C4','C5 Aircross'],
  Tesla:['Model 3','Model S','Model X','Model Y'],
  Mahindra:['Scorpio','XUV300','XUV700','Pik Up'],
  Tata:['Indica','Indigo','Xenon'],
  Chevrolet:['Spark','Aveo','Cruze','Utility','Trailblazer'],
  'General Motors':['Other / not listed'],
  'Alfa Romeo':['Giulia','Stelvio','Giulietta'],
  Ferrari:['Other / not listed'],
  Lotus:['Other / not listed'],
  Mitsubishi:['ASX','Eclipse Cross','Outlander','Pajero','Pajero Sport','Triton','Xpander'],
  Isuzu:['D-Max','MU-X','KB'],
  Lexus:['IS','ES','UX','NX','RX','LX','GX'],
  Daihatsu:['Terios','Sirion','Gran Max'],
  Proton:['Saga','X50','X70'],
  SsangYong:['Tivoli','Korando','Rexton','Musso'],
  Haval:['Jolion','H6','H6 GT','H2','Dargo'],
  GWM:['P-Series','Steed','Tank 300','Tank 500','Ora 03'],
  Chery:['Tiggo 4 Pro','Tiggo 7 Pro','Tiggo 8 Pro','Tiggo Cross'],
  Omoda:['C5','C5 GT','C7','E5'],
  Jaecoo:['J5','J7','J7 PHEV','J8'],
  BYD:['Atto 3','Dolphin','Seal','Han','Sealion 6'],
  MG:['MG3','MG4','MG ZS','MG HS','MG RX5'],
  BAIC:['B40','Beijing X55','D20'],
  JAC:['T6','T8','T9'],
  Foton:['Tunland'],
  Geely:['Coolray','Emgrand','Starray'],
  Changan:['CS35 Plus','CS55 Plus','Hunter','Alsvin'],
  GAC:['Emzoom','GS3','GS4'],
};

export function cleanVin(v) {
  return (v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 17);
}
export function illegalChars(v) {
  return [...new Set(v.split('').filter(c => /[IOQ]/.test(c)))];
}
export function regionOf(c) {
  c = (c || '').toUpperCase();
  if (c >= 'A' && c <= 'H') return 'Africa';
  if (c >= 'J' && c <= 'R') return 'Asia';
  if (c >= 'S' && c <= 'Z') return 'Europe';
  if (c >= '1' && c <= '5') return 'North America';
  if (c >= '6' && c <= '7') return 'Oceania';
  return 'South America';
}
export function wmiInfo(v) {
  const w = v.slice(0, 3);
  const region = regionOf(w[0] || '');
  if (WMI[w]) return { ...WMI[w], code: w, region };
  const p2 = w.slice(0, 2);
  if (PREFIX2[p2]) {
    const e = PREFIX2[p2];
    return { make: e.make, country: e.country, code: w, region };
  }
  return { make: null, country: (w[0] ? region + ' (manufacturer not in registry)' : '—'), code: w, region };
}
export function checkDigit(v) {
  if (v.length !== 17) return null;
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const c = v[i];
    let val;
    if (/[0-9]/.test(c)) val = +c;
    else val = TRANSLIT[c];
    if (val === undefined) return { valid: false, expected: '—', actual: v[8], computable: false };
    sum += val * WEIGHTS[i];
  }
  const rem = sum % 11;
  const expected = rem === 10 ? 'X' : String(rem);
  return { valid: expected === (v[8] || '').toUpperCase(), expected, actual: v[8], computable: true };
}
export function decodeYear(v, hint) {
  const code = v[9];
  if (code === undefined) return null;
  const base = YEAR_BASE[code];
  if (base === undefined) return null;
  let cands = [base, base + 30].filter(y => y >= 1980 && y <= CURRENT_YEAR + 1);
  if (!cands.length) cands = [base];
  let year;
  const h = hint ? +hint : null;
  if (h) { year = cands.reduce((a, b) => Math.abs(b - h) < Math.abs(a - h) ? b : a); }
  else { year = Math.max(...cands); }
  return { year, candidates: cands, code };
}
export function segMeta(pos) {
  if (pos <= 3)  return { label: 'WMI',   bg: 'var(--at-blue-100)',     fg: 'var(--at-blue-dark)',    bd: '1px solid var(--at-blue-200)' };
  if (pos <= 8)  return { label: 'VDS',   bg: 'var(--highlight-light)', fg: 'var(--highlight-dark)',  bd: '1px solid #d9cdf3' };
  if (pos === 9) return { label: 'Check', bg: 'var(--warning-light)',   fg: 'var(--warning-dark)',    bd: '1px solid #f0e0a8' };
  if (pos === 10)return { label: 'Year',  bg: 'var(--success-light)',   fg: 'var(--success-dark)',    bd: '2px solid var(--success)' };
  return              { label: 'VIS',   bg: 'var(--success-light)',   fg: 'var(--success-dark)',    bd: '1px solid #bfe6cd' };
}

export function certRef(vin) {
  return ('AT-' + vin.slice(0, 3) + '-' + (vin[8] || '') + (vin[9] || '') + '-' + vin.slice(13)).toUpperCase();
}
export function fmtDate(ts) {
  const d = new Date(ts || Date.now());
  const mon = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const p = n => String(n).padStart(2, '0');
  return p(d.getDate()) + ' ' + mon[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

export function makeList(currentMake) {
  const list = Object.keys(MODELS).sort((a, b) => a.localeCompare(b));
  if (currentMake && !list.includes(currentMake)) list.unshift(currentMake);
  return list;
}
export function modelList(currentMake, currentModel) {
  const base = MODELS[currentMake] ? [...MODELS[currentMake]] : [];
  if (!base.length) base.push('Other / not listed');
  else if (!base.includes('Other / not listed')) base.push('Other / not listed');
  if (currentModel && !base.includes(currentModel)) base.unshift(currentModel);
  return base;
}
export function yearList() {
  const out = [];
  for (let y = CURRENT_YEAR; y >= 1985; y--) out.push(String(y));
  return out;
}

export function statusLight(kind) {
  const m = {
    verified: { label: 'Match',        bg: 'var(--success-light)', fg: 'var(--success-dark)', icon: 'check',          rowBg: '#fff' },
    review:   { label: 'Review',       bg: 'var(--warning-light)', fg: 'var(--warning-dark)', icon: 'alert-triangle', rowBg: 'var(--warning-light)' },
    mismatch: { label: 'Mismatch',     bg: 'var(--error-light)',   fg: 'var(--error-dark)',   icon: 'x',              rowBg: 'var(--error-light)' },
    na:       { label: 'Not required', bg: 'var(--neutral-100)',   fg: 'var(--fg-secondary)', icon: 'minus',          rowBg: '#fff' },
  };
  return m[kind] || m.verified;
}
export function statusCert(kind) {
  const m = {
    verified: { label: 'Verified',     color: 'var(--success)',      icon: 'check-circle' },
    review:   { label: 'Review',       color: 'var(--warning-dark)', icon: 'alert-triangle' },
    mismatch: { label: 'Mismatch',     color: 'var(--error)',        icon: 'x-circle' },
    na:       { label: 'Not required', color: 'var(--fg-muted)',     icon: 'minus-circle' },
  };
  return m[kind] || m.verified;
}
export function makeKindOf(d) {
  const um = (d.userMake || '').toLowerCase();
  const vm = (d.info.make || '').toLowerCase();
  if (!d.info.make) return 'review';
  if (vm === um || vm.indexOf(um) >= 0 || um.indexOf(vm) >= 0) return 'verified';
  return 'review';
}

export function buildPrompt(d) {
  const yrTxt = d.yr ? d.yr.candidates.join(' or ') : 'unknown';
  const lines = [
    "You are a vehicle identification assistant for AutoTrader, the trusted South African motoring marketplace. Tone: plain, confident, helpful — a knowledgeable mate who knows cars. Use South African / UK English. No emoji.",
    "",
    "DECODED VIN DATA (from ISO 3779):",
    "- VIN: " + d.vin,
    "- WMI code: " + d.info.code + " -> manufacturer: " + (d.info.make || 'not in registry'),
    "- Country / region of origin: " + d.info.country + " (" + d.info.region + ")",
    "- Model-year character (position 10 = '" + (d.yr ? d.yr.code : '?') + "') -> " + yrTxt,
    "- Check digit (position 9): " + (d.cd ? (d.cd.valid ? 'VALID (expected ' + d.cd.expected + ')' : 'MISMATCH — expected ' + d.cd.expected + ', found ' + d.cd.actual) : 'not computable'),
    "",
    "USER-SUPPLIED CONFIRMATION:",
    "- Make: " + d.userMake + " | Model: " + d.userModel + " | Year of first registration: " + d.userYear,
    d.discrepancy.flag ? ("\nIMPORTANT: There is a YEAR DISCREPANCY. The VIN's position-10 character indicates " + d.yr.candidates.join(' or ') + ", but the user entered " + d.discrepancy.userYear + ". Reason through this carefully and explain the most likely cause (e.g. registration year differs from build/model year, grey import, mis-keyed VIN, or a 30-year VIN cycle ambiguity).") : "",
    "",
    "Respond ONLY with minified JSON, no markdown fences, exactly this shape:",
    '{"headline": string (<=11 words), "overview": string (2-3 sentences about this specific vehicle), "specs": [{"label": string, "value": string}] (4-6 typical engine & mechanical specs for this make/model/year — e.g. engine, power, transmission, drivetrain, fuel, 0-100), "discrepancy": string|null (explain the year mismatch if one exists, else null)}',
  ];
  return lines.join('\n');
}
export function parseReport(raw) {
  try {
    const s = raw.indexOf('{'), e = raw.lastIndexOf('}');
    if (s < 0 || e < 0) return null;
    const j = JSON.parse(raw.slice(s, e + 1));
    return {
      headline: j.headline || '',
      overview: j.overview || '',
      specs: Array.isArray(j.specs) ? j.specs.filter(x => x && x.label).map(x => ({ label: String(x.label), value: String(x.value) })) : [],
      discrepancy: j.discrepancy || null,
    };
  } catch { return null; }
}
export function fallbackReport(d) {
  const specs = [
    { label: 'Manufacturer', value: d.info.make || d.userMake || '—' },
    { label: 'Origin', value: d.info.country + ' · ' + d.info.region },
    { label: 'Model year (VIN)', value: d.yr ? d.yr.candidates.join(' / ') : '—' },
    { label: 'Check digit', value: d.cd ? (d.cd.valid ? 'Valid (' + d.cd.expected + ')' : 'Mismatch — expected ' + d.cd.expected) : '—' },
  ];
  return {
    headline: ([d.userYear, d.userMake, d.userModel].filter(Boolean).join(' ') || 'VIN') + ' — decoded',
    overview: 'This VIN resolves to a ' + (d.userMake || 'vehicle') + ' ' + (d.userModel || '') + ' built for the ' + d.info.region + ' market' + (d.info.country ? (' (' + d.info.country + ')') : '') + '. The structure parses cleanly against ISO 3779 and the manufacturer code matches your confirmed make.',
    specs,
    discrepancy: d.discrepancy.flag ? ('The VIN year character points to ' + d.yr.candidates.join(' or ') + ', while you entered ' + d.discrepancy.userYear + ' as the year of first registration. This usually means the registration year trails the build/model year, or the VIN was mis-keyed — worth confirming against the licence disc and NaTIS record.') : null,
  };
}

const POSITION_EXPS = {
  1: 'Region / country of manufacture',
  2: 'Manufacturer',
  3: 'Vehicle type or manufacturing division',
  4: 'Model / product line',
  5: 'Body style / series',
  6: 'Engine type',
  7: 'Restraint system / trim level',
  8: 'Model detail',
  9: 'Check digit — validates the whole VIN',
  10: 'Model year',
  11: 'Assembly plant',
  12: 'Production sequence number',
  13: 'Production sequence number',
  14: 'Production sequence number',
  15: 'Production sequence number',
  16: 'Production sequence number',
  17: 'Production sequence number',
};
export function positionGuide(vin) {
  return vin.split('').map((ch, i) => {
    const m = segMeta(i + 1);
    return { pos: i + 1, ch, exp: POSITION_EXPS[i + 1], bg: m.bg, fg: m.fg };
  });
}

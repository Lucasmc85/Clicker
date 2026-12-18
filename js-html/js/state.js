// Empire des Pigeons — État du jeu, sauvegarde, migration, formules
const KEY = 'empire-pigeons-v1';
const fresh = () => ({evts:0, score:0, total:0, clicks:0, chats:0, lost:0, offmax:0, night:0, seen:0, ach:{}, mute:false, owned:{}, tiers:{}, perks:{}, feathers:0, fspent:0, rebirths:0, runStart:0, golds:0, played:0, vol:1, bg:true, fx:true, eco:false, xmasUser:0, xmasYr:0, buy:1, vamb:.5, skin:'base', tuto:0, music:false, vmus:.4, hist:[], fs:100, cb:false, nofl:false, bestiary:{}, chal:'', chalNext:'', chalDone:{}, stars:0, asc:0});
const OWNER = KEY + '-actif', TAB = Math.random().toString(36).slice(2);
let passive = false, corrupt = false;
const claim = () => { try { localStorage.setItem(OWNER, TAB); } catch (e) {} };
const ownerOk = () => { try { const o = localStorage.getItem(OWNER); return !o || o === TAB; } catch (e) { return true; } };
let S = fresh();
const SAVE_VER = 2;
const SAVE_KEYS = Object.keys(S).concat(['santa', 'xmas', 't', 'ver']);
const fromObj = d => { const n = fresh(); SAVE_KEYS.forEach(k => { if (Object.prototype.hasOwnProperty.call(d, k)) n[k] = d[k]; }); if (!Number.isFinite(n.ver)) delete n.ver; return n; };
claim();
try {
  const r = localStorage.getItem(KEY);
  if (!r) S.ver = SAVE_VER;
  else {
    let d = null;
    try { d = JSON.parse(r); } catch (e) {}
    if (d && typeof d === 'object' && !Array.isArray(d)) S = fromObj(d);
    else { corrupt = true; S.ver = SAVE_VER; try { localStorage.setItem(KEY + '-corrompue', r); } catch (e) {} }
  }
} catch (e) { S.ver = SAVE_VER; }
function migrate() {
  if ((S.ver || 1) >= SAVE_VER) return false;
  try { localStorage.setItem(KEY + '-ancienne', JSON.stringify(S)); } catch (e) {}
  S.score = 0; S.total = 0; S.owned = {}; S.tiers = {}; S.runStart = 0; S.t = 0; S.ver = SAVE_VER;
  return true;
}
const migrated = migrate();
function xmasSeason() { const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 6); }
function seasonKey() { const d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }
function xmasEff() { const z = xmasSeason(); if (S.xmasUser === 1) return true; if (S.xmasUser === -1 && z && S.xmasYr === seasonKey()) return false; return z; }
function clean() {
  ['score', 'total', 'clicks', 'chats', 'lost', 'offmax', 'feathers', 'fspent', 'rebirths', 'runStart', 'golds', 'evts', 'santa', 'played', 'stars', 'asc'].forEach(k => { S[k] = Number.isFinite(S[k]) && S[k] > 0 ? Math.min(S[k], 1e300) : 0; });
  ['clicks', 'chats', 'lost', 'feathers', 'fspent', 'rebirths', 'golds', 'evts', 'santa', 'stars', 'asc'].forEach(k => { S[k] = Math.floor(S[k]); });
  S.rebirths = Math.min(S.rebirths, 100);
  if (S.runStart > S.total) S.runStart = S.total;
  S.t = Number.isFinite(S.t) && S.t > 0 && S.t <= Date.now() ? S.t : 0;
  const cm = (o, hi) => { const r = {}; UPS.forEach(u => { const v = o && typeof o === 'object' ? o[u.id] : 0; if (Number.isFinite(v) && v >= 1) r[u.id] = Math.min(hi, Math.floor(v)); }); return r; };
  S.owned = cm(S.owned, 5000); S.tiers = cm(S.tiers, 4);
  ['perks', 'ach'].forEach(k => { const r = {}; if (S[k] && typeof S[k] === 'object') Object.keys(S[k]).forEach(i => { if (S[k][i] === true && i !== '__proto__' && /^[\w-]{1,24}$/.test(i)) r[i] = true; }); S[k] = r; });
  S.vol = Number.isFinite(S.vol) ? Math.min(1, Math.max(0, S.vol)) : 1;
  ['bg', 'fx'].forEach(k => { S[k] = S[k] !== false; });
  S.eco = S.eco === true; S.mute = S.mute === true;
  { const lim = Date.now() / 1000 + 120, r = []; if (Array.isArray(S.hist)) S.hist.forEach(q => { if (Array.isArray(q) && Number.isFinite(q[0]) && q[0] > 1e9 && q[0] <= lim && Number.isFinite(q[1]) && q[1] >= 0) r.push([Math.round(q[0]), Math.min(q[1], 1e300)]); }); r.sort((a, b) => a[0] - b[0]); S.hist = r.slice(-70); }
  S.tuto = S.tuto ? 1 : 0;
  S.music = S.music === true; S.vmus = Number.isFinite(S.vmus) ? Math.min(1, Math.max(0, S.vmus)) : .4;
  S.fs = [100, 115, 130].includes(S.fs) ? S.fs : 100; S.cb = S.cb === true; S.nofl = S.nofl === true;
  { const r = {}; SP.forEach(x => { if (S.bestiary && S.bestiary[x.id] === true) r[x.id] = true; }); S.bestiary = r; }
  S.chal = CHAL.some(x => x.id === S.chal) ? S.chal : ''; S.chalNext = CHAL.some(x => x.id === S.chalNext) ? S.chalNext : '';
  { const r = {}; CHAL.forEach(x => { if (S.chalDone && S.chalDone[x.id] === true) r[x.id] = true; }); S.chalDone = r; }
  S.skin = SKINS.some(k => k.id === S.skin) ? S.skin : 'base';
  S.vamb = Number.isFinite(S.vamb) ? Math.min(1, Math.max(0, S.vamb)) : .5;
  S.buy = [0, 1, 10, 100].includes(S.buy) ? S.buy : 1;
  S.night = S.night ? 1 : 0; S.seen = S.seen ? 1 : 0;
  S.xmasUser = S.xmasUser === 1 || S.xmasUser === -1 ? S.xmasUser : 0; S.xmasYr = Number.isFinite(S.xmasYr) ? S.xmasYr : 0;
}
clean();
S.xmas = xmasEff();

const COMPACT = Intl.NumberFormat(LOC, {notation: 'compact', maximumFractionDigits: 2});
const BIG = LANG === 'en' ? [[1e24, 'Sp'], [1e21, 'Sx'], [1e18, 'Qi'], [1e15, 'Qa']] : [[1e24, 'Qd'], [1e21, 'Trd'], [1e18, 'Tn'], [1e15, 'Brd']];
function fmt(n) {
  if (!Number.isFinite(n)) return n > 0 ? '∞' : '0';
  const a = Math.abs(n);
  if (a >= 1e27) { const e = Math.floor(Math.log10(a)); return (n / Math.pow(10, e)).toLocaleString(LOC, {maximumFractionDigits: 2}) + ' e' + e; }
  for (const [v, u] of BIG) if (a >= v) return (n / v).toLocaleString(LOC, {maximumSignificantDigits: 3}) + ' ' + u;
  const r = Math.round(n * 10) / 10; return Math.abs(r) < 1000 ? r.toLocaleString(LOC) : COMPACT.format(n);
}
const cost = u => Math.ceil(u.base * Math.pow(1.15, S.owned[u.id] || 0) * (Date.now() < saleEnd ? 0.8 : 1));
let frenzyEnd = 0, saleEnd = 0, clickEnd = 0, slowEnd = 0, slowMul = 1;
const ERA_P = [1, 1.25, 1.5, 2, 3, 4, 6], ERA_C = [1, 1, 2, 2, 4, 4, 8];
const era = () => Math.min(S.rebirths, 6);
const plume = () => 1 + 0.03 * S.feathers;
const achB = () => 1 + 0.005 * Object.keys(S.ach).length;
const starM = () => 1 + 0.5 * S.stars;
const mult = () => plume() * ERA_P[era()] * achB() * starM() * (S.perks.p_x2 ? 2 : 1);
const tp = id => Math.pow(2, S.tiers[id] || 0);
const clickPower = () => S.chal === 'clics' ? 0 : ((1 + 0.2 * (S.owned.gants || 0) * tp('gants')) * plume() * ERA_C[era()] * starM() + cps() * 0.01) * (S.perks.p_click ? 2 : 1) * (Date.now() < clickEnd ? 10 : 1);
const cpsBase = () => UPS.reduce((t, u) => t + (u.cps || 0) * (S.owned[u.id] || 0) * tp(u.id), 0) * mult();
const cps = () => cpsBase() * (Date.now() < frenzyEnd ? 5 : 1) * (Date.now() < slowEnd ? slowMul : 1);

const $ = id => document.getElementById(id);
const setT = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const LOWQ = '(max-width:700px), (pointer:coarse)';
let LOW = matchMedia(LOWQ).matches;
addEventListener('resize', () => { LOW = matchMedia(LOWQ).matches; });
const bgOn = () => !S.eco && S.bg, fxOn = () => !S.eco && S.fx;
let skyKick = () => {};
const shop = $('shop');

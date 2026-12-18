// Empire des Pigeons — Navigation, thèmes, Noël, effets, bannières, toasts
const VIEWS = ['clicker', 'paliers', 'renaissance', 'succes', 'bestiaire', 'stats', 'options', 'g-start', 'g-objets', 'g-events', 'g-multi', 'g-eres'];
let view = 'clicker';
function openMenu() { document.documentElement.classList.add('nos'); $('menu').classList.add('open'); $('scrim').hidden = false; $('burger').setAttribute('aria-expanded', 'true'); }
function closeMenu() { document.documentElement.classList.remove('nos'); $('menu').classList.remove('open'); $('scrim').hidden = true; $('burger').setAttribute('aria-expanded', 'false'); }
$('burger').addEventListener('click', () => $('menu').classList.contains('open') ? closeMenu() : openMenu());
$('scrim').addEventListener('click', closeMenu);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeMenu(); closeAway(); }
  if (e.key === 'Tab' && !$('lockwin').hidden) { e.preventDefault(); $('lk-ok').focus(); }
  else if (e.key === 'Tab' && !$('awaywin').hidden) { e.preventDefault(); $('aw-ok').focus(); }
});
function showView(v) {
  view = VIEWS.includes(v) ? v : 'clicker';
  VIEWS.forEach(x => { $('v-' + x).hidden = x !== view; $('tab-' + x).setAttribute('aria-current', x === view ? 'page' : 'false'); });
  closeMenu();
  if (view === 'succes') { S.seen = 1; checkAch(); renderAch(); save(); }
  render();
  scrollTo(0, 0);
}
const THEMES = [
  {c:['#5eead4','#60a5fa','#c084fc','#f472b6'], bg:['#0e1030','#171248','#1b1140']},
  {c:['#86efac','#5eead4','#38bdf8','#a78bfa'], bg:['#08201f','#0e3338','#10243a']},
  {c:['#fde047','#fb923c','#f472b6','#c084fc'], bg:['#1f0f1c','#3a1530','#2a1236']},
  {c:['#67e8f9','#38bdf8','#818cf8','#a78bfa'], bg:['#07182c','#0c2a4a','#0e2040']},
  {c:['#a5b4fc','#c4b5fd','#f0abfc','#fda4af'], bg:['#0f1038','#1d1a5e','#2a1a58']},
  {c:['#f0abfc','#e879f9','#818cf8','#22d3ee'], bg:['#1a0a2e','#2f0f4a','#101a3c']},
  {c:['#fde047','#86efac','#67e8f9','#f0abfc'], bg:['#14122a','#2a1d3a','#10262e']}
];
const XT = {c:['#4ade80','#fde047','#f87171','#e2e8f0'], bg:['#06200f','#0f3a1f','#2a0d12']};
const CBT = {c:['#56b4e9','#e69f00','#009e73','#cc79a7'], bg:['#0b1020','#111a33','#0f1a2b']};
let themeEra = -1, pal = THEMES[0].c;
function applyTheme() {
  const e = S.cb ? 'cb' : S.xmas ? 'x' : era();
  if (e === themeEra) return;
  themeEra = e;
  const t = S.cb ? CBT : S.xmas ? XT : THEMES[e], r = document.documentElement.style;
  t.c.forEach((c, i) => r.setProperty('--c' + (i + 1), c));
  r.setProperty('--iri', t.c.join(',')); r.setProperty('--accent', t.c[0]);
  t.bg.forEach((c, i) => r.setProperty('--bg' + (i + 1), c));
  pal = t.c;
}
(function () {
  const cv = document.createElement('canvas');
  const cx = cv.getContext('2d');
  if (!cx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cv.id = 'sky'; document.body.prepend(cv);
  let W, H, k = 1, P = [], last = 0, shoot = null, nextShoot = 5000;
  function init() {
    k = Math.min(devicePixelRatio || 1, LOW ? 1 : 1.5); W = cv.width = innerWidth * k; H = cv.height = innerHeight * k;
    const n = Math.max(24, Math.min(LOW ? 40 : 90, Math.round(innerWidth * innerHeight / 18000)));
    P = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + .5) * k, s: Math.random() * .25 + .05, t: Math.random() * 6.28, c: (Math.random() * 4) | 0, d: Math.random() * .3 - .15}));
  }
  let running = false;
  const want = () => !document.hidden && !document.body.classList.contains('xmas') && !document.body.classList.contains('nobg');
  function kick() { if (!running && want()) { running = true; requestAnimationFrame(frame); } }
  skyKick = kick;
  function frame(t) {
    if (!want()) { running = false; return; }
    requestAnimationFrame(frame);
    if (t - last < (LOW ? 50 : 33)) return;
    last = t; cx.clearRect(0, 0, W, H);
    P.forEach(p => {
      p.y -= p.s * k; p.x += p.d * k; p.t += .03;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      cx.globalAlpha = Math.max(.05, .25 + .35 * Math.sin(p.t)); cx.fillStyle = pal[p.c];
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
    });
    if (!shoot && era() >= 3 && t > nextShoot) { shoot = {x: Math.random() * W * .7 + W * .1, y: Math.random() * H * .35}; nextShoot = t + 6000 + Math.random() * 8000; }
    if (shoot) {
      const g = cx.createLinearGradient(shoot.x, shoot.y, shoot.x - 120 * k, shoot.y - 60 * k);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      cx.globalAlpha = 1; cx.strokeStyle = g; cx.lineWidth = 2 * k;
      cx.beginPath(); cx.moveTo(shoot.x, shoot.y); cx.lineTo(shoot.x - 120 * k, shoot.y - 60 * k); cx.stroke();
      shoot.x += 14 * k; shoot.y += 7 * k;
      if (shoot.x > W + 150 || shoot.y > H) shoot = null;
    }
  }
  init(); addEventListener('resize', init); kick();
})();
const snow = (function () {
  let cv, cx, W, H, k = 1, F = [], run = false, pending = false, last = 0, wind = 0, wt = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function init() {
    k = Math.min(devicePixelRatio || 1, LOW ? 1 : 1.5); W = cv.width = innerWidth * k; H = cv.height = innerHeight * k;
    const n = Math.max(30, Math.min(LOW ? 60 : 130, Math.round(innerWidth * innerHeight / 14000)));
    F = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 2.6 + 1) * k, v: (Math.random() * .7 + .4) * k, ph: Math.random() * 6.28, g: Math.random() < .22}));
  }
  function frame(t) {
    pending = false;
    if (!run) return;
    requestAnimationFrame(frame); pending = true;
    if (document.hidden || t - last < (LOW ? 50 : 33)) return;
    last = t; wt += .01; wind = Math.sin(wt) * .6 * k;
    cx.clearRect(0, 0, W, H);
    F.forEach(f => {
      f.y += f.v; f.ph += .02; f.x += Math.sin(f.ph) * .6 * k + wind * (f.r / (3 * k));
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      if (f.x > W + 10) f.x = -10;
      if (f.x < -10) f.x = W + 10;
      cx.globalAlpha = .4 + .25 * Math.sin(f.ph);
      if (f.g) { cx.font = (f.r * 4.2) + 'px sans-serif'; cx.fillStyle = '#cfe8ff'; cx.fillText('\u2744\uFE0E', f.x, f.y); }
      else { cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill(); }
    });
  }
  return {
    start() {
      if (reduce || run) return;
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'snow'; cx = cv.getContext('2d'); addEventListener('resize', () => { if (run) init(); }); }
      document.body.appendChild(cv); init(); run = true; if (!pending) { pending = true; requestAnimationFrame(frame); }
    },
    stop() { run = false; if (cv) cv.remove(); }
  };
})();
function setXmas() {
  document.body.classList.toggle('xmas', !!S.xmas);
  $('xmas').setAttribute('aria-pressed', S.xmas ? 'true' : 'false');
  applyTheme();
  applyOpts();
}
function applyOpts() {
  const c = document.body.classList;
  c.toggle('nobg', !bgOn()); c.toggle('nofx', !fxOn()); c.toggle('eco', !!S.eco); c.toggle('cb', !!S.cb); c.toggle('nofloat', !!S.nofl);
  document.documentElement.style.fontSize = S.fs === 100 ? '' : S.fs + '%';
  applyTheme();
  if (S.xmas && bgOn()) snow.start(); else snow.stop();
  skyKick();
}
$('xmas').addEventListener('click', () => {
  if (S.xmas) { if (xmasSeason()) { S.xmasUser = -1; S.xmasYr = seasonKey(); } else S.xmasUser = 0; }
  else S.xmasUser = xmasSeason() ? 0 : 1;
  S.xmas = xmasEff(); setXmas(); checkAch(); save();
  if (S.xmas) { toast(tr('🎄 Joyeux Noël !')); chime(); }
});
{
  const gl = document.querySelector('.garland');
  for (let i = 0; i < 70; i++) { const b = document.createElement('i'); b.style.setProperty('--i', i); gl.appendChild(b); }
  let gm = 0; gl.dataset.m = 0;
  setInterval(() => { if (S.xmas && bgOn() && !document.hidden) gl.dataset.m = gm = (gm + 1) % 4; }, 12000);
}
let fxN = 0;
function crumbs(x, y, n) {
  if (!fxOn() || fxN > 36) return;
  if (LOW) n = Math.ceil(n / 2);
  for (let i = 0; i < n; i++) {
    const d = document.createElement('span'), a = Math.random() * 6.283, v = 30 + Math.random() * 60, s = 5 + Math.random() * 6;
    d.className = 'dot';
    d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;background:var(--c' + (i % 4 + 1) + ');--dx:' + Math.cos(a) * v + 'px;--dy:' + (Math.sin(a) * v - 25) + 'px';
    document.body.appendChild(d); fxN++; setTimeout(() => { d.remove(); fxN--; }, 750);
  }
}
let combo = 0, comboT = 0;
function clickFx(e) {
  if (!fxOn()) return;
  const b = $('bread'), bw = b.parentElement, r = b.getBoundingClientRect();
  const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
  combo = Date.now() - comboT < 700 ? Math.min(combo + 1, 30) : 1; comboT = Date.now();
  b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit');
  bw.classList.add('hot'); clearTimeout(bw._t); bw._t = setTimeout(() => bw.classList.remove('hot'), 260);
  const ring = document.createElement('i'); ring.className = 'ring'; bw.appendChild(ring); setTimeout(() => ring.remove(), 650);
  crumbs(x, y, 5 + Math.min(combo, 8));
  if (combo % 10 === 0) burst(x, y, ['✨', '⭐'], 6);
}
function burst(x, y, chars, n) {
  if (!fxOn()) return;
  for (let i = 0; i < n; i++) {
    const e = document.createElement('span'), a = Math.random() * 6.283, d = 40 + Math.random() * 70;
    e.className = 'pt'; e.textContent = chars[i % chars.length];
    e.style.left = x + 'px'; e.style.top = y + 'px';
    e.style.setProperty('--dx', Math.cos(a) * d + 'px'); e.style.setProperty('--dy', Math.sin(a) * d - 20 + 'px');
    document.body.appendChild(e); setTimeout(() => e.remove(), 900);
  }
}
function fx(el, txt) {
  if (!fxOn()) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  const f = document.createElement('span');
  f.className = 'fl'; f.textContent = txt; f.style.left = x + 'px'; f.style.top = y + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 950);
  burst(x, y, ['✨', '🪙', '🥖'], 6);
  const rg = document.createElement('i'); rg.className = 'ring2'; rg.style.left = x + 'px'; rg.style.top = y + 'px';
  document.body.appendChild(rg); setTimeout(() => rg.remove(), 700);
  crumbs(x, y, 8);
}
const popQ = []; let popBusy = false;
function popAch(a) { popQ.push(a); if (!popBusy) { popBusy = true; setTimeout(nextPop, 50); } }
function nextPop() {
  if (!$('awaywin').hidden) { setTimeout(nextPop, 500); return; }
  const l = popQ.splice(0);
  if (!l.length) { popBusy = false; return; }
  const el = $('achpop'), n = l.length;
  if (n === 1) {
    const a = l[0];
    el.innerHTML = tr('<b>🏅 Succès débloqué !</b>') + a.n + '<small>' + a.d + '</small>' + (a.rw ? '<small>🎁 ' + a.rw + '</small>' : '');
  } else {
    const g = l.reduce((t, a) => t + (a.g || 0), 0), pl = l.reduce((t, a) => t + (a.pl || 0), 0);
    el.innerHTML = '<b>🏅 ' + n + tr(' succès débloqués !</b>') + l.slice(0, 4).map(a => a.n).join(' · ') + (n > 4 ? ' · +' + (n - 4) + tr(' autres') : '')
      + '<small>🎁 +' + fmt(g) + tr(' miettes · production +') + f2(n * 0.5) + tr(' %') + (pl ? ' · +' + pl + ' ' + (pl > 1 ? tr('plumes dorées') : tr('plume dorée')) : '') + '</small>';
  }
  el.classList.add('show');
  burst(innerWidth / 2, 90, ['🏅', '✨', '⭐'], 14);
  setTimeout(() => { el.classList.remove('show'); setTimeout(nextPop, 450); }, n > 1 ? 6000 : 4500);
}
let tt;
function toast(m) {
  const t = $('toast'); t.textContent = m; t.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3000);
}

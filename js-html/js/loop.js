// Empire des Pigeons — Sauvegarde, courbe, clic, boucle principale, reset
let storageOk = true;
function goPassive() { if (passive) return; passive = true; $('lockwin').hidden = false; $('lk-ok').focus(); }
function save() {
  if (passive) return;
  if (!ownerOk()) { goPassive(); return; }
  S.t = Date.now(); S.ver = SAVE_VER;
  try {
    const v = JSON.stringify(S);
    localStorage.setItem(KEY, v);
    if (localStorage.getItem(KEY) !== v) storageOk = false;
  } catch(e) { storageOk = false; }
}
addEventListener('pagehide', save);
addEventListener('beforeunload', save);
document.addEventListener('visibilitychange', musSync);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else { if (!ownerOk()) goPassive(); render(); skyKick(); } });

$('bread').addEventListener('click', e => {
  const p = clickPower();
  S.score += p; S.total += p; S.clicks++;
  if (new Date().getHours() < 5) S.night = 1;
  blip(520 + Math.random() * 80, .05, 'triangle', .05);
  clickFx(e);
  if (fxOn()) peck();
  const a = $('arena'), box = a.getBoundingClientRect();
  const el = document.createElement('span');
  el.className = 'pop'; el.textContent = '+' + fmt(p);
  el.style.left = (e.clientX ? e.clientX - box.left : box.width/2) + 'px';
  el.style.top = (e.clientY ? e.clientY - box.top - 20 : 60) + 'px';
  a.appendChild(el); setTimeout(() => el.remove(), 900);
  render();
  save();
});

let lastSamp = 0;
function sample() {
  const t = Math.round(Date.now() / 1000);
  S.hist.push([t, +cps().toPrecision(4)]);
  const lim = t - 3660; while (S.hist.length && S.hist[0][0] < lim) S.hist.shift();
  if (S.hist.length > 70) S.hist.splice(0, S.hist.length - 70);
}
function updHist() {
  const now = Date.now() / 1000, W = 300, H = 120, pts = S.hist.filter(q => q[0] >= now - 3600);
  const box = $('hist-chart');
  if (pts.length < 2) {
    setH('hist-chart', '<div class="none">' + tr('Pas encore assez de données : reviens dans quelques minutes.') + '</div>');
    setT($('hist-info'), ''); box.removeAttribute('aria-label'); return;
  }
  const vals = pts.map(q => q[1]), mx = Math.max(...vals), top = (mx > 0 ? mx : 1) * 1.1, avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const X = t => ((t - (now - 3600)) / 3600 * W).toFixed(1), Y = v => (H - 4 - v / top * (H - 12)).toFixed(1);
  let line = '', area = '', seg = [];
  const flush = () => {
    if (seg.length > 1) {
      line += '<polyline fill="none" style="stroke:var(--accent)" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke" points="' + seg.map(q => X(q[0]) + ',' + Y(q[1])).join(' ') + '"/>';
      area += '<polygon style="fill:url(#hg)" points="' + X(seg[0][0]) + ',' + (H - 2) + ' ' + seg.map(q => X(q[0]) + ',' + Y(q[1])).join(' ') + ' ' + X(seg[seg.length - 1][0]) + ',' + (H - 2) + '"/>';
    }
    seg = [];
  };
  pts.forEach((q, i) => { if (i && q[0] - pts[i - 1][0] > 150) flush(); seg.push(q); }); flush();
  const lp = pts[pts.length - 1];
  const svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--c1);stop-opacity:.55"/><stop offset="1" style="stop-color:var(--c3);stop-opacity:.05"/></linearGradient></defs>' + area + line + '</svg>';
  setH('hist-chart', svg + '<span class="yl y1">' + fmt(top) + '/s</span><span class="yl y0">0</span><span class="yl xl x0">−60 min</span><span class="yl xl x1">' + tr('maintenant') + '</span>');
  const info = tr('Maintenant : ') + fmt(lp[1]) + '/s' + tr(' · Max : ') + fmt(mx) + '/s' + tr(' · Moyenne : ') + fmt(avg) + '/s';
  setT($('hist-info'), info); box.setAttribute('aria-label', info);
}
let last = Date.now(), tick = 0;
setInterval(() => {
  const now = Date.now(), dt = Math.max(0, (now - last) / 1000); last = now;
  if (passive) return;
  if (!document.hidden && dt < 5) S.played += dt;
  const g = cps() * (dt > 120 ? Math.min(dt, S.perks.p_off ? 259200 : 86400) * (S.perks.p_off ? 0.75 : 0.5) : dt);
  if (g > 0) { S.score += g; S.total += g; if (!document.hidden) render(); }
  if (dt > 120 && g >= 1) showAway(g, Math.min(dt, S.perks.p_off ? 259200 : 86400), dt);
  if (now - lastSamp >= 60000) { lastSamp = now; sample(); }
  if (++tick % 20 === 0) save();
}, 250);

$('reset').addEventListener('click', () => {
  const b = $('reset'), l = b.querySelector('span');
  if (b.dataset.sure) {
    S = Object.assign(fresh(), {vol: S.vol, bg: S.bg, fx: S.fx, eco: S.eco, mute: S.mute, xmasUser: S.xmasUser, xmasYr: S.xmasYr, buy: S.buy, vamb: S.vamb, fs: S.fs, cb: S.cb, nofl: S.nofl, music: S.music, vmus: S.vmus, tuto: S.tuto}); S.xmas = xmasEff(); syncSnd(); setXmas(); renderAch(); save(); delete b.dataset.sure; b.classList.remove('sure'); l.textContent = ' Reset';
    location.hash = '#clicker'; showView('clicker');
  } else {
    b.dataset.sure = '1'; b.classList.add('sure'); l.textContent = tr(' Sûr ?');
    setTimeout(() => { delete b.dataset.sure; b.classList.remove('sure'); l.textContent = ' Reset'; }, 4000);
  }
});

// Progression hors ligne : les pigeons travaillent pendant ton absence (24 h maximum)

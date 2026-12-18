// Empire des Pigeons — Boutique : achat en lot, infos, render()
const unit = (u, k) => Math.ceil(u.base * Math.pow(1.15, (S.owned[u.id] || 0) + k) * (Date.now() < saleEnd ? 0.8 : 1));
function plan(u) {
  const room = chalBlock(u) ? 0 : Math.max(0, (S.chal === 'mini' ? 50 : 5000) - (S.owned[u.id] || 0));
  let n = 0, t = 0;
  if (S.buy === 0) { for (; n < room; n++) { const c = unit(u, n); if (t + c > S.score) break; t += c; } }
  else { n = Math.min(S.buy, room); for (let k = 0; k < n; k++) t += unit(u, k); if (t > S.score) return {n: 0, c: n ? t : Infinity, show: n || 1}; }
  if (n === 0) return {n: 0, c: room ? unit(u, 0) : Infinity, show: 1};
  return {n, c: t, show: n};
}
function infoTxt(u, n) {
  const m = tp(u.id);
  if (!u.cps) {
    const per = 0.2 * m * plume() * ERA_C[era()] * starM() * (S.perks.p_click ? 2 : 1) * (Date.now() < clickEnd ? 10 : 1);
    return '👆 +' + fmt(per) + tr(' par clic et par paire') + (n ? tr(' · total +') + fmt(per * n) : '');
  }
  const per = u.cps * m * mult(), tot = per * n, base = cpsBase();
  const pay = per > 0 ? ' · ⏱ ' + dur(unit(u, 0) / per) : '';
  if (!n) return '⚙️ +' + fmt(per) + tr('/s chacun') + pay;
  const pc = base > 0 ? tot / base * 100 : 0;
  return '⚙️ ' + fmt(tot) + '/s (' + (pc < 1 ? '<1' : Math.round(pc)) + tr(' %) · +') + fmt(per) + tr('/s chacun') + pay;
}
function setBuy(v) {
  S.buy = v;
  document.querySelectorAll('#bm button').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.b === S.buy)));
  render(); save();
}
$('bm').addEventListener('click', e => { const x = e.target.closest('button'); if (x) setBuy(+x.dataset.b); });
UPS.forEach(u => {
  const b = document.createElement('button');
  b.className = 'up'; b.id = 'up-' + u.id;
  b.innerHTML = '<span class="ic">'+u.ic+'</span><span><b>'+u.name+'<span class="n"></span></b><small>'+u.desc+'</small><small class="info"></small></span><span class="cost"></span>';
  b.addEventListener('click', () => {
    const q = plan(u);
    if (q.n > 0) { S.score -= q.c; S.owned[u.id] = (S.owned[u.id] || 0) + q.n; buyTone(); render(); save(); fx(b, '+' + q.n); }
  });
  shop.appendChild(b);
});

function render() {
  applyTheme();
  if (skinApplied !== S.skin) applySkin();
  setT($('score'), S.score < 1e6 ? Math.floor(S.score).toLocaleString(LOC) : fmt(S.score));
  const r = cps();
  setT($('rate'), fmt(r) + (r >= 2 ? tr(' miettes par seconde') : tr(' miette par seconde')) + ' · ' + fmt(clickPower()) + tr(' par clic'));
  UPS.forEach(u => {
    const b = $('up-' + u.id), q = plan(u), n = S.owned[u.id] || 0;
    const hd = (u.r || 0) > S.rebirths, ds = q.n === 0;
    if (b.hidden !== hd) b.hidden = hd;
    if (b.disabled !== ds) b.disabled = ds;
    if (!hd) setT(b.querySelector('.info'), infoTxt(u, n));
    setT(b.querySelector('.cost'), Number.isFinite(q.c) ? (q.show > 1 ? '×' + q.show + ' · ' : '') + fmt(q.c) : chalBlock(u) ? '🚫' : 'Max');
    setT(b.querySelector('.n'), n ? '×' + n : '');
  });
  let m = MSGS[0][1];
  MSGS.forEach(x => { if (S.total >= x[0]) m = x[1]; });
  setT($('msg'), m);
  updFlock();
  updExtra();
  updMini();
  checkAch();
  checkBestiary();
}


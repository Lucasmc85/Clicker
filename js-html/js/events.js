// Empire des Pigeons — Bonus, événements aléatoires
const NEED = [10, 25, 50, 100], TCOST = [200, 2000, 20000, 200000];
const TDESC = [tr("Un petit coup de pouce."), tr("Les pigeons s'organisent."), tr("Management agressif."), tr("Plus personne ne comprend comment ça marche.")];
const tierCost = (u, t) => u.base * TCOST[t];
const PERKS = [
  {id:'p_click', r:0, ic:'🥖', n:tr("Baguette XXL"), d:tr("Tes clics rapportent deux fois plus."), c:3},
  {id:'p_start', r:0, ic:'🎺', n:tr("Départ en fanfare"), d:tr("Chaque renaissance commence avec 5 000 miettes."), c:2},
  {id:'p_cat', r:0, ic:'🐈', n:tr("Chat apprivoisé"), d:tr("Les chats ne volent plus tes miettes."), c:5},
  {id:'p_gold', r:0, ic:'🕊️', n:tr("Appeau à pigeons dorés"), d:tr("Les pigeons dorés viennent deux fois plus souvent."), c:6},
  {id:'p_off', r:0, ic:'🛌', n:tr("Heures sup'"), d:tr("Hors ligne : 72 h au lieu de 24 h, à 75 % au lieu de 50 %."), c:4},
  {id:'p_evt', r:1, ic:'🧲', n:tr("Aimant à événements"), d:tr("Les événements arrivent 30 % plus souvent."), c:5},
  {id:'p_keep', r:2, ic:'🥫', n:tr("Garde-manger"), d:tr("Tu gardes 10 % de tes miettes en renaissant."), c:8},
  {id:'p_tier', r:3, ic:'🧬', n:tr("Paliers héréditaires"), d:tr("Tes paliers d'amélioration survivent aux renaissances."), c:14},
  {id:'p_auto', r:4, ic:'🤖', n:tr("Pigeon concierge"), d:tr("Les événements sont attrapés automatiquement."), c:25},
  {id:'p_x2', r:5, ic:'🔱', n:tr("Ères parallèles"), d:tr("Production ×2 supplémentaire."), c:60}
];
const avail = () => S.feathers - S.fspent;
const REQ = n => 1e7 * Math.pow(64, n);
const rebirthGain = () => Math.floor(Math.sqrt(Math.max(0, S.total - S.runStart) / REQ(S.rebirths)));
const RBN = [tr("Le Réveil"), tr("L'Expansion"), tr("La Conquête"), tr("Ciel et Terre"), tr("Au-delà des étoiles"), tr("Le Multivers")];
const NEW_EVT = [
  {id:'tour', r:1, w:2, ic:'🧳', n:tr("Touriste généreux"), d:tr("+1 minute de production."), f:() => { const g = Math.max(200, cps() * 60); S.score += g; S.total += g; toast(tr('Le touriste laisse ') + fmt(g) + tr(' miettes !')); }},
  {id:'livr', r:2, w:2, ic:'🚚', n:tr("Livraison de pain"), d:tr("Clics ×10 pendant 60 s."), f:() => { clickEnd = Date.now() + 60000; toast(tr('Livraison ! Clics ×10 pendant 60 secondes')); }},
  {id:'sold', r:3, w:2, ic:'🏷️', n:tr("Soldes de printemps"), d:tr("Prix −20 % pendant 60 s."), f:() => { saleEnd = Date.now() + 60000; toast(tr('Soldes ! Tout est à −20 % pendant 60 secondes')); }},
  {id:'come', r:4, w:2, ic:'☄️', n:tr("Comète de miettes"), d:tr("+5 minutes de production."), f:() => { const g = Math.max(2000, cps() * 300); S.score += g; S.total += g; toast(tr('Une comète tombe : +') + fmt(g) + tr(' miettes !')); }},
  {id:'noel', r:0, x:1, w:2, ic:'🎅', n:tr("Père Noël"), d:tr("+2 minutes de production et un cadeau."), f:() => { const g = Math.max(300, cps() * 120); S.score += g; S.total += g; S.santa = (S.santa || 0) + 1; toast(tr('🎅 Le Père Noël te laisse ') + fmt(g) + tr(' miettes !')); burst(innerWidth / 2, innerHeight / 2, ['🎁', '⭐', '❄️'], 14); }},
  {id:'voy', r:0, nc:1, ic:'✉️', n:tr("Pigeon voyageur"), d:tr("Un colis : +45 s de production, parfois +2 minutes."), f:() => { const big = Math.random() < .3, g = big ? Math.max(400, cps() * 120) : Math.max(150, cps() * 45); S.score += g; S.total += g; toast(tr('✉️ Le pigeon voyageur livre ') + fmt(g) + tr(' miettes') + (big ? tr(' : gros colis !') : tr(' !'))); discover('voy'); }},
  {id:'rain', r:0, nc:1, ic:'🍞', n:tr("Pluie de miettes"), d:tr("Attrape 5 miettes en 5 secondes : +15 s de production chacune, +45 s si tu les as toutes."), f:() => crumbRain()},
  {id:'metro', r:1, ic:'🚇', n:tr("Grève du métro"), d:tr("Clique vite pour la désamorcer (+20 s de production), sinon −25 % de production pendant 30 s."), f:() => { const g = Math.max(100, cps() * 20); S.score += g; S.total += g; toast(tr('Grève désamorcée ! +') + fmt(g) + tr(' miettes')); discover('metro'); }, m:() => { slowEnd = Date.now() + 30000; slowMul = .75; toast(tr('🚇 Grève du métro : production −25 % pendant 30 secondes')); }},
  {id:'pluie', r:2, ic:'🌧️', n:tr("Averse sur Paris"), d:tr("Clique vite pour l'éclaircie (+20 s de production), sinon −30 % de production pendant 20 s."), f:() => { const g = Math.max(100, cps() * 20); S.score += g; S.total += g; toast(tr('Éclaircie ! +') + fmt(g) + tr(' miettes')); discover('pluie'); }, m:() => { slowEnd = Date.now() + 20000; slowMul = .7; toast(tr('🌧️ Averse : production −30 % pendant 20 secondes')); }}
];
function crumbRain() {
  const a = $('arena'), els = [];
  let got = 0, timer = 0;
  const fin = () => {
    els.forEach(b => b.remove());
    if (got === 5) { const g = Math.max(100, cps() * 45); S.score += g; S.total += g; toast(tr('Toutes attrapées ! +') + fmt(g) + tr(' miettes de bonus')); chime(); discover('glouton'); }
    else toast(got ? got + ' ' + (got > 1 ? tr('miettes sur 5 attrapées') : tr('miette sur 5 attrapée')) : tr('Les miettes sont tombées…'));
    render(); save();
  };
  for (let i = 0; i < 5; i++) {
    const b = document.createElement('button');
    b.className = 'cr'; b.textContent = '🍞'; b.setAttribute('aria-label', tr('Attraper une miette'));
    b.style.left = (8 + Math.random() * 78) + '%'; b.style.top = (8 + Math.random() * 52) + '%';
    b.addEventListener('click', () => {
      if (!b.isConnected) return;
      const r = b.getBoundingClientRect(); b.remove(); got++;
      const g = Math.max(20, cps() * 15); S.score += g; S.total += g;
      blip(560 + got * 90, .08, 'triangle', .05); burst(r.left + 20, r.top + 20, ['✨', '🍞'], 4);
      if (got === 5) { clearTimeout(timer); fin(); } else render();
    });
    els.push(b); a.appendChild(b);
  }
  timer = setTimeout(fin, 5000);
  if (S.perks.p_auto) els.forEach((b, i) => setTimeout(() => b.click(), 500 + i * 350));
}
function pickEvt() {
  const ok = NEW_EVT.filter(e => e.x ? S.xmas : e.r <= S.rebirths);
  let t = ok.reduce((n, e) => n + (e.w || 1), 0) * Math.random();
  for (const e of ok) { t -= e.w || 1; if (t < 0) return e; }
  return ok[ok.length - 1];
}
function evt(id) {
  const e = id ? NEW_EVT.find(x => x.id === id) : pickEvt(), c = document.createElement('button');
  c.className = 'cat gold'; c.textContent = e.ic; c.setAttribute('aria-label', e.n); c.style.top = (10 + Math.random() * 50) + '%';
  let done = false;
  const end = hit => { if (done) return; done = true; const rc = c.getBoundingClientRect(); c.remove(); if (!hit) { if (e.m && view === 'clicker' && !document.hidden) { e.m(); render(); } return; } burst(rc.left + 24, rc.top + 24, ['✨', '🪙', '🕊️'], 10); if (!e.nc) S.evts = (S.evts || 0) + 1; e.f(); chime(); render(); save(); };
  c.addEventListener('click', () => end(true));
  setTimeout(() => end(false), 8000);
  if (S.perks.p_auto) setTimeout(() => end(true), 1200);
  run(c);
  toast(e.ic + ' ' + e.n + tr(' ! ') + e.d);
}
function planEvt() {
  setTimeout(() => { if (!document.hidden && view === 'clicker') evt(); planEvt(); }, (S.perks.p_evt ? .7 : 1) * (120000 + Math.random() * 120000));
}

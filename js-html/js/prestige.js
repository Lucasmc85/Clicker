// Empire des Pigeons — Renaissance, défis, ascension, pigeon doré
let roadHtml = '';
function renderRoadmap() {
  const h = RBN.map((nm, i) => {
    const k = i + 1, ic = S.rebirths >= k ? '✅' : S.rebirths === i ? '🎯' : '🔒', st = S.rebirths >= k ? 'done' : S.rebirths === i ? 'next' : '';
    const items = UPS.filter(u => u.r === k).map(u => u.ic + ' ' + u.name).join(', ');
    const evs = NEW_EVT.filter(e => e.r === k).map(e => e.ic + ' ' + e.n + ' (' + e.d.toLowerCase() + ')').join(', ');
    const pk = PERKS.filter(p => p.r === k).map(p => p.ic + ' ' + p.n).join(', ');
    return '<div class="era ' + st + '"><h3>' + ic + tr(' Renaissance ') + k + ' · ' + nm + tr('</h3><p class="req">Objectif : ') + fmt(REQ(i)) + tr(' miettes dans une même partie</p><ul><li>Production ×') + f2(ERA_P[k]) + (ERA_C[k] > ERA_C[k - 1] ? tr(' · valeur des clics ×') + ERA_C[k] : '') + tr(' (en plus des plumes)</li>')
      + (items ? tr('<li>Nouveaux objets : ') + items + '</li>' : '') + (evs ? tr('<li>Nouveaux événements : ') + evs + '</li>' : '') + (pk ? tr('<li>Nouveau bonus permanent : ') + pk + '</li>' : '') + '</ul></div>';
  }).join('') + tr('<p class="sub2">Au-delà de la renaissance 6, les ères ne changent plus mais chaque renaissance te rapporte toujours des plumes (+3 % chacune), avec un objectif toujours 64 fois plus grand.</p>');
  if (roadHtml !== h) { roadHtml = h; $('roadmap').innerHTML = h; }
}
const dur = t => { t = Number.isFinite(t) && t > 0 ? Math.floor(t) : 0; if (t > 2592000) return tr('plus de 30 jours'); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60); return h ? h + ' h ' + String(m).padStart(2, '0') + ' min' : m ? m + ' min ' + String(t % 60).padStart(2, '0') + ' s' : t + ' s'; };
const STATS = [
  [tr('🌱 Cette partie'), [
    [tr('Miettes en stock'), () => fmt(S.score)],
    [tr('Miettes gagnées dans cette partie'), () => fmt(S.total - S.runStart)],
    [tr('Objets possédés'), () => fmt(nb())],
    [tr('Paliers achetés'), () => fmt(tiersN())]]],
  [tr('⚙️ Production'), [
    [tr('Miettes par seconde'), () => fmt(cps())],
    [tr('Miettes par clic'), () => fmt(clickPower())],
    [tr('Multiplicateur de production'), () => '×' + f2(mult())]]],
  [tr('🥖 Depuis le début'), [
    [tr('Miettes gagnées en tout'), () => fmt(S.total)],
    [tr('Clics'), () => fmt(S.clicks)],
    [tr('Temps de jeu'), () => dur(S.played)],
    [tr('Plus longue absence'), () => dur(S.offmax)],
    [tr('Succès débloqués'), () => Object.keys(S.ach).length + ' / ' + ACH.length],
    [tr('Espèces de pigeons découvertes'), () => bestN() + ' / ' + SP.length]]],
  [tr('🪶 Renaissance'), [
    [tr('Renaissances'), () => fmt(S.rebirths)],
    [tr('Plumes dorées gagnées'), () => fmt(S.feathers)],
    [tr('Plumes dépensées'), () => fmt(S.fspent)],
    [tr('Défis réussis'), () => Object.keys(S.chalDone).length + ' / ' + CHAL.length],
    [tr('Étoiles'), () => fmt(S.stars)],
    [tr('Ascensions'), () => fmt(S.asc)]]],
  [tr('✨ Événements'), [
    [tr('Chats repoussés'), () => fmt(S.chats)],
    [tr('Chats qui ont mangé tes miettes'), () => fmt(S.lost)],
    [tr('Pigeons dorés attrapés'), () => fmt(S.golds)],
    [tr('Événements de renaissance attrapés'), () => fmt(S.evts)],
    [tr('Pères Noël attrapés'), () => fmt(S.santa)]]]
];
const statCells = [];
function buildStats() {
  STATS.forEach(([t, rows]) => {
    const c = document.createElement('div'), h = document.createElement('h2'), w = document.createElement('div'), tb = document.createElement('table');
    c.className = 'card'; w.className = 'tw'; tb.className = 'tbl'; h.textContent = t;
    rows.forEach(([l, f]) => { const tr = tb.insertRow(), a = tr.insertCell(), v = tr.insertCell(); a.textContent = l; v.className = 'v'; statCells.push([v, f]); });
    w.appendChild(tb); c.append(h, w); $('stats-list').appendChild(c);
  });
}
function updStats() { statCells.forEach(([v, f]) => { const x = f(); if (v.textContent !== x) v.textContent = x; }); }
function buildTiers() {
  UPS.forEach(u => {
    const b = document.createElement('button');
    b.className = 'up tier'; b.id = 'tier-' + u.id;
    b.innerHTML = '<span class="ic">' + u.ic + '</span><span><b></b><small></small></span><span class="cost"></span>';
    b.addEventListener('click', () => {
      const t = S.tiers[u.id] || 0, c = tierCost(u, t);
      if (S.chal !== 'paliers' && t < 4 && (S.owned[u.id] || 0) >= NEED[t] && S.score >= c) { S.score -= c; S.tiers[u.id] = t + 1; blip(420, .12, 'square', .04); render(); save(); fx(b, tr('Palier ×2 !')); }
    });
    $('tiers').appendChild(b);
  });
}
function updTiers() {
  UPS.forEach(u => {
    const b = $('tier-' + u.id), t = S.tiers[u.id] || 0, n = S.owned[u.id] || 0;
    b.hidden = (u.r || 0) > S.rebirths;
    const [nm, ds, co] = b.querySelectorAll('b, small, .cost');
    if (t >= 4) { nm.textContent = u.name + tr(' · palier max'); ds.textContent = tr('Production ×16. Rien de plus à optimiser.'); co.textContent = '✓'; b.disabled = true; return; }
    nm.textContent = u.name + tr(' · palier ') + (t + 1) + ' (×2)';
    ds.textContent = TDESC[t] + tr(' Nécessite ') + NEED[t] + tr(' (tu en as ') + n + ').';
    co.textContent = fmt(tierCost(u, t));
    b.disabled = n < NEED[t] || S.score < tierCost(u, t) || S.chal === 'paliers';
  });
}
function nbTiersAvail() {
  let n = 0;
  UPS.forEach(u => { const t = S.tiers[u.id] || 0; if (S.chal !== 'paliers' && t < 4 && (S.owned[u.id] || 0) >= NEED[t] && S.score >= tierCost(u, t)) n++; });
  return n;
}
function buildChals() {
  CHAL.forEach(c => {
    const b = document.createElement('button');
    b.className = 'up'; b.id = 'chal-' + c.id;
    b.innerHTML = '<span class="ic"></span><span><b></b><small></small></span><span class="cost"></span>';
    b.querySelector('.ic').textContent = c.ic; b.querySelector('b').textContent = c.n; b.querySelector('small').textContent = c.d;
    b.addEventListener('click', () => {
      if (S.chal === c.id) {
        if (!b.dataset.sure) { b.dataset.sure = '1'; updRena(); setTimeout(() => { delete b.dataset.sure; updRena(); }, 4000); return; }
        delete b.dataset.sure; S.chal = '';
      } else S.chalNext = S.chalNext === c.id ? '' : c.id;
      blip(480, .1, 'triangle', .05); render(); save();
    });
    $('chals').appendChild(b);
  });
}
function buildPerks() {
  PERKS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'up'; b.id = 'perk-' + p.id;
    b.innerHTML = '<span class="ic">' + p.ic + '</span><span><b>' + p.n + '</b><small>' + p.d + '</small></span><span class="cost"></span>';
    b.addEventListener('click', () => {
      if (!S.perks[p.id] && avail() >= p.c) { S.perks[p.id] = true; S.fspent += p.c; blip(500, .15, 'triangle', .05); render(); save(); fx(b, tr('Bonus acheté !')); }
    });
    $('perks').appendChild(b);
  });
}
function updRena() {
  const run = S.total - S.runStart, g = rebirthGain(), need = REQ(S.rebirths), k = S.rebirths;
  $('rn-feathers').textContent = avail() + ' 🪶';
  $('rn-info').textContent = k + tr(' renaissance(s) · ') + S.feathers + tr(' plume(s) gagnée(s) (×') + f2(plume()) + tr(') · production totale ×') + f2(mult()) + tr(' · 1 clic = ') + fmt(clickPower()) + tr(' miettes');
  $('rn-gain').textContent = g > 0
    ? tr('Renaître maintenant : +') + g + tr(' plume(s) dorée(s) et passage à la renaissance ') + (k + 1) + tr('. Tu repars de zéro.')
    : tr('Prochaine renaissance : ') + fmt(run) + ' / ' + fmt(need) + tr(' miettes gagnées dans cette partie.');
  if (S.chal) $('rn-gain').textContent += tr(' · Défi « ') + chalName(S.chal) + tr(' » ') + (S.chalDone[S.chal] ? tr('déjà réussi') : tr('réussi à la renaissance : +2 plumes en bonus')) + '.';
  $('rebirth').disabled = g < 1;
  updAsc();
  renderRoadmap();
  CHAL.forEach(c => {
    const b = $('chal-' + c.id), on = S.chal === c.id;
    setT(b.querySelector('.cost'), on ? (b.dataset.sure ? tr('Abandonner ?') : tr('🎯 En cours')) : S.chalNext === c.id ? tr('⏳ Prévu') : S.chalDone[c.id] ? tr('✅ Réussi') : '+2 🪶');
  });
  PERKS.forEach(p => {
    const b = $('perk-' + p.id), own = S.perks[p.id], lock = p.r > S.rebirths;
    b.querySelector('.cost').textContent = own ? '✓' : lock ? '🔒 R' + p.r : p.c + ' 🪶';
    b.disabled = own || lock || avail() < p.c;
  });
}
const ascGain = () => S.rebirths >= 6 ? Math.floor(Math.sqrt(S.feathers)) : 0;
function updAsc() {
  const g = ascGain();
  setT($('asc-big'), S.stars + ' ⭐');
  setT($('asc-info'), tr('Chaque étoile : +50 % de production et de clics, pour toujours. Bonus actuel : ×') + f2(starM()) + (S.asc ? ' · ' + S.asc + tr(' ascension') + (S.asc > 1 ? 's' : '') : '') + '.');
  setT($('asc-gain'), S.rebirths < 6 ? tr('🔒 Disponible dès la renaissance 6 (le Multivers). Tu perdras renaissances, plumes, bonus permanents, miettes, objets et paliers ; tu garderas succès, bestiaire, skins, défis réussis et étoiles.')
    : g < 3 ? tr('Il te faut au moins 9 plumes dorées pour t\'élever (tu en as ') + S.feathers + tr('). Plus tu attends, plus tu gagnes d\'étoiles.')
    : tr('S\'élever maintenant : +') + g + tr(' ⭐ (total ') + (S.stars + g) + tr(' ⭐, production et clics ×') + f2(1 + 0.5 * (S.stars + g)) + tr('). Tu repars de la renaissance 0, sans plumes ni bonus permanents. Tu gardes succès, bestiaire, skins, défis réussis et étoiles.'));
  $('ascend').disabled = g < 3;
}
let ascSure = false;
$('ascend').addEventListener('click', () => {
  const g = ascGain();
  if (g < 3) return;
  if (!ascSure) {
    ascSure = true; $('ascend').textContent = tr('Confirmer : tout recommencer pour +') + g + tr(' ⭐ ?');
    setTimeout(() => { ascSure = false; $('ascend').textContent = tr('S\'élever'); }, 6000);
    return;
  }
  ascSure = false; $('ascend').textContent = tr('S\'élever');
  S.stars += g; S.asc++; S.feathers = 0; S.fspent = 0; S.perks = {}; S.rebirths = 0; S.score = 0; S.owned = {}; S.tiers = {}; S.runStart = S.total; S.chal = ''; S.chalNext = '';
  toast(tr('⭐ Ascension ! +') + g + tr(' étoile') + (g > 1 ? 's' : '') + tr(' · production ×') + f2(starM())); rebirthSnd(); burst(innerWidth / 2, innerHeight / 2, ['⭐', '✨', '🕊️'], 30);
  save(); location.hash = '#clicker'; showView('clicker');
});
let rbSure = false;
$('rebirth').addEventListener('click', () => {
  const g = rebirthGain();
  if (g < 1) return;
  if (!rbSure) {
    rbSure = true; $('rebirth').textContent = tr('Confirmer : tout recommencer pour +') + (g + (S.chal && !S.chalDone[S.chal] ? 2 : 0)) + tr(' 🪶 ?');
    setTimeout(() => { rbSure = false; $('rebirth').textContent = tr('Renaître'); }, 5000);
    return;
  }
  rbSure = false; $('rebirth').textContent = tr('Renaître');
  let bonus = 0, win = '';
  if (S.chal) { if (!S.chalDone[S.chal]) { S.chalDone[S.chal] = true; bonus = 2; } win = tr(' · défi « ') + chalName(S.chal) + tr(' » réussi') + (bonus ? tr(' : +2 plumes !') : tr(' !')); }
  S.chal = S.chalNext; S.chalNext = '';
  S.feathers += g + bonus; S.rebirths++; S.score = Math.max(S.perks.p_start ? 5000 : 0, S.perks.p_keep ? S.score * 0.1 : 0); S.owned = {}; if (!S.perks.p_tier) S.tiers = {}; S.runStart = S.total;
  toast(tr('Renaissance ') + S.rebirths + ' · ' + (RBN[S.rebirths - 1] || tr('Au-delà')) + tr(' ! +') + g + tr(' plume(s) dorée(s)') + win + (S.chal ? tr(' · défi en cours : ') + chalName(S.chal) : '')); rebirthSnd(); burst(innerWidth / 2, innerHeight / 2, ['🪶', '✨', '🕊️'], 26);
  save(); location.hash = '#clicker'; showView('clicker');
});
function gold() {
  const c = document.createElement('button');
  c.className = 'cat gold'; c.textContent = '🕊️'; c.setAttribute('aria-label', tr('Attraper le pigeon doré'));
  c.style.top = (10 + Math.random() * 50) + '%';
  let done = false;
  const end = ok => {
    if (done) return; done = true; const rc = c.getBoundingClientRect(); c.remove();
    if (!ok) return;
    burst(rc.left + 24, rc.top + 24, ['✨', '🪙', '🕊️'], 10);
    S.golds = (S.golds || 0) + 1;
    if (Math.random() < .65) { frenzyEnd = Date.now() + 20000; toast(tr('Frénésie ! Production ×5 pendant 20 secondes')); }
    else { const g = Math.max(100, cps() * 90); S.score += g; S.total += g; toast(tr('Pigeon doré ! +') + fmt(g) + tr(' miettes')); }
    chime(); render(); save();
  };
  c.addEventListener('click', () => end(true));
  setTimeout(() => end(false), 8000);
  if (S.perks.p_auto) setTimeout(() => c.click(), 1200);
  run(c);
}
function planGold() {
  setTimeout(() => { if (!document.hidden && view === 'clicker') gold(); planGold(); }, (S.perks.p_gold ? .5 : 1) * (120000 + Math.random() * 180000));
}

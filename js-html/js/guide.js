// Empire des Pigeons — Guide, mise à jour des pages
const f2 = x => x.toLocaleString(LOC, {maximumFractionDigits: 2});
const setH = (id, h) => { const el = $(id); if (el._h !== h) { el._h = h; el.innerHTML = h; } };
function renderGuide() {
  const row = a => '<tr' + (a.me ? ' class="me"' : '') + '>' + a.c.map(x => '<td>' + x + '</td>').join('') + '</tr>';
  const table = (heads, rows) => '<div class="tw"><table class="tbl"><tr>' + heads.map(h => '<th>' + h + '</th>').join('') + '</tr>' + rows.map(row).join('') + '</table></div>';
  if (view === 'g-events') {
    const ev = [
      ['🐈', tr('Chat'), tr('Dès le début'), tr("Toutes les 1 min 30 à 3 min, pendant 6 s. Clique : +30 s de production. Sinon il mange 3 % de tes miettes.")],
      ['🕊️', tr('Pigeon doré'), tr('Dès le début'), tr("Toutes les 2 à 5 min, pendant 8 s. Clique : frénésie (production ×5 pendant 20 s) ou des miettes (90 s de production).")]
    ].map(a => ({c: [a[0] + ' ' + a[1], '✅ ' + a[2], a[3]]}));
    NEW_EVT.forEach(e => ev.push({c: [e.ic + ' ' + e.n, e.x ? tr('🎄 Mode Noël') + (S.xmas ? tr(' (actif)') : '') : S.rebirths >= e.r ? tr('✅ Débloqué') : tr('🔒 Renaissance ') + e.r, e.d]}));
    setH('g-events-list', table([tr('Événement'), tr('Disponible'), tr('Effet')], ev)
      + tr('<p>Les autres événements arrivent toutes les 2 à 4 min (un au hasard parmi ceux que tu as débloqués, les plus anciens étant deux fois plus fréquents) et durent 8 s. Les malus (🚇 🌧️) se désamorcent en un clic ; ignorés, ils ralentissent un peu ta production.</p>'));
  }
  if (view === 'g-multi') {
    const on = t => Date.now() < t ? tr('actif ✅') : tr('inactif');
    setH('g-multi-table', table([tr('Source'), tr('Effet'), tr('Maintenant')], [
      {c: [tr('🪶 Plumes dorées'), tr('+3 % de production et de clics par plume'), '×' + f2(plume())]},
      {c: [tr('🌍 Ère'), tr('Production ×1,25 à ×6 · clics ×2 à ×8'), tr('prod ×') + f2(ERA_P[era()]) + tr(' · clics ×') + fmt(ERA_C[era()])]},
      {c: [tr('⬆️ Paliers'), tr('×2 par palier sur un objet (max ×16)'), tiersN() + tr(' palier(s)')]},
      {c: [tr('🏅 Succès'), tr('+0,5 % de production par succès débloqué'), '×' + f2(achB()) + ' (' + Object.keys(S.ach).length + tr(' succès)')]},
      {c: [tr('⭐ Étoiles'), tr('+50 % de production et de clics par étoile (Ascension)'), S.stars ? '×' + f2(starM()) + ' (' + S.stars + tr(' étoile') + (S.stars > 1 ? 's' : '') + ')' : '—']},
      {c: [tr('🔱 Ères parallèles'), tr('Production ×2 (bonus permanent)'), S.perks.p_x2 ? '×2 ✅' : '—']},
      {c: [tr('🥖 Baguette XXL'), tr('Clics ×2 (bonus permanent)'), S.perks.p_click ? '×2 ✅' : '—']},
      {c: [tr('✨ Frénésie'), tr('Production ×5 pendant 20 s'), on(frenzyEnd)]},
      {c: [tr('🚚 Livraison de pain'), tr('Clics ×10 pendant 60 s'), on(clickEnd)]},
      {c: [tr('🏷️ Soldes'), tr('Prix −20 % pendant 60 s'), on(saleEnd)]},
      {c: [tr('🚇 Grève · 🌧️ Averse'), tr("Production −25 % (30 s) ou −30 % (20 s) si tu ignores l'événement"), on(slowEnd)]},
      {me: 1, c: [tr('Total'), tr('Plumes × ère × succès × étoiles × bonus'), tr('production ×') + f2(mult()) + tr(' · 1 clic = ') + fmt(clickPower())]}
    ]));
  }
  if (view === 'g-eres') {
    setH('g-eres-table', table([tr('Renaissance'), tr('Objectif'), tr('Production'), tr('Clics'), tr('Débloque')], RBN.map((nm, i) => {
      const k = i + 1, n = UPS.filter(u => u.r === k).length, ev = NEW_EVT.filter(e => e.r === k).map(e => e.ic).join(' '), pk = PERKS.filter(p => p.r === k).map(p => p.ic).join(' ');
      return {me: S.rebirths === i, c: [(S.rebirths >= k ? '✅ ' : S.rebirths === i ? '🎯 ' : '') + k + ' · ' + nm, fmt(REQ(i)), '×' + f2(ERA_P[k]), '×' + fmt(ERA_C[k]),
        [n ? n + tr(' objet(s)') : '', ev ? tr('événement ') + ev : '', pk ? tr('bonus ') + pk : ''].filter(Boolean).join(' · ') || '—']};
    })));
  }
}
function updExtra() {
  const fr = Date.now() < frenzyEnd;
  const now = Date.now(), left = t => Math.ceil((t - now) / 1000) + ' s';
  setT($('frenzy'), [S.chal ? tr('🎯 Défi : ') + chalName(S.chal) : '', S.stars ? tr('⭐ Étoiles ×') + f2(starM()) : '', S.feathers || S.rebirths ? tr('🪶 Production ×') + f2(mult()) : '', fr ? tr('✨ Frénésie ×5 : ') + left(frenzyEnd) : '', now < clickEnd ? tr('🚚 Clics ×10 : ') + left(clickEnd) : '', now < saleEnd ? tr('🏷️ Soldes −20 % : ') + left(saleEnd) : '', now < slowEnd ? tr('🐌 Production −') + Math.round((1 - slowMul) * 100) + tr(' % : ') + left(slowEnd) : ''].filter(Boolean).join('  ·  '));
  const lk = UPS.filter(u => (u.r || 0) > S.rebirths).length;
  setT($('lock-hint'), lk ? '🔒 ' + lk + tr(' objet(s) à débloquer en renaissant (voir la page Renaissance).') : '');
  {
    const need = REQ(S.rebirths), run = Math.max(0, S.total - S.runStart), gg = rebirthGain(), pc = Math.min(100, run / need * 100);
    setT($('rb-t'), gg > 0 ? tr('🪶 Renaissance prête : +') + gg + ' ' + (gg > 1 ? tr('plumes dorées') : tr('plume dorée')) + tr(' ! Touche pour y aller.') : tr('🪶 Renaissance ') + (S.rebirths + 1) + tr(' : ') + fmt(run) + ' / ' + fmt(need) + ' (' + (pc < 1 ? '<1' : Math.floor(pc)) + tr(' %)'));
    const w = pc.toFixed(1) + '%', bi = $('rb-i'); if (bi.style.width !== w) bi.style.width = w;
    $('rb').classList.toggle('ready', gg > 0);
  }
  if (view === 'paliers') updTiers();
  if (view === 'options') updOpts();
  if (view === 'bestiaire') renderBest();
  if (view === 'stats') { updStats(); updHist(); }
  if (view === 'renaissance') updRena();
  if (view.startsWith('g-')) renderGuide();
  const g = rebirthGain(), n = nbTiersAvail();
  setT($('badge-rena'), g > 0 ? '+' + g + ' 🪶' : '');
  setT($('badge-pal'), n ? String(n) : '');
}

// Empire des Pigeons — Succès
const FIRST = {gants:tr("Doigts de fée"), mamie:tr("Mamie de compagnie"), touriste:tr("Bienvenue à Paris"), terrasse:tr("Un café, des miettes"), greve:tr("Pas de pain, pas de paix"), statue:tr("Immobile et fière"), tour:tr("Perchés"), influ:tr("Ça buzz"), mairie:tr("Élu à vie"), lune:tr("Un petit pas pour pigeon"), colombier:tr("Gentrification aviaire"), trader:tr("Le Loup de Wall Street"), armee:tr("Garde à vous"), satellite:tr("Allô, ici la Terre"), station:tr("Apesanteur plumée"), planete:tr("Terraformeur"), galaxie:tr("Voie lactée au lait"), multivers:tr("Partout à la fois")};
const own = id => () => S.owned[id] || 0;
const nb = () => UPS.reduce((t, u) => t + (S.owned[u.id] || 0), 0);
const CATS = [
  {id:'clic', ic:'🥖', n:tr('Clics'), c:'#fbbf24,#f97316'},
  {id:'miette', ic:'🪙', n:tr('Miettes'), c:'#6ee7b7,#14b8a6'},
  {id:'prod', ic:'⚙️', n:tr('Production'), c:'#7dd3fc,#6366f1'},
  {id:'shop', ic:'🏪', n:tr('Boutique'), c:'#f9a8d4,#a855f7'},
  {id:'chat', ic:'🐈', n:tr('Chats'), c:'#fde68a,#fb7185'},
  {id:'upg', ic:'⬆️', n:tr('Paliers'), c:'#a7f3d0,#22c55e'},
  {id:'rena', ic:'🪶', n:tr('Renaissance'), c:'#fde68a,#f59e0b'},
  {id:'event', ic:'✨', n:tr('Événements'), c:'#fef08a,#eab308'},
  {id:'xmas', ic:'🎄', n:tr('Noël'), c:'#4ade80,#f87171'},
  {id:'secret', ic:'🕵️', n:tr('Secrets'), c:'#c4b5fd,#7c3aed'}
];
const A = (cat, id, n, d, f, goal) => ({cat, id, n, d, f, goal});
const clk = () => S.clicks, tot = () => S.total;
const tiersN = () => Object.values(S.tiers).reduce((a, b) => a + b, 0);
const ACH = [
  A('clic','a1',tr("Première miette"),tr("Un clic, un pigeon. C'est le début."),clk,1),
  A('clic','a2',tr("Crampe à l'index"),tr("100 clics. Pense à t'étirer."),clk,100),
  A('clic','c3',tr("Index d'acier"),tr("500 clics. Ton doigt a pris du muscle."),clk,500),
  A('clic','c4',tr("Mitraillette à miettes"),tr("2 000 clics. Le pain tremble."),clk,2000),
  A('clic','c5',tr("Tendinite honorable"),tr("10 000 clics. Un médecin t'attend."),clk,10000),
  A('clic','c6',tr("Doigt légendaire"),tr("50 000 clics. Les pigeons t'élèvent un autel."),clk,50000),
  A('clic','c7',tr("Poignet de fer"),tr("200 000 clics. Respect."),clk,200000),
  A('clic','c8',tr("Un million de clics"),tr("Ta souris a demandé un congé."),clk,1e6),
  A('miette','m1',tr("Premier festin"),tr("1 000 miettes récoltées."),tot,1e3),
  A('miette','m2',tr("Ça se remplit"),tr("10 000 miettes."),tot,1e4),
  A('miette','a6',tr("Rue Miette"),tr("60 000 miettes : une rue porte ton nom."),tot,6e4),
  A('miette','a9',tr("Million de miettes"),tr("Les pigeons ne se souviennent plus de leur maigreur."),tot,1e6),
  A('miette','m5',tr("Boulangerie nationale"),tr("10 millions de miettes."),tot,1e7),
  A('miette','m6',tr("Pain pour tous"),tr("100 millions. La France entière a du pain."),tot,1e8),
  A('miette','m7',tr("Milliardaire en mie"),tr("1 milliard de miettes. Le CAC 40 appelle."),tot,1e9),
  A('miette','m8',tr("Mille milliards"),tr("Un billion de miettes. Les pigeons n'y croient pas."),tot,1e12),
  A('miette','m9',tr("Quadrillionnaire"),tr("1 000 000 milliards de miettes."),tot,1e15),
  A('miette','m10',tr("Plus que de grains de sable"),tr("1 milliard de milliards de miettes."),tot,1e18),
  A('prod','p1',tr("Ça tourne tout seul"),tr("1 miette par seconde."),cpsBase,1),
  A('prod','p2',tr("Petite entreprise"),tr("100 miettes par seconde."),cpsBase,100),
  A('prod','p3',tr("Usine à croissants"),tr("1 000 miettes par seconde."),cpsBase,1e3),
  A('prod','p4',tr("Multinationale"),tr("10 000 miettes par seconde."),cpsBase,1e4),
  A('prod','p5',tr("Empire aviaire"),tr("100 000 miettes par seconde."),cpsBase,1e5),
  A('prod','p6',tr("Au-delà des nuages"),tr("1 million de miettes par seconde."),cpsBase,1e6),
  A('prod','p7',tr("Hyperproduction"),tr("100 millions de miettes par seconde."),cpsBase,1e8),
  A('prod','p8',tr("Vitesse lumière"),tr("10 milliards de miettes par seconde."),cpsBase,1e10),
  A('prod','p9',tr("Au bout de l'univers"),tr("1 000 milliards de miettes par seconde."),cpsBase,1e12),
  ...UPS.map(u => A('shop', {mamie:'a3', tour:'a7'}[u.id] || 'f_' + u.id, FIRST[u.id], u.desc, own(u.id), 1)),
  ...UPS.map(u => A('shop', 't_' + u.id, u.name + " ×10", tr("10 exemplaires. Les pigeons commencent à s'inquiéter."), own(u.id), 10)),
  A('shop','a4',tr("Syndicat des boulangers"),tr("3 boulangers en grève. Plus de pain nulle part."),own('greve'),3),
  A('shop','a8',tr("Collectionneur"),tr("25 améliorations achetées."),nb,25),
  A('shop','s3',tr("Gros panier"),tr("50 améliorations achetées."),nb,50),
  A('shop','s4',tr("Chaîne de magasins"),tr("100 améliorations achetées."),nb,100),
  A('chat','a5',tr("Chat repoussé"),tr("Un chat a fui. Les pigeons te vénèrent."),() => S.chats,1),
  A('chat','h2',tr("Dompteur de chats"),tr("5 chats repoussés."),() => S.chats,5),
  A('chat','h3',tr("Terreur des gouttières"),tr("20 chats repoussés."),() => S.chats,20),
  A('chat','h4',tr("Chat affamé"),tr("Un chat a mangé tes miettes. Il avait faim."),() => S.lost,1),
  A('chat','h5',tr("Chat gourmand"),tr("10 chats ont festoyé à tes frais."),() => S.lost,10),
  A('upg','u1',tr("Premier palier"),tr("Acheter un palier d'amélioration."),tiersN,1),
  A('upg','u2',tr("Optimisateur"),tr("10 paliers achetés."),tiersN,10),
  A('upg','u3',tr("Chef de projet"),tr("25 paliers achetés."),tiersN,25),
  A('upg','u4',tr("Tout au maximum"),tr("40 paliers achetés dans la même partie (il y en a 72 en tout)."),tiersN,40),
  A('rena','r1',tr("Renaissance"),tr("Renaître une première fois."),() => S.rebirths,1),
  A('rena','r2',tr("Cycle de vie"),tr("3 renaissances."),() => S.rebirths,3),
  A('rena','r3',tr("Phénix en pantoufles"),tr("10 renaissances."),() => S.rebirths,10),
  A('rena','r4',tr("Plumage doré"),tr("10 plumes dorées gagnées."),() => S.feathers,10),
  A('rena','r5',tr("Roi des plumes"),tr("50 plumes dorées gagnées."),() => S.feathers,50),
  A('rena','r6',tr("Bon investissement"),tr("Acheter un bonus permanent."),() => Object.keys(S.perks).length,1),
  A('event','g1',tr("Doré à point"),tr("Attraper un pigeon doré."),() => S.golds,1),
  A('event','g2',tr("Chasseur d'or"),tr("10 pigeons dorés attrapés."),() => S.golds,10),
  A('event','g3',"Midas",tr("25 pigeons dorés attrapés."),() => S.golds,25),
  A('rena','r7',tr("Conquérant"),tr("Atteindre la renaissance 4."),() => S.rebirths,4),
  A('rena','r8',tr("Multivers"),tr("Atteindre la renaissance 6."),() => S.rebirths,6),
  A('event','e1',tr("Touriste, mon ami"),tr("Attraper un événement de renaissance."),() => S.evts,1),
  A('event','e2',tr("Réseau d'événements"),tr("10 événements attrapés."),() => S.evts,10),
  A('event','e3',tr("Comète mondaine"),tr("40 événements attrapés."),() => S.evts,40),
  A('xmas','x1',tr("Joyeux Noël"),tr("Activer le mode Noël."),() => S.xmas ? 1 : 0,1),
  A('xmas','x2',tr("Cadeau !"),tr("Attraper le Père Noël."),() => S.santa || 0,1),
  A('xmas','x3',tr("Hotte pleine"),tr("Attraper le Père Noël 5 fois."),() => S.santa || 0,5),
  A('xmas','x4',tr("Lutin en chef"),tr("Attraper le Père Noël 15 fois."),() => S.santa || 0,15),
  A('secret','z2',tr("Noctambule"),tr("Cliquer entre minuit et 5 h du matin."),() => S.night ? 1 : 0,1),
  A('secret','z3',tr("Silence radio"),tr("Couper le son. Les pigeons roucoulent déjà assez."),() => S.mute ? 1 : 0,1),
  A('secret','z4',tr("Retrouvailles"),tr("Revenir après plus d'une heure d'absence."),() => (S.offmax || 0) >= 3600 ? 1 : 0,1),
  A('secret','z5',tr("Curieux"),tr("Visiter la page des succès."),() => S.seen ? 1 : 0,1),
  A('secret','z1',tr("Pigeon d'honneur"),tr("Tous les autres succès débloqués. Respect."),() => ACH.filter(x => x.id !== 'z1').every(x => S.ach[x.id]) ? 1 : 0,1)
];
let achHtml = '', achOpen = {};
const achIsOpen = id => achOpen[id] === undefined ? !matchMedia('(max-width:600px)').matches : achOpen[id];
$('ach').addEventListener('click', e => { const b = e.target.closest('.ch'); if (!b) return; achOpen[b.dataset.c] = b.getAttribute('aria-expanded') !== 'true'; renderAch(); });
$('ach-all').addEventListener('click', () => { const o = CATS.some(c => !achIsOpen(c.id)); CATS.forEach(c => { achOpen[c.id] = o; }); renderAch(); });
function renderAch() {
  setT($('ach-all'), CATS.every(c => achIsOpen(c.id)) ? tr('Tout replier') : tr('Tout déplier'));
  const got = ACH.filter(a => S.ach[a.id]).length;
  $('ach-total').textContent = got + ' / ' + ACH.length;
  $('ach-bar').style.width = (100 * got / ACH.length) + '%';
  $('navcount').textContent = got + '/' + ACH.length;
  $('ach-bonus').textContent = tr('🎁 Chaque succès : un paquet de miettes + 0,5 % de production pour toujours (les secrets donnent aussi une plume dorée). Bonus actuel : ×') + f2(achB()) + '.';
  const html = CATS.map(c => {
    const l = ACH.filter(a => a.cat === c.id), n = l.filter(a => S.ach[a.id]).length, op = achIsOpen(c.id);
    return '<section class="ct" style="--g:' + c.c + '"><h3><button class="ch" data-c="' + c.id + '" aria-expanded="' + op + '"><span>' + c.ic + ' ' + c.n + '</span><em>' + n + ' / ' + l.length + '<i class="chev">▾</i></em></button></h3><div class="grid"' + (op ? '' : ' hidden') + '>' + l.map(a => {
      if (S.ach[a.id]) return '<div class="a on"><b>🏅 ' + a.n + '</b><small>' + a.d + '</small></div>';
      if (c.id === 'secret') return tr('<div class="a"><b>🔒 ???</b><small>Succès secret</small></div>');
      const cur = Math.min(a.f(), a.goal);
      return '<div class="a"><b>🔒 ' + a.n + '</b><small>' + a.d + '</small><i style="--p:' + (100 * cur / a.goal) + '%"></i><em>' + fmt(cur) + ' / ' + fmt(a.goal) + '</em></div>';
    }).join('') + '</div></section>';
  }).join('');
  if (html !== achHtml) {
    const ae = document.activeElement, fc = ae && ae.classList && ae.classList.contains('ch') ? ae.dataset.c : null;
    achHtml = html; $('ach').innerHTML = html;
    if (fc) { const nb = $('ach').querySelector('.ch[data-c="' + fc + '"]'); if (nb) nb.focus(); }
  }
}
function checkAch() {
  let nw = false;
  ACH.forEach(a => { if (!S.ach[a.id] && a.f() >= a.goal) { S.ach[a.id] = true; nw = true;
    const g = Math.max(100, cpsBase() * 60); S.score += g; S.total += g;
    let rw = '+' + fmt(g) + tr(' miettes · production +0,5 % pour toujours');
    if (a.cat === 'secret') { S.feathers++; rw += tr(' · +1 plume dorée'); }
    const sk = SKINS.find(k => k.a === a.id); if (sk) rw += tr(' · skin ') + sk.ic + ' ' + sk.n; a.rw = rw; a.g = g; a.pl = a.cat === 'secret' ? 1 : 0; popAch(a); chime(); } });
  if (nw) { renderAch(); save(); }
}

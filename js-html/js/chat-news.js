// Empire des Pigeons — Chat, fil d'actualités
function run(c) { c.style.setProperty('--w', ($('arena').clientWidth + 70) + 'px'); $('arena').appendChild(c); }
function chat() {
  const c = document.createElement('button');
  c.className = 'cat'; c.textContent = '🐈'; c.setAttribute('aria-label', tr('Chasser le chat'));
  c.style.top = (15 + Math.random() * 45) + '%';
  let done = false;
  const end = ok => {
    if (done) return; done = true; const rc = c.getBoundingClientRect(); c.remove(); flock.classList.remove('scared');
    if (ok) {
      burst(rc.left + 24, rc.top + 24, ['✨', '🐈', '🪙'], 8);
      const g = Math.max(50, cps() * 30);
      S.score += g; S.total += g; S.chats++;
      toast(tr('Chat repoussé ! +') + fmt(g) + tr(' miettes')); chime();
    } else {
      const l = S.perks.p_cat || view !== 'clicker' ? 0 : Math.floor(S.score * 0.03);
      S.score -= l; if (l > 0) S.lost = (S.lost || 0) + 1;
      if (l > 0) toast(tr('Le chat a mangé ') + fmt(l) + tr(' miettes.'));
    }
    render(); save();
  };
  c.addEventListener('click', () => end(true));
  setTimeout(() => end(false), 6000);
  run(c); meow();
  if (!S.perks.p_cat) flock.classList.add('scared');
  if (S.perks.p_auto) setTimeout(() => c.click(), 1200);
  toast(tr("Un chat rôde ! Clique dessus avant qu'il ne vole des miettes."));
}
const o_ = id => S.owned[id] || 0;
const NEWS = [
  [() => 1, tr("Météo : pluie de miettes attendue sur toute l'Île-de-France.")],
  [() => 1, tr("Un pigeon refuse de céder sa place assise dans le métro. Les témoins sont partagés.")],
  [() => 1, tr("Étude : 9 Parisiens sur 10 détestent les pigeons, mais les nourrissent en cachette.")],
  [() => 1, tr("Le prix de la baguette bat un record. Les pigeons, eux, n'ont pas de budget.")],
  [() => 1, tr("Un pigeon repéré en terrasse : « Je ne fais que passer ».")],
  [() => 1, tr("Hausse des loyers : les pigeons exigent un perchoir plus grand.")],
  [() => 1, tr("Les chats de gouttière dénoncent un « climat d'insécurité aviaire ».")],
  [() => 1, tr("Le roucoulement du matin bientôt classé patrimoine immatériel, en attente de validation.")],
  [() => S.total >= 100, tr("Trois pigeons ont créé une association. Elle a déjà un trésorier.")],
  [() => o_('gants'), tr("Les boulangers s'inquiètent : un client achète des gants plus vite que du pain.")],
  [() => o_('mamie'), tr("Une mamie du banc jure que les pigeons lui répondent. Ils sont d'accord avec elle.")],
  [() => o_('mamie') >= 10, tr("Dix mamies, un seul banc : la mairie enquête sur un trafic de pain sec.")],
  [() => o_('touriste'), tr("Un touriste demande son chemin à un pigeon. Le pigeon montre la mauvaise direction, par principe.")],
  [() => o_('touriste') >= 10, tr("Dix touristes perdus forment un groupe. Ils ont aussi perdu leur guide.")],
  [() => o_('terrasse'), tr("Café à 9 €, croissant offert aux pigeons : la terrasse crie au scandale.")],
  [() => o_('greve'), tr("Grève des boulangers : la file des pigeons s'étend jusqu'à la Seine.")],
  [() => o_('statue'), tr("Record place de la Mairie : 400 pigeons posés sur une statue, zéro réaction.")],
  [() => o_('tour'), tr("La Tour Eiffel annonce que 30 % de ses visiteurs sont à plumes.")],
  [() => o_('influ'), tr("Un pigeon influenceur dépasse le million d'abonnés. Il ne sait pas lire.")],
  [() => o_('mairie'), tr("La mairie vote à l'unanimité l'arrêté « Pigeons : droit de rester ».")],
  [() => o_('lune'), tr("Un pigeon sur la Lune : « Un petit pas pour moi, un grand pas pour les miettes ».")],
  [() => o_('colombier'), tr("Les voisins du colombier de quartier réclament des bouchons d'oreilles.")],
  [() => o_('trader'), tr("Krach à la Bourse de Paris : un pigeon trader a tout vendu contre des graines.")],
  [() => o_('armee'), tr("Le 14 juillet, l'armée de pigeons vole la vedette. Les avions de chasse se vexent.")],
  [() => o_('satellite'), tr("Un satellite à miettes dévie sa route pour éviter un goéland. La NASA est impressionnée.")],
  [() => o_('station'), tr("À bord de la station orbitale, les pigeons flottent. Ils ne se plaignent pas, ils roucoulent.")],
  [() => o_('planete'), tr("La Planète Colombe applique la gravité locale : tout ce qui tombe est une miette.")],
  [() => o_('galaxie'), tr("Les astronomes comptent les étoiles de la Galaxie plumée. Ils s'arrêtent à 40 milliards, par politesse.")],
  [() => o_('multivers'), tr("Dans 12 univers sur 10, un pigeon te regarde en ce moment même.")],
  [() => S.rebirths >= 1, tr("Les historiens parlent d'une « renaissance » des pigeons. Ils n'ont pas de dates, seulement des miettes.")],
  [() => S.asc >= 1, tr("Les pigeons ont fondé une école d'ascension. Les places sont limitées par la gravité.")],
  [() => S.rebirths >= 3, tr("Les pigeons de la quatrième ère n'écoutent plus que toi et la météo.")],
  [() => S.golds >= 1, tr("Un pigeon doré aperçu : les experts parlent d'un « coup de chance exceptionnel ».")],
  [() => S.lost >= 1, tr("Un chat nie avoir mangé des miettes. Il en a encore sur les moustaches.")],
  [() => S.chats >= 5, tr("Les chats du quartier réclament un syndic. Tu es en tête des suspects.")],
  [() => S.total >= 1e6, tr("Des pigeons du monde entier demandent comment postuler chez toi.")],
  [() => S.xmas, tr("Le Père Noël confirme que les pigeons sont sur sa liste. Pas celle des méchants.")],
  [() => S.xmas, tr("Pigeon pris la main dans le sapin : il jure qu'il vérifiait les boules.")],
  [() => new Date().getHours() < 5, tr("Il est tard. Même les pigeons dorment, sauf toi.")]
];
let newsLast = -1;
function newsNext(force) {
  const el = $('news');
  if (!force && (document.hidden || view !== 'clicker')) return;
  const ok = [];
  NEWS.forEach((n, i) => { if (n[0]() && i !== newsLast) ok.push(i); });
  if (!ok.length) return;
  newsLast = ok[Math.floor(Math.random() * ok.length)];
  const txt = '📰 ' + NEWS[newsLast][1];
  if (force || !el.textContent) { el.textContent = txt; return; }
  el.classList.add('off');
  setTimeout(() => { el.textContent = txt; el.classList.remove('off'); }, 400);
}
setInterval(newsNext, 15000);
function planChat() {
  setTimeout(() => { if (!document.hidden && view === 'clicker') chat(); planChat(); }, 90000 + Math.random() * 90000);
}

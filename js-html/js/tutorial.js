// Empire des Pigeons — Mini-tutoriel du premier lancement
let tutoStep = 0, tutoHl = null, tutoScrolled = false;
const tutoDone = () => { S.tuto = 1; tutoUpdate(); save(); };
function tutoTarget(el) {
  if (tutoHl === el) return;
  if (tutoHl) tutoHl.classList.remove('tuto-hl');
  tutoHl = el;
  if (el) el.classList.add('tuto-hl');
}
function tutoUpdate() {
  // une partie déjà avancée (ancienne sauvegarde, import) n'a pas besoin du tutoriel
  if (!S.tuto && (S.total >= 1000 || S.rebirths > 0 || S.stars > 0 || S.feathers > 0)) S.tuto = 1;
  const box = $('tuto');
  if (S.tuto || view !== 'clicker') { if (!box.hidden) box.hidden = true; tutoTarget(null); tutoStep = 0; return; }
  const step = nb() > 0 ? 3 : S.score >= 15 && S.clicks >= 5 ? 2 : 1;
  if (step !== tutoStep) { tutoStep = step; tutoScrolled = false; }
  box.hidden = false;
  box.setAttribute('aria-label', tr('Tutoriel'));
  setT($('tuto-n'), tr('Étape ') + step + '/3' + (step === 1 ? ' · ' + (S.clicks < 5 ? S.clicks + '/5' + tr(' clics') : Math.min(15, Math.floor(S.score)) + '/15' + tr(' miettes')) : ''));
  setT($('tuto-t'), step === 1 ? tr("Bienvenue ! Clique sur la baguette 🥖 pour récolter des miettes. Il t'en faut 15 pour ta première amélioration.")
    : step === 2 ? tr("Bien joué ! Achète une Mamie du banc dans la boutique : elle produit des miettes toute seule.")
    : tr("Voilà ! Les pigeons travaillent pour toi, même quand tu ne fais rien. Continue d'acheter des objets, et ouvre le menu ☰ : améliorations, renaissance, succès et un guide complet t'y attendent."));
  setT($('tuto-skip'), tr('Passer'));
  setT($('tuto-ok'), tr("C'est parti !")); $('tuto-ok').hidden = step !== 3;
  const t = step === 1 ? $('bread') : step === 2 ? $('up-mamie') : $('burger');
  tutoTarget(t);
  if (step === 2 && !tutoScrolled) {
    tutoScrolled = true;
    const r = t.getBoundingClientRect();
    if (r.top < 70 || r.bottom > innerHeight - 140) t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'});
  }
}
$('tuto-skip').addEventListener('click', tutoDone);
$('tuto-ok').addEventListener('click', () => { toast(tr('Bon jeu ! Les pigeons comptent sur toi.')); tutoDone(); });
$('burger').addEventListener('click', () => { if (!S.tuto && tutoStep === 3) tutoDone(); });
setInterval(tutoUpdate, 400);
tutoUpdate();

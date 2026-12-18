// Empire des Pigeons — Retour hors ligne, export/import
let scoreOut = false;
function updMini() {
  const m = $('minibar'); m.hidden = !(scoreOut && view === 'clicker');
  if (!m.hidden) { setT($('mb-score'), $('score').textContent); setT($('mb-rate'), fmt(cps()) + '/s'); }
}
if ('IntersectionObserver' in window) new IntersectionObserver(en => { scoreOut = !en[0].isIntersecting; updMini(); }, {rootMargin: '-60px 0px 0px 0px'}).observe(document.querySelector('.score'));
$('minibar').addEventListener('click', () => scrollTo({top: 0, behavior: 'smooth'}));
const setHH = () => document.documentElement.style.setProperty('--hh', document.querySelector('.top').offsetHeight + 'px');
addEventListener('resize', setHH); addEventListener('load', setHH); setHH();
const ERA_ICO = ['🥖', '🏙️', '🏛️', '🌍', '🚀', '🪐', '♾️'];
function closeAway() { $('awaywin').hidden = true; }
$('aw-ok').addEventListener('click', closeAway);
$('awaywin').addEventListener('click', e => { if (e.target === $('awaywin')) closeAway(); });
function showAway(g, secs, real) {
  if (secs < 120) return;
  const xm = S.xmas, e = era(), p = S.perks.p_off ? 75 : 50, cap = S.perks.p_off ? 72 : 24;
  $('aw-ic').textContent = xm ? '🎅' : ERA_ICO[e];
  $('aw-title').textContent = xm ? tr('Joyeux Noël, te revoilà !') : tr('Te revoilà !');
  $('aw-sub').textContent = tr('Absent depuis ') + dur(real) + ' · ' + (xm ? tr('Spécial Noël') : e ? tr('Ère ') + e + ' · ' + RBN[e - 1] : tr('Les rues de Paris'));
  $('aw-big').textContent = '+' + fmt(g);
  $('aw-note').textContent = tr('Les pigeons travaillent à ') + p + tr(' % quand tu n\u2019es pas là') + (real > cap * 3600 ? tr(', et font la sieste au-delà de ') + cap + ' h.' : '.');
  $('awaywin').hidden = false; $('aw-ok').focus();
  burst(innerWidth / 2, innerHeight / 2, xm ? ['❄️', '🎁', '⭐'] : ['🥖', '✨', '🪙'], 12);
}
// Progression hors ligne : les pigeons travaillent pendant ton absence (24 h maximum)
function applyAway() {
  if (!S.t) return;
  const real = (Date.now() - S.t) / 1000, secs = Math.min(real, S.perks.p_off ? 259200 : 86400);
  S.offmax = Math.max(S.offmax || 0, secs);
  const g = cps() * secs * (S.perks.p_off ? 0.75 : 0.5);
  if (g >= 1) {
    S.score += g; S.total += g;
    if (secs >= 120) showAway(g, secs, real);
    else $('away').textContent = tr('Pendant ton absence, les pigeons ont ramassé ') + fmt(g) + tr(' miettes.');
  }
}

$('export').addEventListener('click', () => {
  S.t = Date.now();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], {type: 'application/json'}));
  a.download = 'empire-des-pigeons-sauvegarde.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
function applyImport(d) {
  if (!d || typeof d.score !== 'number' || !d.owned) throw new Error('format');
  S = fromObj(d);
  if (migrate()) toast(tr("Ancienne sauvegarde convertie : nouvelle économie, partie remise à zéro (succès et plumes conservés)."));
  clean(); pruneIds(); S.xmas = xmasEff(); syncSnd();
  $('away').textContent = '';
  setXmas();
  applyAway(); renderAch(); render(); save();
}
const h32 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
function makeCode() {
  S.t = Date.now();
  let bin = '';
  new TextEncoder().encode(JSON.stringify(S)).forEach(b => { bin += String.fromCharCode(b); });
  const b64 = btoa(bin);
  return 'EDP1.' + h32(b64) + '.' + b64;
}
function readCode(txt) {
  const m = String(txt).replace(/\s+/g, '').match(/^EDP1\.([0-9a-f]{8})\.([A-Za-z0-9+\/]+={0,2})$/);
  if (!m || h32(m[2]) !== m[1]) return null;
  try {
    const bin = atob(m[2]), d = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
    return d && typeof d === 'object' && !Array.isArray(d) && typeof d.score === 'number' && d.owned ? d : null;
  } catch (e) { return null; }
}
let codeSure = false;
$('code-copy').addEventListener('click', () => {
  const c = makeCode(), ta = $('code'), msg = $('code-msg');
  ta.value = c; ta.focus(); ta.select();
  const ok = () => { msg.textContent = tr('Code copié ! Colle-le où tu veux pour le garder.'); };
  const fb = () => { try { if (document.execCommand('copy')) { ok(); return; } } catch (e) {} msg.textContent = tr('Code prêt : sélectionne-le et copie-le (Ctrl+C).'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(ok, fb); else fb();
});
$('code-load').addEventListener('click', () => {
  const msg = $('code-msg'), b = $('code-load');
  if (!$('code').value.trim()) { msg.textContent = tr("Colle d'abord un code de sauvegarde."); return; }
  const d = readCode($('code').value);
  if (!d) { msg.textContent = tr("Code invalide ou incomplet : vérifie que tu l'as copié en entier."); codeSure = false; b.textContent = tr('📥 Charger ce code'); return; }
  if (!codeSure) {
    codeSure = true; b.textContent = tr('Confirmer : écraser ma partie ?'); msg.textContent = '';
    setTimeout(() => { codeSure = false; b.textContent = tr('📥 Charger ce code'); }, 5000);
    return;
  }
  codeSure = false; b.textContent = tr('📥 Charger ce code');
  try { applyImport(d); $('code').value = ''; msg.textContent = tr('Partie chargée depuis le code.'); toast(tr('Partie chargée depuis le code.')); }
  catch (e) { msg.textContent = tr("Code invalide ou incomplet : vérifie que tu l'as copié en entier."); }
});
$('import').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) return;
  f.text().then(t => { applyImport(JSON.parse(t)); }).catch(() => { $('away').textContent = tr('Fichier de sauvegarde illisible.'); });
  e.target.value = '';
});


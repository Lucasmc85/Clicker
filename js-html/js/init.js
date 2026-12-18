// Empire des Pigeons — Options et démarrage
const syncSnd = () => { $('snd').textContent = S.mute ? '🔇' : '🔊'; musSync(); };
syncSnd();
$('snd').addEventListener('click', () => { S.mute = !S.mute; syncSnd(); checkAch(); save(); });
function updOpts() {
  updSkins();
  const pc = Math.round(S.vol * 100);
  if ($('o-vol').value != pc) $('o-vol').value = pc;
  $('o-vol-t').textContent = pc + tr(' %');
  const pm = Math.round(S.vmus * 100);
  if ($('o-vmus').value != pm) $('o-vmus').value = pm;
  $('o-vmus-t').textContent = pm + ' %';
  const pa = Math.round(S.vamb * 100);
  if ($('o-amb').value != pa) $('o-amb').value = pa;
  $('o-amb-t').textContent = pa + tr(' %');
  [['o-mute', S.mute], ['o-bg', bgOn()], ['o-fx', fxOn()], ['o-eco', S.eco], ['o-cb', S.cb], ['o-fl', !S.nofl], ['o-mus', S.music]].forEach(([id, on]) => $(id).setAttribute('aria-pressed', on ? 'true' : 'false'));
  document.querySelectorAll('#fs button').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.f === S.fs)));
  $('o-bg').disabled = $('o-fx').disabled = !!S.eco;
}
$('o-vol').addEventListener('input', e => { S.vol = e.target.value / 100; updOpts(); });
$('o-vol').addEventListener('change', () => { blip(660, .12, 'sine', .06); save(); });
$('o-mus').addEventListener('click', () => { S.music = !S.music; unlockAudio(); updOpts(); save(); });
$('o-vmus').addEventListener('input', e => { S.vmus = e.target.value / 100; updOpts(); musSync(); });
$('o-vmus').addEventListener('change', save);
$('o-amb').addEventListener('input', e => { S.vamb = e.target.value / 100; updOpts(); });
$('o-amb').addEventListener('change', () => { coo(); save(); });
$('o-mute').addEventListener('click', () => { $('snd').click(); updOpts(); });
[['o-bg', 'bg'], ['o-fx', 'fx'], ['o-eco', 'eco']].forEach(([id, k]) => $(id).addEventListener('click', () => { S[k] = !S[k]; applyOpts(); updOpts(); save(); }));
$('fs').addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; S.fs = +x.dataset.f; applyOpts(); updOpts(); save(); });
$('o-cb').addEventListener('click', () => { S.cb = !S.cb; applyOpts(); updOpts(); render(); save(); });
$('o-fl').addEventListener('click', () => { S.nofl = !S.nofl; applyOpts(); updOpts(); save(); });
function pruneIds() {
  const known = new Set(ACH.map(a => a.id)), pk = new Set(PERKS.map(p => p.id));
  Object.keys(S.ach).forEach(k => { if (!known.has(k)) delete S.ach[k]; });
  Object.keys(S.perks).forEach(k => { if (!pk.has(k)) delete S.perks[k]; });
}
addEventListener('storage', e => { if (e.key === OWNER && e.newValue && e.newValue !== TAB) goPassive(); });
addEventListener('pageshow', () => { if (!ownerOk()) goPassive(); });
$('lk-ok').addEventListener('click', () => location.reload());
pruneIds();
applyAway();
lastSamp = Date.now(); sample();
renderAch();
render();
save();
newsNext(true);
planChat();
planCoo();
planGold();
planEvt();
buildTiers(); buildPerks(); buildChals(); buildStats(); buildSkins();
if (LANG === 'en') $('ver').textContent = $('ver').textContent.replace('Empire des Pigeons', 'Pigeon Empire');
document.querySelectorAll('.langbtn').forEach(b => {
  b.textContent = LANG === 'en' ? '🌐 FR' : '🌐 EN';
  b.setAttribute('aria-label', LANG === 'en' ? 'Passer en français' : 'Switch to English'); b.title = LANG === 'en' ? 'Passer en français' : 'Switch to English';
  b.addEventListener('click', () => { try { localStorage.setItem('empire-pigeons-v1-lang', LANG === 'en' ? 'fr' : 'en'); } catch (e) {} save(); location.reload(); });
});
document.querySelectorAll('#bm button').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.b === S.buy)));
setXmas();
addEventListener('hashchange', () => showView(location.hash.slice(1)));
showView(location.hash.slice(1));
setInterval(() => { if (view === 'succes') renderAch(); }, 1500);
if (!storageOk) $('away').textContent = tr('Ce navigateur ne garde pas la sauvegarde automatique : utilise « Sauvegarder dans un fichier ».');
if (corrupt) {
  $('away').textContent = tr('Ta sauvegarde était illisible : partie remise à zéro. Une copie du fichier abîmé est gardée dans le navigateur (clé ') + KEY + '-corrompue).';
  toast(tr('Sauvegarde illisible : copie de secours gardée'));
}
if (migrated) {
  $('away').textContent = tr("Nouvelle économie : ta partie a été remise à zéro (succès, plumes et bonus conservés).");
  toast(tr("Nouvelle économie ! Partie remise à zéro (succès et plumes conservés)"));
}


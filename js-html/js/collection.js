// Empire des Pigeons — Skins, bestiaire, pigeons de l'arène
const skinOf = () => SKINS.find(k => k.id === S.skin) || SKINS[0];
let skinApplied = null;
function applySkin() {
  const k = skinOf(), b = $('bread'), h = document.querySelector('.halo');
  skinApplied = S.skin;
  b.textContent = k.ic; b.style.filter = k.f || '';
  h.style.background = k.h ? 'conic-gradient(' + k.h.join(',') + ',' + k.h[0] + ')' : '';
}
const skinOk = k => !k.a || !!S.ach[k.a];
function buildSkins() {
  SKINS.forEach(k => {
    const b = document.createElement('button');
    b.className = 'sk'; b.id = 'sk-' + k.id; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span class="sk-ic"></span><b></b><small></small>';
    b.querySelector('.sk-ic').textContent = k.ic; if (k.f) b.querySelector('.sk-ic').style.filter = k.f;
    b.querySelector('b').textContent = k.n;
    b.addEventListener('click', () => { if (!skinOk(k)) return; S.skin = k.id; applySkin(); updSkins(); blip(520, .08, 'triangle', .04); save(); });
    $('skins').appendChild(b);
  });
}
function updSkins() {
  SKINS.forEach(k => {
    const b = $('sk-' + k.id), ok = skinOk(k), on = S.skin === k.id;
    if (b.disabled !== !ok) b.disabled = !ok;
    const p = String(on); if (b.getAttribute('aria-pressed') !== p) b.setAttribute('aria-pressed', p);
    const a = k.a ? ACH.find(x => x.id === k.a) : null;
    setT(b.querySelector('small'), on ? tr('Équipé') : ok ? (a ? tr('Débloqué') : tr('Par défaut')) : k.a === 'z1' ? tr('🔒 Succès secret') : '🔒 ' + a.n);
  });
}
const bestN = () => SP.filter(x => S.bestiary[x.id]).length;
const announce = m => setTimeout(() => toast(m), 1700);
function discover(id) {
  if (S.bestiary[id]) return;
  const x = SP.find(y => y.id === id); if (!x) return;
  S.bestiary[id] = true; announce(tr('🐦 Nouvelle espèce : ') + x.n); save();
}
function checkBestiary() {
  let nw = 0, last = null;
  SP.forEach(x => { if (x.c && !S.bestiary[x.id] && x.c()) { S.bestiary[x.id] = true; nw++; last = x; } });
  if (nw) { announce(nw === 1 ? tr('🐦 Nouvelle espèce : ') + last.n : '🐦 ' + nw + tr(' nouvelles espèces au bestiaire !')); save(); }
  setT($('navbest'), bestN() + '/' + SP.length);
}
let bestHtml = '';
function renderBest() {
  const n = bestN();
  setT($('best-total'), n + ' / ' + SP.length);
  const w = (100 * n / SP.length) + '%'; if ($('best-bar').style.width !== w) $('best-bar').style.width = w;
  const h = SP.map(x => S.bestiary[x.id]
    ? '<div class="sp on"><svg viewBox="8 34 88 54" aria-hidden="true" style="filter:' + x.f + '"><use href="#pgn"/></svg><b>' + x.n + '</b><small>' + x.d + '</small></div>'
    : '<div class="sp"><svg viewBox="8 34 88 54" aria-hidden="true"><use href="#pgn"/></svg><b>🔒 ???</b><small>' + x.h + '</small></div>').join('');
  if (h !== bestHtml) { bestHtml = h; $('best-grid').innerHTML = h; }
}
const flock = $('flock');
let flockN = 0;
function updFlock() {
  const t = nb(), n = t ? Math.min(LOW ? 10 : 18, 1 + Math.floor(Math.sqrt(t))) : 0;
  if (n === flockN) return;
  while (flock.children.length > n) flock.lastChild.remove();
  for (let i = flock.children.length; i < n; i++) {
    const a = i * 2.39996, m = i % 3, x = 50 + (44 - m * 3) * Math.cos(a), y = 50 + (45 - m * 4) * Math.sin(a), el = document.createElement('span');
    el.className = 'pg';
    el.style.cssText = 'left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;--sx:' + ((i % 2 ? 1 : -1) * (60 + (i * 37) % 90)) + 'px;--k:' + i + ';--f:' + (x < 50 ? -1 : 1) + ';--d:-' + ((i * 0.73) % 3).toFixed(2) + 's;--s:' + (0.85 + (i % 4) * 0.1).toFixed(2);
    el.innerHTML = '<span class="pi"><svg viewBox="8 34 88 54" aria-hidden="true"><use href="#pgn"/></svg></span>';
    flock.appendChild(el);
  }
  flockN = n;
}
function peck() {
  const l = flock.children;
  for (let k = 0; l.length && k < Math.min(3, l.length); k++) { const pi = l[Math.floor(Math.random() * l.length)].firstChild; pi.classList.remove('peck'); void pi.offsetWidth; pi.classList.add('peck'); }
}
flock.addEventListener('animationend', e => { if (e.animationName === 'peck') e.target.classList.remove('peck'); });

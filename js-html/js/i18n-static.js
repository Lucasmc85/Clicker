// Empire des Pigeons — Traduction des textes de la page HTML
function trStatic(col) {
  if (LANG !== 'en' && !col) return;
  const INL = {B:1, I:1, EM:1, STRONG:1, SMALL:1, SPAN:1, A:1, BR:1, CODE:1}, SID = {rebirth:1, 'aw-ok':1, 'lk-ok':1, 'lk-title':1, ascend:1, 'code-copy':1, 'code-load':1};
  const norm = h => h.replace(/\s+/g, ' ').trim();
  const leaf = e => { if (!/[A-Za-zÀ-ÿ]{2}/.test(e.textContent) || e.querySelector('[id]')) return false; for (const c of e.querySelectorAll('*')) if (!INL[c.tagName]) return false; return true; };
  const walk = e => {
    const tg = e.tagName;
    if (tg === 'SCRIPT' || tg === 'STYLE' || tg === 'svg' || tg === 'SVG' || e.classList.contains('langbtn')) return;
    ['aria-label', 'title', 'placeholder'].forEach(a => { const v = e.getAttribute(a); if (v) { if (col) col.push(v); else e.setAttribute(a, tr(v)); } });
    if ((!e.id || SID[e.id]) && leaf(e)) {
      const m = e.innerHTML.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (col) col.push(norm(m[2])); else e.innerHTML = m[1] + tr(norm(m[2])) + m[3];
      return;
    }
    for (const c of e.children) walk(c);
  };
  if (col) col.push(document.title); else { document.documentElement.lang = 'en'; document.title = tr(document.title); }
  walk(document.body);
  if (!col) { const st = document.createElement('style'); st.textContent = '.xmas .brand span:last-child::after{content:" – Christmas Special"}'; document.head.appendChild(st); }
}
trStatic(window.__COLLECT);

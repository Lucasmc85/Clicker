// Empire des Pigeons — Traduction : langue, tr()

const LANG = (() => { try { return localStorage.getItem('empire-pigeons-v1-lang') === 'en' ? 'en' : 'fr'; } catch (e) { return 'fr'; } })();
const LOC = LANG === 'en' ? 'en-US' : 'fr-FR';
const EN = {};
const MISS = [];
const tr = s => { if (LANG !== 'en') return s; const v = EN[s]; if (v !== undefined) return v; if (MISS.length < 800 && !MISS.includes(s)) MISS.push(s); return s; };

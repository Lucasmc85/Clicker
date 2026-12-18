// Empire des Pigeons — Sons et musique
let ac;
function unlockAudio() {
  try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); ac.onstatechange = musSync; } if (ac.state === 'suspended') ac.resume(); } catch (e) {}
  musSync();
}
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, unlockAudio));
function blip(f, d, type, v, amb) {
  const vol = amb ? S.vamb : S.vol;
  if (S.mute || vol < .01 || !ac || ac.state !== 'running') return;
  try {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type || 'sine'; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
    g.gain.setValueAtTime((v || 0.05) * vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.start(t); o.stop(t + d);
  } catch (e) {}
}
const ERA_MUS = [
  {r:130.81, ch:[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]]},
  {r:146.83, ch:[[0,4,7,11],[7,11,14,18],[5,9,12,16],[9,12,16,19]]},
  {r:164.81, ch:[[0,3,7,10],[8,12,15,19],[5,8,12,15],[3,7,10,14]]},
  {r:174.61, ch:[[0,4,7,11],[2,5,9,12],[7,11,14,17],[4,7,11,14]]},
  {r:196, ch:[[0,4,7,14],[5,9,12,16],[7,11,14,18],[9,12,16,19]]},
  {r:220, ch:[[0,3,7,10],[5,8,12,15],[3,7,10,14],[7,10,14,17]]},
  {r:246.94, ch:[[0,4,7,11],[5,9,12,16],[9,12,16,19],[7,11,14,18]]}
];
let mus = null;
const musVol = () => S.vmus * .6;
function musStart() {
  const g = ac.createGain(), f = ac.createBiquadFilter(), d = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain();
  g.gain.value = 0.0001; f.type = 'lowpass'; f.frequency.value = 1300; d.delayTime.value = .42; fb.gain.value = .35; wet.gain.value = .4;
  f.connect(g); f.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(g); g.connect(ac.destination);
  mus = {g, f, d, i: 0, timer: 0, last: []};
  g.gain.setTargetAtTime(musVol(), ac.currentTime, 1.2);
  musTick();
}
function playChord() {
  const m = mus, e = ERA_MUS[era()], ch = e.ch[m.i % e.ch.length], t = ac.currentTime, dur = 10, fr = [];
  m.i++;
  ch.forEach(n => {
    const f0 = e.r * Math.pow(2, n / 12); fr.push(f0);
    [['sine', 0, .05], ['triangle', 6, .018]].forEach(([ty, cents, pk]) => {
      const o = ac.createOscillator(), v = ac.createGain();
      o.type = ty; o.frequency.value = f0; o.detune.value = cents + (Math.random() * 4 - 2);
      v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(pk, t + 2.6); v.gain.setValueAtTime(pk, t + dur - 3.4); v.gain.linearRampToValueAtTime(.0001, t + dur);
      o.connect(v); v.connect(m.f); o.start(t); o.stop(t + dur + .1);
    });
  });
  if (Math.random() < .65) {
    const k = 1 + Math.floor(Math.random() * 2);
    for (let j = 0; j < k; j++) {
      const f1 = ch[Math.floor(Math.random() * ch.length)], f0 = e.r * Math.pow(2, f1 / 12) * 4, tb = t + 1.2 + j * 1.9 + Math.random() * .8;
      const o = ac.createOscillator(), v = ac.createGain();
      o.type = 'sine'; o.frequency.value = f0;
      v.gain.setValueAtTime(.0001, tb); v.gain.linearRampToValueAtTime(.035, tb + .02); v.gain.exponentialRampToValueAtTime(.0001, tb + 2.4);
      o.connect(v); v.connect(m.d); v.connect(m.g); o.start(tb); o.stop(tb + 2.5);
    }
  }
  m.last = fr;
}
function musTick() {
  if (!mus) return;
  try { playChord(); } catch (e) {}
  mus.timer = setTimeout(musTick, 7000 + Math.random() * 2500);
}
function musStop() {
  if (!mus) return;
  const m = mus; mus = null; clearTimeout(m.timer);
  try { m.g.gain.setTargetAtTime(.0001, ac.currentTime, .4); setTimeout(() => { try { m.g.disconnect(); m.f.disconnect(); m.d.disconnect(); } catch (e) {} }, 2500); } catch (e) {}
}
function musSync() {
  const on = S.music && !S.mute && S.vmus >= .01 && !document.hidden && ac && ac.state === 'running';
  if (on && !mus) musStart();
  else if (!on && mus) musStop();
  else if (mus) mus.g.gain.setTargetAtTime(musVol(), ac.currentTime, .3);
}
const ERA_SND = [['square', 300], ['triangle', 330], ['sine', 370], ['triangle', 415], ['sawtooth', 440], ['sine', 494], ['square', 523]];
function buyTone() {
  const e = era(), [t, f] = ERA_SND[e];
  blip(f, .1, t, .04);
  if (e >= 3) setTimeout(() => blip(f * 1.5, .12, 'sine', .03), 60);
  if (e >= 5) setTimeout(() => blip(f * 2, .14, 'sine', .025), 130);
}
function rebirthSnd() { [262, 330, 392, 523, 659, 784].forEach((f, i) => setTimeout(() => blip(f, .35, 'triangle', .06), i * 90)); }
function coo() {
  if (S.mute || S.vamb < .01 || !ac || ac.state !== 'running') return;
  try {
    const t0 = ac.currentTime, k = .9 + Math.random() * .25;
    [[0, 430, 340], [.26, 430, 330], [.5, 400, 300]].forEach(([dt, a, b]) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = t0 + dt;
      o.type = 'sine'; o.frequency.setValueAtTime(a * k, t); o.frequency.exponentialRampToValueAtTime(b * k, t + .18);
      o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07 * S.vamb, t + .04); g.gain.exponentialRampToValueAtTime(.0001, t + .2);
      o.start(t); o.stop(t + .22);
    });
  } catch (e) {}
}
function planCoo() {
  setTimeout(() => { if (!document.hidden && flockN > 0) coo(); planCoo(); }, 25000 + Math.random() * 35000);
}
function chime() { blip(660, .15, 'sine', .06); setTimeout(() => blip(880, .2, 'sine', .06), 120); }
function meow() { blip(700, .25, 'sawtooth', .03); setTimeout(() => blip(500, .3, 'sawtooth', .03), 150); }

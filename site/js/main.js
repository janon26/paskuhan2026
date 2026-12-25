import { WINDOWS } from './windows.js';
import { SONG, BEAT, ROUNDS, ROUND_SECONDS } from './song.js';
import { unlock, playNote, playTune, playBells, playCall, stopTune, setSound } from './audio.js';
import { drawScene } from './scenes.js';
import { STREET_W, STREET_H, BULB_COLORS, BELL, bulbs, parols, vigil, drawStreet, drawClosed, drawFar, drawSky } from './street.js';
import { drawLife, lifeLights, lifeAt, poke, wake, sleep } from './life.js';
import { opening, glow, oval, line, dot, parol, random, TAU } from './draw.js';

const $ = id => document.getElementById(id);
const stage = $('stage'), canvas = $('street'), ctx = canvas.getContext('2d', { alpha: false });
const story = $('story'), count = $('count'), garland = $('garland');
const nextBtn = $('next'), allBtn = $('all'), soundBtn = $('sound'), againBtn = $('again');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

const TOTAL = WINDOWS.length;
const WALK_BEAT = .58;                     // seconds per beat when lighting them all
const LEAD_IN = 2.2, INTRO = story.innerHTML, ENDING = '<span>A Child was born, and everyone came home. <em>Maligayang Pasko.</em><small>From Jon Añonuevo</small></span>';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);

/* ---------- state ---------- */
const noteOf = new Array(TOTAL).fill(-1);   // which note each window played
const litAt = new Array(TOTAL).fill(0);
let lit = 0, sound = true, cascade = 0, finaleTimer = 0, finale = null, pending = -1;
let warmth = 0;                             // eases towards lit / TOTAL
let mode = 'steady', prevMode = 'steady', modeAt = -9999;
const BELEN = 1, STROLL_BACK = 4.6, SHOW = 13;   // which vigil light is the belén; seconds to walk back to it; seconds of fireworks after the tune
let endingAt = 0, blessed = false, cradle = 0, nextRocket = 0, bellAt = 0;
const rockets = [];                         // fireworks in the air
const floating = [];                        // little notes rising from windows

/* ---------- canvas layers ---------- */
let dpr = 1, cw = 0, ch = 0, S = 1, viewW = 390, maxCam = 0, cam = 0;
let tiles = [], tilePx = 0, bakedS = 0, sky = null, far = null, dark = null, darkCtx = null;
const interiors = new Map(), closed = new Map(); let stars = [];
const layer = (w, h) => { const el = document.createElement('canvas'); el.width = Math.max(1, Math.ceil(w)); el.height = Math.max(1, Math.ceil(h)); return el; };

const GLOW = 64;
function glowSprite(rgb, strength = .8) {
  const el = layer(GLOW, GLOW), c = el.getContext('2d');
  glow(c, GLOW / 2, GLOW / 2, GLOW / 2, rgb, strength);
  return el;
}
const bulbHalos = BULB_COLORS.map(rgb => glowSprite(rgb, .5));
const bulbCores = BULB_COLORS.map(rgb => {
  const el = layer(32, 32), c = el.getContext('2d');
  dot(c, 16, 16, 14, `rgb(${rgb})`); glow(c, 13, 13, 10, '255,250,235', .8);
  return el;
});
const haloSprites = BULB_COLORS.map(rgb => glowSprite(rgb));
const warm = glowSprite('255,190,104');
const holeSprite = (() => { const el = layer(128, 128), c = el.getContext('2d'), g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.35, 'rgba(0,0,0,.8)'); g.addColorStop(.7, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); return el; })();
const grain = (() => { const el = layer(160, 160), c = el.getContext('2d'), d = c.createImageData(160, 160), q = random(99); for (let i = 0; i < d.data.length; i += 4) { const v = q() > .5 ? 255 : 40; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = q() * 15; } c.putImageData(d, 0, 0); return el; })();

function bakeStreet() {
  bakedS = S; interiors.clear(); closed.clear();
  tilePx = Math.round(420 * S); tiles = [];
  const n = Math.ceil(STREET_W * S / tilePx);
  for (let i = 0; i < n; i++) {
    const el = layer(tilePx, ch), c = el.getContext('2d');
    c.setTransform(S, 0, 0, S, -i * tilePx, 0);
    drawStreet(c, i * tilePx / S, (i + 1) * tilePx / S);
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = c.createPattern(grain, 'repeat'); c.fillRect(0, 0, tilePx, ch);
    tiles.push(el);
  }
  WINDOWS.forEach((w, i) => {
    const el = layer(w.w * S, w.h * S), c = el.getContext('2d'); c.scale(S, S);
    drawClosed(c, w); closed.set(i, el);
  });
  stars = parols.map(p => { const el = layer(p.r * 4 * S, p.r * 4 * S), c = el.getContext('2d'); c.scale(S, S); parol(c, p.r * 2, p.r * 2, p.r, p.kind); return el; });
  interior(25); // the karaoke lyrics load a font, so draw that room before the walk begins
}
function interior(i) {
  if (!interiors.has(i)) {
    const w = WINDOWS[i], el = layer(w.w * S, w.h * S), c = el.getContext('2d'); c.scale(S, S);
    drawScene(c, i, w.w, w.h); interiors.set(i, el);
  }
  return interiors.get(i);
}

function resize() {
  const box = stage.getBoundingClientRect();
  if (box.width < 2 || box.height < 2) return;
  const middle = cam + viewW / 2, first = !cw;
  // Cap the pixel density so big or very dense screens stay smooth.
  dpr = Math.min(devicePixelRatio || 1, 2.5, Math.max(1, 1500 / box.height));
  const nw = Math.round(box.width * dpr), nh = Math.round(box.height * dpr);
  if (nw === cw && nh === ch) return;
  cw = canvas.width = nw; ch = canvas.height = nh;
  S = ch / STREET_H; viewW = cw / S; maxCam = STREET_W - viewW;
  cam = first ? 0 : middle - viewW / 2; settle();
  sky = layer(cw, ch); let c = sky.getContext('2d'); c.scale(S, S); drawSky(c, viewW, STREET_H);
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = c.createPattern(grain, 'repeat'); c.fillRect(0, 0, cw, ch);
  const farW = viewW + Math.max(0, maxCam) * .22 + 24; far = layer(farW * S, ch); c = far.getContext('2d'); c.scale(S, S); drawFar(c, farW);
  dark = layer(cw / 6, ch / 6); darkCtx = dark.getContext('2d');
  if (S !== bakedS) bakeStreet();
  if (!first) draw(performance.now());
}

/* ---------- camera ---------- */
let glide = null, velocity = 0, drag = null, follow = null, fadeTimer = 0;
function settle() { cam = maxCam <= 0 ? maxCam / 2 : clamp(cam, 0, maxCam); }
function glideTo(x, ms, done, curveFn = ease) {
  velocity = 0;
  const to = maxCam <= 0 ? maxCam / 2 : clamp(x, 0, maxCam);
  if (motion.matches || Math.abs(to - cam) < 2) { cam = to; glide = null; done?.(); return; }
  glide = { from: cam, to, at: performance.now(), ms, done, curveFn };
}
// Long way back to the first house: a soft fade instead of a rush past every door.
function goHome(ms, done) {
  cancelFade();
  if (motion.matches || cam < viewW * .8) { glideTo(0, ms, done); return; }
  glide = null; velocity = 0; stage.classList.add('fade');
  fadeTimer = setTimeout(() => { cam = 0; settle(); cancelFade(); done?.(); }, 800);
}
function cancelFade() { clearTimeout(fadeTimer); fadeTimer = 0; stage.classList.remove('fade'); }
function takeOver() { if (finale) finale.free = true; cancelFade(); glide = null; follow = null; pending = -1; velocity = 0; }
function moveCamera(now, dt) {
  if (follow !== null && !drag) {
    cam += (follow - viewW / 2 - cam) * (1 - Math.exp(-dt * 1.7)); settle();
  } else if (glide) {
    const g = glide, t = clamp((now - g.at) / g.ms, 0, 1);
    cam = g.from + (g.to - g.from) * g.curveFn(t);
    settle();
    if (t >= 1) { glide = null; g.done?.(); }
  } else if (!drag && Math.abs(velocity) > 4) {
    cam += velocity * dt; velocity *= Math.exp(-dt * 3.2);
    if (cam < 0 || cam > maxCam) velocity = 0;
    settle();
  }
}

/* ---------- lights ---------- */
function setMode(next, now = performance.now()) { if (next === mode) return; prevMode = mode; mode = next; modeAt = now; }
// Every pattern is a slow, smooth wave (about one cycle a second or less), never a hard flash.
function pattern(m, b, i, t) {
  if (m === 'chase') return .3 + .7 * (.5 + .5 * Math.cos((b.n / 5 - t * .9) * TAU));
  if (m === 'twinkle') return .45 + .55 * (.5 + .5 * Math.sin(t * (2.4 + (i % 7) * .35) + i * 2.4));
  if (m === 'fade') return .28 + .72 * (.5 + .5 * Math.sin(t * 1.5 + b.color * TAU / 5));
  return .84 + .16 * Math.sin(t * .9 + i * 1.7);
}
function level(b, i, now) {
  if (motion.matches) return .95;
  const t = now / 1000, k = clamp((now - modeAt) / 900, 0, 1), a = pattern(mode, b, i, t);
  return k >= 1 ? a : a * k + pattern(prevMode, b, i, t) * (1 - k);
}
const openness = (i, now) => noteOf[i] < 0 ? 0 : motion.matches ? 1 : clamp((now - litAt[i]) / 900, 0, 1);

/* ---------- drawing ---------- */
const flies = Array.from({ length: 16 }, (_, i) => ({ x: (i * 263) % STREET_W, y: 380 + (i * 47) % 150, p: i * 1.9 }));

function drawWindow(i, X, now) {
  const w = WINDOWS[i], o = openness(i, now), e = easeOut(o);
  const x = X(w.x - w.w / 2), y = Math.round(w.y * S), W = w.w * S, H = w.h * S, art = closed.get(i);
  ctx.save(); opening(ctx, w.kind, x, y, W, H); ctx.clip();
  if (o < 1) { ctx.fillStyle = '#43324a'; ctx.fillRect(x, y, W, H); }
  if (o > 0) {
    ctx.globalAlpha = Math.min(1, o * 1.8); ctx.drawImage(interior(i), x, y, W, H); ctx.globalAlpha = 1;
    if (w.kind === 'belfry') {
      const rung = now - (bellAt && now > bellAt ? bellAt : litAt[i]), swing = motion.matches ? 0 : Math.sin(rung / 520) * (.07 + .3 * Math.exp(-rung / 5200));
      ctx.save(); ctx.translate(X(BELL.x), BELL.y * S); ctx.scale(S, S); ctx.rotate(swing);
      ctx.beginPath(); ctx.moveTo(-23, 50); ctx.quadraticCurveTo(-15, 42, -14, 20); ctx.quadraticCurveTo(-11, 2, 0, 2); ctx.quadraticCurveTo(11, 2, 14, 20); ctx.quadraticCurveTo(15, 42, 23, 50); ctx.closePath(); ctx.fillStyle = '#c98f3e'; ctx.fill();
      line(ctx, [-20, 48, 20, 48], '#a56f2c', 4); line(ctx, [-7, 12, -9, 36], 'rgba(255,240,190,.6)', 3.4); dot(ctx, 0, 55, 5, '#8b5b28'); ctx.restore();
    }
  }
  if (o < 1 || ['capiz', 'wood', 'awning', 'blind', 'stall', 'gate'].includes(w.kind)) {
    if (w.kind === 'capiz' || w.kind === 'wood' || w.kind === 'gate') {
      const half = art.width / 2, slide = W / 2 * .93 * e;
      ctx.drawImage(art, 0, 0, half, art.height, x - slide, y, W / 2, H);
      ctx.drawImage(art, half, 0, half, art.height, x + W / 2 + slide, y, W / 2, H);
    } else if (w.kind === 'awning' || w.kind === 'blind' || w.kind === 'stall') ctx.drawImage(art, x, y - H * .93 * e, W, H);
    else { ctx.globalAlpha = 1 - e; ctx.drawImage(art, x, y, W, H); ctx.globalAlpha = 1; }
  }
  ctx.restore();
}

// Fireworks far behind the roofs: they open slowly and drift down, with no hard flash.
const ROCKET = 3400;
function launch(now) {
  const n = nextRocket++, x = [.24, .74, .5, .85, .36, .62][n % 6];
  rockets.push({ at: now, x: x * viewW, y: 62 + (n * 37) % 46, r: 38 + (n * 17) % 20, color: n % 5, arms: 14 + n % 3 * 2, turn: n * .7 });
}
function drawFireworks(now) {
  ctx.globalCompositeOperation = 'lighter';
  const put = (img, x, y, r, a) => { ctx.globalAlpha = clamp(a, 0, 1); ctx.drawImage(img, (x - r) * S, (y - r) * S, r * 2 * S, r * 2 * S); };
  for (let i = rockets.length - 1; i >= 0; i--) {
    const f = rockets[i], q = (now - f.at) / ROCKET; if (q >= 1) { rockets.splice(i, 1); continue; }
    if (q < .2) { const u = easeOut(q / .2); put(bulbHalos[f.color], f.x, f.y + 150 * (1 - u), 6, .8 * Math.min(1, q * 20)); continue; }
    const u = (q - .2) / .8, open = easeOut(u), fade = Math.min(1, u * 7) * Math.pow(1 - u, 1.3), fall = u * u * 16;
    put(haloSprites[f.color], f.x, f.y, f.r * 1.7, fade * .28);
    for (let k = 0; k < f.arms * 2; k++) { // long and short petals, each a spark with a fading tail
      const short = k % 2, a = f.turn + k * TAU / f.arms / 2, reach = f.r * (short ? .58 : 1) * (.88 + .12 * Math.sin(k * 5.3 + f.turn)), col = (f.color + short) % 5;
      const at = back => { const d = reach * Math.max(0, open - back * (1 - u * .4)), y = u * u * 18 * (1 - back); return [f.x + Math.cos(a) * d, f.y + Math.sin(a) * d + y]; };
      put(bulbHalos[col], ...at(0), short ? 4 : 5.2, fade * 1.5);
      for (const [back, size, dim] of [[0, 1.3, 1], [.1, 1.05, .7], [.2, .85, .45], [.3, .7, .25]]) put(bulbCores[col], ...at(back), size, fade * dim);
    }
  }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
}

function draw(now) {
  const camPx = Math.round(cam * S), X = x => Math.round(x * S) - camPx, t = now / 1000, still = motion.matches;
  const left = cam - 120, right = cam + viewW + 120;
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.drawImage(sky, 0, 0); ctx.drawImage(far, -Math.round(Math.max(0, cam) * .22 * S), 0);
  if (rockets.length) drawFireworks(now);
  tiles.forEach((el, i) => { const x = i * tilePx - camPx; if (x < cw && x + tilePx > 0) ctx.drawImage(el, x, 0); });

  const shown = []; WINDOWS.forEach((w, i) => { if (w.x + w.w > left && w.x - w.w < right) { shown.push(i); drawWindow(i, X, now); } });
  ctx.save(); ctx.translate(-camPx, 0); ctx.scale(S, S); drawLife(ctx, cam, cam + viewW, t, still); ctx.restore();

  // Night: a small dark layer with soft holes where light falls, stretched over the street.
  const d = darkCtx, k = dark.width / cw * S, ox = -camPx * dark.width / cw;
  d.globalCompositeOperation = 'source-over'; d.globalAlpha = 1; d.clearRect(0, 0, dark.width, dark.height);
  d.fillStyle = `rgba(24,20,58,${.64 - .44 * warmth})`; d.fillRect(0, 0, dark.width, dark.height);
  d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r, a) => { if (a <= 0) return; d.globalAlpha = Math.min(1, a); d.drawImage(holeSprite, x * k + ox - r * k, y * k - r * k, r * 2 * k, r * 2 * k); };
  WINDOWS.forEach((w, i) => {
    if (w.x < left - 160 || w.x > right + 160) return;
    const o = openness(i, now);
    if (o > 0) hole(w.x, w.y + w.h / 2, 120 + w.w * .55, easeOut(o));
    else hole(w.x, w.y + w.h / 2, w.w * .75, lit === 0 && i === 0 && !still ? .32 + .22 * Math.sin(t * 2) : .2);
  });
  vigil.forEach((v, i) => hole(v.x, v.y, v.r * (1.25 + (i === BELEN ? cradle * .75 : 0)), .85));
  for (const [x, y, r] of lifeLights()) if (x > left && x < right) hole(x, y, r, .6);
  ctx.imageSmoothingEnabled = true; ctx.drawImage(dark, 0, 0, cw, ch);

  // Light itself
  ctx.globalCompositeOperation = 'lighter';
  const spot = (img, x, y, r, a) => { ctx.globalAlpha = clamp(a, 0, 1); ctx.drawImage(img, x * S - camPx - r * S, y * S - r * S, r * 2 * S, r * 2 * S); };
  vigil.forEach((v, i) => { const more = i === BELEN ? cradle : 0; spot(warm, v.x, v.y, v.r * (1 + more * .85) * (still ? 1 : 1 + .04 * Math.sin(t * 1.3 + v.x)), v.a - more * .3); });
  for (const i of shown) {
    const w = WINDOWS[i], o = openness(i, now); if (!o) continue;
    const burst = still ? 0 : Math.max(0, 1 - (now - litAt[i]) / 1400), flick = still ? 0 : .025 * Math.sin(t * 5 + i) + .02 * Math.sin(t * 8.3 + i * 2);
    spot(warm, w.x, w.y + w.h / 2, w.w * (1.05 + burst * .35), o * (.2 + burst * .32 + flick));
    ctx.globalAlpha = o * .2; ctx.drawImage(warm, w.x * S - camPx - w.w * .7 * S, 520 * S, w.w * 1.4 * S, 100 * S);
  }
  const glowing = [];
  for (let i = 0; i < bulbs.length; i++) {
    const b = bulbs[i]; if (b.x < left + 100 || b.x > right - 100) continue;
    const o = openness(b.win, now); if (!o) continue;
    const a = o * level(b, i, now);
    spot(bulbHalos[b.color], b.x, b.y, 12, a); glowing.push(b, a);
  }
  parols.forEach((p, i) => {
    const o = openness(p.win, now); if (!o || p.x < left || p.x > right) return;
    const q = still ? 0 : t * .45 + i, a = Math.floor(q) % 5, f = q % 1;
    spot(haloSprites[a], p.x, p.y, p.r * 2.6, o * .42 * (1 - f)); spot(haloSprites[(a + 1) % 5], p.x, p.y, p.r * 2.6, o * .42 * f); spot(warm, p.x, p.y, p.r * 1.7, o * .3);
  });
  if (!still && warmth > .02) for (const f of flies) {
    const x = f.x + Math.sin(t * .3 + f.p) * 46, y = f.y + Math.sin(t * .47 + f.p * 2) * 26; if (x < left || x > right) continue;
    spot(warm, x, y, 7, warmth * (.35 + .35 * Math.sin(t * 1.1 + f.p)));
  }
  ctx.globalCompositeOperation = 'source-over';
  parols.forEach((p, i) => { // each parol again, over its own glow, so its colours stay clear
    const o = openness(p.win, now); if (!o || p.x < left || p.x > right) return;
    spot(stars[i], p.x, p.y, p.r * 2, o * .82);
  });
  for (let i = 0; i < glowing.length; i += 2) spot(bulbCores[glowing[i].color], glowing[i].x, glowing[i].y, 2.9, glowing[i + 1]);
  ctx.globalAlpha = 1;
  for (let i = floating.length - 1; i >= 0; i--) {
    const f = floating[i], q = (now - f.at) / 1900; if (q >= 1) { floating.splice(i, 1); continue; }
    ctx.save(); ctx.translate((f.x + Math.sin(q * 5) * 7) * S - camPx, (f.y - easeOut(q) * 62) * S); ctx.scale(S, S); ctx.rotate(-.12); ctx.globalAlpha = Math.min(1, q * 6) * (1 - q * q);
    oval(ctx, 0, 0, 5.4, 4, '#fff0c4', -.35); line(ctx, [4.6, -1.5, 4.6, -19], '#fff0c4', 1.8); ctx.beginPath(); ctx.moveTo(4.6, -19); ctx.quadraticCurveTo(12, -15, 10.5, -7); ctx.strokeStyle = '#fff0c4'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  }
  ctx.globalAlpha = 1;
}

let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!cw) return;
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  moveCamera(now, dt); runFinale(now);
  warmth += (lit / TOTAL - warmth) * (motion.matches ? 1 : 1 - Math.exp(-dt * 2.2));
  const bright = finale ? clamp((now - finale.at) / 1000 / (ROUND_SECONDS * ROUNDS), 0, 1) : blessed ? 1 : 0;
  cradle += (bright - cradle) * (1 - Math.exp(-dt * 1.6));
  const show = finale?.round >= 0 || (endingAt && now - endingAt < SHOW * 1000);
  if (show && !motion.matches && rockets.length < 3 && now - (rockets.at(-1)?.at ?? 0) > 1150) launch(now);
  draw(now);
}

/* ---------- playing ---------- */
let sayTimer = 0, backTimer = 0;
const REREAD = 4500;                        // how long a story shows once the closing message is up
function say(html, instant) {
  clearTimeout(sayTimer); clearTimeout(backTimer);
  if (instant || motion.matches) { story.innerHTML = html; story.classList.remove('out'); return; }
  story.classList.add('out');
  sayTimer = setTimeout(() => { story.innerHTML = html; story.classList.remove('out'); }, 170);
}
// Once the street is full, a story only visits: the closing message comes back after it.
function tell(html) {
  say(html);
  if (lit === TOTAL) backTimer = setTimeout(() => say(ENDING), REREAD);
}
function refresh() {
  const full = lit === TOTAL;
  count.textContent = lit ? `${lit} of ${TOTAL}` : '';
  [...garland.children].forEach((el, i) => el.classList.toggle('on', i < lit));
  nextBtn.textContent = full ? 'Play it again' : 'Light the next window';
  nextBtn.disabled = cascade > 0; allBtn.disabled = full || cascade > 0; againBtn.disabled = lit === 0;
  document.body.classList.toggle('playing', lit > 0);
}
function light(i, { quiet = false } = {}) {
  const now = performance.now(), w = WINDOWS[i];
  if (noteOf[i] < 0) {
    noteOf[i] = lit; litAt[i] = now; lit++;
    if (!motion.matches) floating.push({ x: w.x, y: w.y + 8, at: now });
    if (lit === TOTAL) { clearTimeout(finaleTimer); finaleTimer = setTimeout(startFinale, 2400); }
    playNote(noteOf[i], cascade ? SONG[noteOf[i]][1] * WALK_BEAT * .72 : .26);
  } else if (!finale) playNote(noteOf[i]);
  if (lit === TOTAL && litAt[i] === now) say(ENDING); // the last window: this message now stays until Start again
  else if (!quiet) tell(w.story);
  refresh();
}
function lightNext() {
  // A second press while still walking lights the waiting window straight away.
  if (pending >= 0) { const i = pending; pending = -1; if (noteOf[i] < 0) light(i); }
  const i = noteOf.indexOf(-1); if (i < 0) return;
  const x = WINDOWS[i].x - viewW / 2, far = Math.abs(clamp(x, 0, Math.max(0, maxCam)) - cam);
  pending = i;
  glideTo(x, clamp(380 + far * .9, 380, 1500), () => { if (pending === i) { pending = -1; if (noteOf[i] < 0) light(i); } });
}
function lightAll() {
  pending = -1; say('One by one, the whole street wakes up.');
  // Each window waits for its own note, so the street lights up in the rhythm of the song.
  let due = performance.now();
  if (!motion.matches) { glide = null; velocity = 0; follow = cam + viewW / 2; }
  const step = () => {
    const i = noteOf.indexOf(-1);
    if (i < 0) { cascade = 0; follow = null; refresh(); return; }
    if (follow !== null) follow = WINDOWS[i].x;
    due += SONG[lit][1] * WALK_BEAT * 1000;
    cascade = setTimeout(step, Math.max(0, due - performance.now()));
    light(i, { quiet: true });
  };
  cascade = 1; step();
}
function startFinale() {
  follow = null;
  finale = { at: performance.now() + LEAD_IN * 1000, round: -1, panning: false };
  playTune(LEAD_IN);
  // Walk back to the first house, then stroll the whole street while the tune plays.
  if (!motion.matches) goHome(LEAD_IN * 1000 - 100, () => { if (finale) { finale.panning = true; glideTo(WINDOWS[TOTAL - 1].x - viewW / 2, ROUND_SECONDS * ROUNDS * 1000 - 500, null, t => t < .06 ? t * t / .1128 : t > .94 ? 1 - (1 - t) * (1 - t) / .1128 : (t - .03) / .94); } });
}
function runFinale(now) {
  if (!finale) return;
  const t = (now - finale.at) / 1000, round = Math.floor(t / ROUND_SECONDS);
  if (t < 0 || round === finale.round) return;
  finale.round = round;
  if (!round) wake(); // the first fireworks go up, and nobody sleeps through those
  if (round < ROUNDS) setMode(['chase', 'twinkle', 'fade'][round], now);
  else { const free = finale.free; finale = null; setMode('steady', now); goToBelen(now, free); }
}
// The tune is over: from the family's window back to the belén, as the church bells ring.
function goToBelen(now, free) {
  const walk = !free && !drag, wait = motion.matches || !walk ? .3 : STROLL_BACK;
  endingAt = now; blessed = true;
  playBells(wait - .3); bellAt = now + (wait - .3) * 1000;
  if (walk) glideTo(vigil[BELEN].x - viewW / 2, STROLL_BACK * 1000);
}
function stopFinale() { clearTimeout(finaleTimer); finaleTimer = 0; finale = null; endingAt = 0; bellAt = 0; blessed = false; rockets.length = 0; stopTune(); setMode('steady'); }
function reset() {
  clearTimeout(cascade); cascade = 0; takeOver(); stopFinale(); sleep(); floating.length = 0;
  noteOf.fill(-1); lit = 0; say(INTRO); goHome(1100); refresh();
}

/* ---------- input ---------- */
function streetPoint(px, py) {
  const box = canvas.getBoundingClientRect(), u = STREET_H / box.height;
  return { u, x: cam + (px - box.left) * u, y: (py - box.top) * u };
}
// A window itself comes first, then whoever is standing in the street, then the space around a window.
function touched(px, py) {
  const { x, y } = streetPoint(px, py), on = WINDOWS.findIndex(w => Math.abs(x - w.x) <= w.w / 2 && y >= w.y && y <= w.y + w.h);
  if (on >= 0) return { window: on };
  const who = lifeAt(x, y, performance.now() / 1000, motion.matches);
  return who ? { who } : { window: windowAt(px, py) };
}
function windowAt(px, py) {
  const { u, x, y } = streetPoint(px, py);
  let best = -1, score = Infinity;
  WINDOWS.forEach((w, i) => {
    const pad = 10, hw = Math.max(w.w / 2 + pad, 24 * u), hh = Math.max(w.h / 2 + pad, 24 * u);
    const dx = Math.abs(x - w.x) / hw, dy = Math.abs(y - w.y - w.h / 2) / hh, s = Math.max(dx, dy);
    if (s <= 1 && s < score) { score = s; best = i; }
  });
  return best;
}
canvas.addEventListener('pointerdown', e => {
  if (drag || (e.pointerType === 'mouse' && e.button)) return;
  unlock(); canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastT: e.timeStamp, moved: false }; 
});
canvas.addEventListener('pointermove', e => {
  if (!drag) { if (e.pointerType === 'mouse') { const t = touched(e.clientX, e.clientY); canvas.style.cursor = t.who || t.window >= 0 ? 'pointer' : 'grab'; } return; }
  if (e.pointerId !== drag.id) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 9) { drag.moved = true; drag.lastX = e.clientX; drag.lastT = e.timeStamp; takeOver(); canvas.style.cursor = 'grabbing'; return; }
  if (!drag.moved) return;
  const u = STREET_H / canvas.clientHeight, dx = (drag.lastX - e.clientX) * u, dt = Math.max(1, e.timeStamp - drag.lastT) / 1000;
  cam += dx; settle(); velocity = velocity * .6 + clamp(dx / dt, -2600, 2600) * .4; drag.lastX = e.clientX; drag.lastT = e.timeStamp;
});
function release(e, cancelled) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (d.moved) { if (cancelled || e.timeStamp - d.lastT > 90 || motion.matches) velocity = 0; return; }
  if (cancelled) return;
  velocity = 0; unlock();
  const { who, window: i } = touched(e.clientX, e.clientY);
  if (who) { if (!cascade) { poke(who.name, performance.now() / 1000); if (!finale) playCall(who.name); tell(who.line); } return; }
  if (i < 0) return;
  if (pending >= 0) { pending = -1; glide = null; }
  if (!cascade) light(i);
}
canvas.addEventListener('pointerup', e => release(e, false));
canvas.addEventListener('pointercancel', e => release(e, true));
stage.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey) return; takeOver(); cam += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 24 : 1); settle(); }, { passive: false });
addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
  e.preventDefault(); const from = glide ? glide.to : cam; takeOver(); glideTo(from + (e.key === 'ArrowRight' ? 1 : -1) * Math.min(260, viewW * .6), 420, null, easeOut);
});
nextBtn.addEventListener('click', () => { unlock(); if (lit === TOTAL) { stopFinale(); startFinale(); } else lightNext(); });
allBtn.addEventListener('click', () => { unlock(); lightAll(); });
againBtn.addEventListener('click', () => { unlock(); reset(); });
soundBtn.addEventListener('click', () => { unlock(); sound = !sound; setSound(sound); soundBtn.textContent = sound ? 'Sound on' : 'Sound off'; });

/* ---------- start ---------- */
WINDOWS.forEach((_, i) => { const el = document.createElement('i'); el.style.setProperty('--c', `rgb(${BULB_COLORS[i % 5]})`); garland.append(el); });
refresh();
new ResizeObserver(resize).observe(stage);
resize();
requestAnimationFrame(now => { last = now; requestAnimationFrame(frame); document.body.classList.add('ready'); });

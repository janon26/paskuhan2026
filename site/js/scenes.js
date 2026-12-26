import { box, dot, oval, line, poly, curve, vgrad, glow, crucifix, parol, random, rr, TAU } from './draw.js';

const SKIN = ['#d79c70', '#c78a5e', '#b87a50', '#dfa97e'];
const HAIR = '#3a2723', GREY = '#d9d2cb';
const BULBS = ['#f0655a', '#ffd166', '#6cc08b', '#6fb3e0', '#f59ac0'];

// A person from the chest up. (x, y) is the centre of the head, s the scale.
function person(c, x, y, s, o = {}) {
  const skin = SKIN[o.skin ?? 0], hair = o.hair ?? HAIR, r = 11 * s, style = o.style ?? 'short';
  c.save(); c.translate(x, y);
  if (style === 'long') { rr(c, -r * 1.12, -r * .5, r * 2.24, r * 2.5, r * .9); c.fillStyle = hair; c.fill(); }
  c.beginPath(); c.moveTo(-r * 1.65, r * 5); c.bezierCurveTo(-r * 1.8, r * 1.9, -r * 1.2, r * 1.35, 0, r * 1.3);
  c.bezierCurveTo(r * 1.2, r * 1.35, r * 1.8, r * 1.9, r * 1.65, r * 5); c.closePath();
  c.fillStyle = o.shirt ?? '#e8877a'; c.fill();
  if (o.outfit) { c.save(); c.clip(); o.outfit(c, r); c.restore(); }
  box(c, -r * .32, r * .7, r * .64, r * .85, skin, r * .3);
  if (o.shawl) { c.beginPath(); c.moveTo(-r * 1.5, r * 2.6); c.quadraticCurveTo(-r * .9, r * 1.2, 0, r * 2.2); c.quadraticCurveTo(r * .9, r * 1.2, r * 1.5, r * 2.6); c.strokeStyle = o.shawl; c.lineWidth = r * .6; c.lineCap = 'round'; c.stroke(); }
  c.rotate(o.tilt ?? 0);
  if (style === 'bun') dot(c, 0, -r * 1.12, r * .46, hair);
  if (style === 'pig') { dot(c, -r * 1.12, -r * .1, r * .4, hair); dot(c, r * 1.12, -r * .1, r * .4, hair); }
  dot(c, -r * .98, r * .1, r * .2, skin); dot(c, r * .98, r * .1, r * .2, skin);
  dot(c, 0, 0, r, skin);
  c.beginPath(); c.arc(0, 0, r * 1.04, Math.PI * 1.02, -Math.PI * .02);
  if (style === 'short' || style === 'kid') c.bezierCurveTo(r * .7, -r * .55, -r * .3, -r * .2, -r * 1.03, -r * .05);
  else { c.quadraticCurveTo(r * .75, -r * .55, 0, -r * .6); c.quadraticCurveTo(-r * .75, -r * .55, -r * 1.03, -r * .05); }
  c.closePath(); c.fillStyle = hair; c.fill();
  o.top?.(c, r, hair);
  const lx = (o.look ?? 0) * r * .22, ey = r * (o.bow ? .34 : .18);
  c.strokeStyle = '#4a2c25'; c.lineWidth = Math.max(.9, r * .1); c.lineCap = 'round';
  if (o.yuck) yuck(c, r, lx, o.yuck);
  else for (const s2 of [-1, 1]) {
    c.beginPath();
    if (o.asleep || o.bow) c.arc(lx + s2 * r * .4, ey - r * .08, r * .17, .2, Math.PI - .2);
    else c.arc(lx + s2 * r * .4, ey + r * .08, r * .17, Math.PI + .2, -.2);
    c.stroke();
    dot(c, lx + s2 * r * .6, ey + r * .34, r * .17, 'rgba(236,104,88,.32)');
  }
  if (o.yuck) { /* drawn above */ }
  else if (o.belt) { oval(c, lx, r * .56, r * .29, r * .33, '#7c3230'); oval(c, lx, r * .73, r * .17, r * .12, '#e58a7c'); }
  else if (o.sing) oval(c, lx, r * .58, r * .15, r * .2, '#7c3230');
  else if (o.grin) { c.beginPath(); c.arc(lx, r * .44, r * .3, 0, Math.PI); c.closePath(); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = r * .07; c.stroke(); }
  else { c.beginPath(); c.arc(lx, r * .42, r * .22, .25, Math.PI - .25); c.stroke(); }
  if (o.glasses) {
    c.lineWidth = r * (o.frames ? .11 : .08); if (o.frames) c.strokeStyle = o.frames;
    for (const s2 of [-1, 1]) { c.beginPath(); c.arc(lx + s2 * r * .4, ey, r * .29, 0, TAU); if (o.frames) { c.fillStyle = 'rgba(255,255,255,.2)'; c.fill(); } c.stroke(); }
    if (o.frames) line(c, [lx - r * .11, ey, lx + r * .11, ey], o.frames, r * .1);
  }
  c.restore();
}
// "It tastes funny": eyes squeezed shut, then either a wobbly mouth or a tongue hanging out.
function yuck(c, r, x, kind) {
  const ink = '#4a2c25', w = r * .11;
  for (const q of [-1, 1]) {
    line(c, [x + q * r * .6, r * .0, x + q * r * .27, r * .16, x + q * r * .6, r * .32], ink, w);            // > <
    line(c, [x + q * r * .62, -r * .2, x + q * r * .24, -r * .05], ink, w * .9);                             // brows pulled in
    dot(c, x + q * r * .68, r * .52, r * .17, 'rgba(236,104,88,.4)');
  }
  for (const q of [-1, 1]) line(c, [x + q * r * .06, r * .05, x + q * r * .05, r * .17], 'rgba(74,44,37,.55)', w * .6); // wrinkled nose
  if (kind === 'tongue') {
    c.beginPath(); c.moveTo(x - r * .34, r * .62); c.quadraticCurveTo(x, r * .36, x + r * .34, r * .62); c.quadraticCurveTo(x, r * .74, x - r * .34, r * .62); c.fillStyle = '#7c3230'; c.fill();
    c.beginPath(); c.moveTo(x - r * .19, r * .58); c.lineTo(x - r * .2, r * .92); c.quadraticCurveTo(x, r * 1.2, x + r * .2, r * .92); c.lineTo(x + r * .19, r * .58); c.closePath(); c.fillStyle = '#ee7f8a'; c.fill();
    line(c, [x, r * .64, x, r * .9], '#cf5f6e', w * .7);
  } else {
    c.beginPath(); c.moveTo(x - r * .36, r * .68); c.quadraticCurveTo(x - r * .24, r * .5, x - r * .12, r * .65); c.quadraticCurveTo(x, r * .8, x + r * .12, r * .63); c.quadraticCurveTo(x + r * .24, r * .48, x + r * .36, r * .66); c.strokeStyle = ink; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  }
}
function arm(c, x1, y1, x2, y2, shirt, skin = 0, w = 7) {
  const mx = x1 + (x2 - x1) * .45, my = y1 + (y2 - y1) * .45;
  line(c, [x1, y1, x2, y2], SKIN[skin], w * .78);
  line(c, [x1, y1, mx, my], shirt, w);
  dot(c, x2, y2, w * .56, SKIN[skin]);
}
function room(c, w, h, a = '#ffe3a8', b = '#f2ad62') {
  c.fillStyle = vgrad(c, 0, h, a, b); c.fillRect(0, 0, w, h);
  glow(c, w / 2, h * .25, w * .8, '255,247,214', .75);
}
function table(c, w, h, y, col = '#c4574c') {
  c.fillStyle = col; c.fillRect(-2, y, w + 4, h - y);
  c.fillStyle = 'rgba(255,244,214,.38)'; c.fillRect(-2, y, w + 4, 2.5);
  for (let x = 6; x < w; x += 14) dot(c, x, y + 8, 1.5, 'rgba(255,240,205,.4)');
}
function candle(c, x, y, h = 16) {
  box(c, x - 2.5, y - h, 5, h, '#fff6e0', 1.5);
  glow(c, x, y - h - 5, 20, '255,226,138', .9);
  oval(c, x, y - h - 5, 2.3, 4.6, '#ffb52e'); oval(c, x, y - h - 4, 1.2, 2.6, '#fff8dc');
}
function plate(c, x, y, r = 14) { oval(c, x, y, r, r * .3, '#fffaf0'); oval(c, x, y - .5, r * .72, r * .19, '#eadcc8'); }
function leaf(c, x, y, r = 18) { oval(c, x, y, r, r * .28, '#5f9a5b'); line(c, [x - r * .9, y, x + r * .9, y], '#86b877', 1); }
function steam(c, x, y, n = 3) {
  for (let i = 0; i < n; i++) { const q = x + (i - (n - 1) / 2) * 9;
    c.beginPath(); c.moveTo(q, y); c.bezierCurveTo(q - 7, y - 9, q + 7, y - 16, q, y - 26);
    c.strokeStyle = 'rgba(255,255,255,.62)'; c.lineWidth = 3; c.lineCap = 'round'; c.stroke(); }
}
function bulbs(c, pts) { pts.forEach(([x, y], i) => { dot(c, x, y, 4.4, 'rgba(255,240,190,.35)'); dot(c, x, y, 2.2, BULBS[i % 5]); }); }
function lechon(c, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  line(c, [-66, 0, 66, 0], '#8b6440', 3.5);
  oval(c, 0, 0, 42, 14.5, '#a94a22'); oval(c, -2, -4, 36, 8, '#cf6e30'); oval(c, -8, -8, 20, 2.6, 'rgba(255,214,140,.75)');
  dot(c, 41, -2, 10.5, '#b95427'); oval(c, 52, 0, 5, 5.4, '#a94a22');
  poly(c, [36, -10, 33, -20, 43, -11], '#8f3c1c');
  curve(c, 42, -5, 44, -7.5, 47, -5, '#4d2012', 1.5);
  for (const q of [-28, -18, 18, 28]) line(c, [q, 9, q - 4, 18], '#983f1e', 5);
  curve(c, -41, -2, -49, -8, -46, -13, '#983f1e', 2);
  c.restore();
}
function coals(c, x, y, w) {
  oval(c, x, y, w / 2, 5, '#4b2a28');
  for (let i = 0; i < w / 7; i++) dot(c, x - w / 2 + 5 + i * 7, y - (i % 2) * 2, 3.2, ['#ff7b39', '#d84a2b', '#ffb14d'][i % 3]);
  glow(c, x, y, w * .5, '255,130,60', .4);
}
const queso = (c, x, y, r, cut) => {
  dot(c, x, y, r, '#d23b35'); oval(c, x - r * .3, y - r * .45, r * .32, r * .18, 'rgba(255,220,200,.6)', -.5);
  if (cut) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, -.95, .35); c.closePath(); c.fillStyle = '#ffd35f'; c.fill(); }
};
const hamon = (c, x, y, s) => {
  oval(c, x, y, 21 * s, 13 * s, '#b9552f'); oval(c, x - 2 * s, y - 3 * s, 16 * s, 7 * s, '#d8783f');
  oval(c, x + 15 * s, y, 6 * s, 11 * s, '#f3a08e'); oval(c, x + 15 * s, y, 2 * s, 3.5 * s, '#fff0dd');
  for (let i = -2; i < 2; i++) dot(c, x + i * 7 * s, y - 4 * s, 1.1 * s, '#6d2c1a');
};
const pancit = (c, x, y, r) => {
  plate(c, x, y, r); oval(c, x, y - r * .22, r * .8, r * .3, '#e9b95a');
  for (let i = -3; i <= 3; i++) curve(c, x + i * r * .2 - 5, y - r * .1, x + i * r * .2, y - r * .62, x + i * r * .2 + 5, y - r * .1, i % 2 ? '#f7d88a' : '#d99b3e', 1.4);
  for (let i = 0; i < 5; i++) dot(c, x - r * .5 + i * r * .25, y - r * .35 + (i % 2) * 2, 1.7, i % 2 ? '#6da85d' : '#ef7d3c');
};
const lumpia = (c, x, y, n = 5) => {
  plate(c, x, y, 18); for (let i = 0; i < n; i++) box(c, x - 13 + i * 5, y - 6 - (i % 2) * 2, 4.4, 9, i % 2 ? '#d9963f' : '#c67f30', 2.2);
};
const jug = (c, x, y, col) => { box(c, x - 9, y - 26, 18, 27, col, 6); box(c, x - 7, y - 31, 14, 7, col, 3); curve(c, x + 8, y - 22, x + 18, y - 14, x + 8, y - 6, col, 3); };
const mug = (c, x, y) => { box(c, x - 5, y - 9, 10, 10, '#fff7e8', 2.5); oval(c, x, y - 8.5, 4.2, 1.4, '#6d3a22'); curve(c, x + 5, y - 7, x + 10, y - 4, x + 5, y - 1.5, '#fff7e8', 1.8); };
const bilao = (c, x, y, r) => { oval(c, x, y, r, r * .32, '#b98a50'); leaf(c, x, y - 1, r * .86); };

// The family at the last window, left to right.
const BLACK = '#211b20';
const locks = (c, r, hair) => { for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * r * .9, -r * .45); c.bezierCurveTo(q * r * 1.35, r * .4, q * r * 1.3, r * 1.5, q * r * 1.12, r * 2.5); c.bezierCurveTo(q * r * .8, r * 1.8, q * r * 1.02, r * .7, q * r * .9, -r * .45); c.fillStyle = hair; c.fill(); } };
// Fuller hair on top, and a parting that shows the forehead.
const dome = (c, r, hair, sweep) => { c.beginPath(); c.ellipse(0, -r * .1, r * 1.12, r * 1.16, 0, Math.PI, 0); if (sweep) { c.quadraticCurveTo(r * .95, -r * .5, r * .55, -r * .62); c.bezierCurveTo(r * .1, -r * .35, -r * .6, -r * .5, -r * 1.12, -r * .1); } else c.lineTo(-r * 1.12, -r * .1); c.closePath(); c.fillStyle = hair; c.fill(); };
const part = (c, r, skin, x = 0) => { c.beginPath(); c.moveTo(-r * .8, -r * .25); c.quadraticCurveTo(x - r * .45, -r * .5, x, -r * .88); c.quadraticCurveTo(x + r * .45, -r * .5, r * .8, -r * .25); c.closePath(); c.fillStyle = SKIN[skin]; c.fill(); };
const FAMILY = [
  { shirt: '#f1e8dc', hair: BLACK, glasses: true, frames: '#6b5148', grin: true,
    outfit: (c, r) => { c.fillStyle = '#2a262c'; c.fillRect(-r * 2, r, r * 4, r * 1.15); c.fillStyle = '#85747a'; c.fillRect(-r * 2, r * 2.15, r * 4, r * .75); },
    top: (c, r, hair) => { dome(c, r, hair); for (let i = -2; i <= 2; i++) oval(c, i * r * .42, -r * .2, r * .29, r * .24, hair, .3); } },
  { shirt: '#fffaf2', hair: BLACK, style: 'long', skin: 3, glasses: true, frames: '#2b2430', top: (c, r, hair) => { part(c, r, 3, r * .1); locks(c, r, hair); },
    outfit: (c, r) => { poly(c, [-r * .55, r * 1.2, r * .55, r * 1.2, 0, r * 2.15], SKIN[3]); for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * r * .62, r * 1.2); c.lineTo(q * r * 1.25, r * 1.9); for (let k = 0; k < 4; k++) { const x = 1.25 - k * .3, y = 1.9 + k * .42; c.quadraticCurveTo(q * r * (x + .05), r * (y + .42), q * r * (x - .3), r * (y + .42)); } c.lineTo(0, r * 2.15); c.closePath(); c.fillStyle = '#fffdf8'; c.fill(); c.strokeStyle = '#d8c6b6'; c.lineWidth = r * .09; c.stroke(); line(c, [q * r * .55, r * 1.75, q * r * .8, r * 2.45], '#e6d8ca', r * .07); } line(c, [-r * 1.3, r * 1.5, -r * 1.35, r * 5], '#f3a9b5', r * .42); } },
  { shirt: '#29252b', hair: BLACK, skin: 1,
    outfit: (c, r) => { c.beginPath(); c.moveTo(-r * .62, r * 1.3); c.quadraticCurveTo(-r * .3, r * 2.7, 0, r * 2.9); c.quadraticCurveTo(r * .3, r * 2.7, r * .62, r * 1.3); c.strokeStyle = '#e9b949'; c.lineWidth = r * .15; c.stroke(); dot(c, 0, r * 2.35, r * .17, '#f3cd68'); oval(c, 0, r * 3.1, r * .2, r * .3, '#f3cd68'); } },
  { shirt: '#fbf6ee', hair: '#6a4030', style: 'long', skin: 3, glasses: true, frames: '#f4efec', grin: true,
    outfit: (c, r) => curve(c, -r * .55, r * 1.4, 0, r * 1.95, r * .55, r * 1.4, '#e0d5c8', r * .12),
    top: (c, r, hair) => { part(c, r, 3, -r * .3); for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * r * .6, -r * .8); c.quadraticCurveTo(q * r * 1.4, r * .2, q * r * 1.08, r * 1.65); c.quadraticCurveTo(q * r * .85, r * .9, q * r * .95, -r * .1); c.closePath(); c.fillStyle = hair; c.fill(); } } },
  { shirt: '#fffaf2', hair: BLACK, style: 'long', glasses: true, frames: '#a597c4', tilt: -.1, top: (c, r, hair) => { part(c, r, 0, -r * .1); locks(c, r, hair); },
    outfit: (c, r) => { box(c, -r * .85, r * 1.75, r * 1.7, r * 4, '#3a3338', r * .2); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (y || (x % 3 === 0)) dot(c, r * (-.6 + x * .4), r * (2.05 + y * .42), r * .12, (x + y) % 3 ? '#f5ead8' : ['#e8705f', '#f0bd55'][y % 2]); poly(c, [-r * .5, r * 1.7, r * .5, r * 1.7, 0, r * 2.4], '#fffaf2'); curve(c, -r * .5, r * 1.35, 0, r * 2.1, r * .5, r * 1.35, '#d8485a', r * .16); } },
  { shirt: '#f0e6d6', hair: BLACK, grin: true,
    outfit: (c, r) => { poly(c, [-r * .3, r * 1.25, r * .3, r * 1.25, 0, r * 2.2], SKIN[0]); for (const q of [-1, 1]) line(c, [q * r * .62, r * 1.4, q * r * .1, r * 2.2], '#fffaf0', r * .3); dot(c, r * .75, r * 2.45, r * .11, '#6b5148'); },
    top: (c, r, hair) => { dome(c, r, hair, true); } },
];
function bouquet(c, x, y) {
  poly(c, [x - 13, y - 8, x + 13, y - 8, x + 4, y + 13, x - 4, y + 13], '#c9b8e6'); poly(c, [x - 13, y - 8, x - 4, y - 8, x + 1, y + 13, x - 4, y + 13], '#ddd0f2');
  oval(c, x, y - 8, 13, 7, '#f7f1ee');
  [[-8, -8, '#f3907f'], [-3, -12, '#f7c1a8'], [4, -12, '#f08aa0'], [9, -8, '#f8dda0'], [-4, -5, '#f6b7a0'], [5, -5, '#f3907f'], [0, -8.5, '#e283c8']].forEach(([a, b, col]) => { dot(c, x + a, y + b, 3.3, col); dot(c, x + a, y + b, 1.2, 'rgba(255,255,255,.55)'); });
  line(c, [x - 4, y + 7, x + 4, y + 7], '#a48fd0', 2);
}

// A strip of salmon belly: orange flesh with white lines of fat, a pale rich edge, silver skin below.
function salmonBelly(c, x, y, s, rot, bite = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  if (bite) for (const [q, v] of [[18, -5], [16, 0], [18, 5]]) { c.beginPath(); c.rect(-30, -20, 60, 40); c.arc(bite * q, v, 4.2, 0, TAU); c.clip('evenodd'); } // a mouthful gone
  const strip = (top, low) => { c.beginPath(); c.moveTo(-18, -4 + top); c.quadraticCurveTo(-2, -9.5 + top, 13, -5.5 + top); c.quadraticCurveTo(18, -3.5, 19.5, 1); c.quadraticCurveTo(10, 5 + low, -4, 5 + low); c.quadraticCurveTo(-14, 5 + low, -18.5, 2 + low); c.closePath(); };
  strip(0, 3); c.fillStyle = '#8494a3'; c.fill();                                   // skin
  strip(0, 1.4); c.fillStyle = '#ffe3d0'; c.fill();                                 // the fat under it
  strip(0, 0); c.fillStyle = '#fb8250'; c.fill(); c.save(); c.clip();
  curve(c, -19, 3.8, 0, 7, 20, 1.6, '#ffc3a2', 3);
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 5.4 + 3, -10); c.quadraticCurveTo(i * 5.4 - 3.4, -2, i * 5.4 + 1.6, 6); c.strokeStyle = '#ffeadb'; c.lineWidth = 1.35; c.stroke(); }
  c.restore(); c.restore();
}

// A red ang pao with a gold seal. Open ones have the flap up, behind whatever is going in.
function angPao(c, x, y, w, h, open) {
  box(c, x - w / 2, y - h / 2, w, h, '#a82a2c', 2); box(c, x - w / 2, y - h / 2, w, h - 1, '#d93a35', 2);
  if (open) curve(c, x - w / 2 + 1, y - h / 2 + .6, x, y - h / 2 + 4, x + w / 2 - 1, y - h / 2 + .6, '#f3cd68', 1.3);
  else curve(c, x - w / 2 + 1, y - h / 2 + 2, x, y - h * .16, x + w / 2 - 1, y - h / 2 + 2, '#f3cd68', 1);
  const r = w * .23, q = y + h * .12;
  dot(c, x, q, r, '#f3cd68'); dot(c, x, q, r * .74, '#d93a35'); poly(c, [x, q - r * .55, x + r * .55, q, x, q + r * .55, x - r * .55, q], '#f3cd68');
}
// A crisp violet hundred, standing on its short side.
function peso(c, x, y, w, h) {
  box(c, x - w / 2, y - h / 2, w, h, '#8f78b8', 1); box(c, x - w / 2 + 1.2, y - h / 2 + 1.2, w - 2.4, h - 2.4, '#cbb9e6', .6);
  oval(c, x, y, w * .27, h * .19, '#a48fd0'); c.save(); c.translate(x + w * .22, y - h * .3); c.rotate(Math.PI / 2);
  c.font = '700 5px "Trebuchet MS", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5f4a8c'; c.fillText('100', 0, 0); c.restore();
}

// The TV, paused on a line of the song the street is playing. The gold part has been sung.
function karaoke(c, x, y, w, h) {
  box(c, x + w / 2 - 9, y + h, 18, 13, '#2b2532', 1);
  glow(c, x + w / 2, y + h / 2, w * .75, '190,205,255', .6);
  box(c, x, y, w, h, '#2b2532', 4);
  c.save(); rr(c, x + 3, y + 3, w - 6, h - 6, 2); c.clip();
  c.fillStyle = vgrad(c, y, y + h, '#27356f', '#5d5aa0', '#c98aa5'); c.fillRect(x, y, w, h);
  for (const [a, b] of [[9, 8], [22, 6], [37, 9], [52, 6], [65, 9]]) dot(c, x + a, y + b, .8, '#fff3cf');
  poly(c, [x, y + h, x, y + 38, x + 16, y + 32, x + 34, y + 39, x + 54, y + 31, x + w, y + 39, x + w, y + h], '#3c3a70');
  c.font = '700 9px "Trebuchet MS", "Avenir Next", Roboto, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round';
  for (const [text, dy, col] of [['We wish you a', 21, '#ffd45e'], ['Merry Christmas', 33, '#ffffff']]) {
    c.strokeStyle = '#1d2350'; c.lineWidth = 2.2; c.strokeText(text, x + w / 2, y + dy, w - 9);
    c.fillStyle = col; c.fillText(text, x + w / 2, y + dy, w - 9);
  }
  c.restore();
}

// Pocho, stretched out along the ledge. His coat is smooth underneath, with long fine hairs combed one way.
const HAIRS = ['rgba(26,19,18,.3)', 'rgba(70,50,41,.34)', 'rgba(84,61,49,.3)', 'rgba(98,72,58,.26)', 'rgba(58,42,35,.36)']; // close to the coat, so they blend into a sheen
function hair(c, q, x, y, a, len, col, w = .5) { // one strand, thin at the tip
  const b = (q() - .5) * .5, mx = x + Math.cos(a + b) * len * .5, my = y + Math.sin(a + b) * len * .5, tx = x + Math.cos(a) * len, ty = y + Math.sin(a) * len, nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2;
  c.beginPath(); c.moveTo(x + nx, y + ny); c.quadraticCurveTo(mx + nx, my + ny, tx, ty); c.quadraticCurveTo(mx - nx, my - ny, x - nx, y - ny); c.closePath(); c.fillStyle = col; c.fill();
}
// A smooth oval with a wispy edge. flow is the way the hair is combed.
function coatOval(c, q, x, y, rx, ry, fill, flow, len, n, rot = 0) {
  oval(c, x, y, rx, ry, fill, rot);
  const put = (k, a) => { const u = Math.cos(a) * rx * k, v = Math.sin(a) * ry * k; return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot)]; };
  for (let i = 0; i < n; i++) { // the edge: strands lie along the flow and only lift a little
    const a = i / n * TAU + q() * .1, out = Math.atan2(Math.sin(a) / ry, Math.cos(a) / rx) + rot, d = Math.atan2(Math.sin(out - flow), Math.cos(out - flow));
    if (Math.abs(d) < 2.2) hair(c, q, ...put(.95, a), flow + Math.max(-.5, Math.min(.5, d)) * (.3 + q() * .5), len * (.35 + q() * .45), fill + 'b0', .6);
  }
  c.save(); c.translate(x + rx * .1, y - ry * .1); c.rotate(rot); c.scale(1, ry / rx); glow(c, 0, 0, rx * .85, '92,66,52', .38); c.restore(); // a soft brown sheen
  for (let i = 0; i < n * 1.2; i++) hair(c, q, ...put(Math.sqrt(q()) * .86, q() * TAU), flow + (q() - .5) * .3, len * (.8 + q()), HAIRS[Math.floor(q() * 5)], .6);
}
function ledgeCat(c) {
  const coat = '#2c2220', soft = '#412f28', face = '#1d181a';
  oval(c, 52, 83, 38, 2.4, 'rgba(70,35,30,.35)');
  const q = random(26);
  coatOval(c, q, 59, 67.5, 28.5, 14.6, coat, .22, 6.5, 230, .03);
  coatOval(c, q, 73, 69.5, 14.5, 12, '#30241f', .6, 6.5, 130); // haunch
  const tail = t => [86 - 34 * t * t - 2 * t, 73 + 22 * t - 8 * t * t], wide = t => 5.4 + 4 * Math.sin(Math.min(1, t * 1.1) * 2.5); // a great plume, wrapped to the front
  const along = t => Math.atan2(22 - 16 * t, -68 * t - 2);
  for (const [grow, col] of [[.5, soft], [0, '#30241f']]) for (let i = 0; i <= 30; i++) { const [x, y] = tail(i / 30); dot(c, x, y, wide(i / 30) + grow, col); }
  for (const [t, a] of [[.3, .3], [.6, .36], [.88, .3]]) glow(c, ...tail(t), 9, '96,70,56', a);
  for (let i = 0; i < 620; i++) { // hairs sweep to the tip and fan out at the sides
    const t = q() * 1.08 - .08, side = q() * 2 - 1, [x, y] = tail(t), a = along(t), r = wide(t) * side * .97, edge = Math.abs(side) > .8;
    hair(c, q, x - Math.sin(a) * r, y + Math.cos(a) * r, a + side * (.24 + q() * .2), edge ? 3 + q() * 4 : 5.5 + q() * 5.5, edge ? '#30241fb0' : HAIRS[Math.floor(q() * 5)], edge ? .6 : .65);
  }
  for (let i = 0; i < 90; i++) { const [x, y] = tail(1), a = along(1) + (q() - .5) * 2.3, r = wide(1) * .8; hair(c, q, x + Math.cos(a) * r, y + Math.sin(a) * r, a * .5 + along(1) * .5, 2.5 + q() * 3.5, '#30241fb0', .6); }
  const limb = (x1, y1, x2, y2, w1, w2, n) => { // smooth and tapered, with short hairs lying towards the paw
    const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a);
    poly(c, [x1 + nx * w1, y1 + ny * w1, x2 + nx * w2, y2 + ny * w2, x2 - nx * w2, y2 - ny * w2, x1 - nx * w1, y1 - ny * w1], coat); dot(c, x1, y1, w1, coat); dot(c, x2, y2, w2, coat);
    for (let i = 0; i < n; i++) { const t = q() * .96 - .08, side = q() * 2 - 1, w = (w1 + (w2 - w1) * t) * side * .96, edge = Math.abs(side) > .75; hair(c, q, x1 + (x2 - x1) * t + nx * w, y1 + (y2 - y1) * t + ny * w, a + side * .22, edge ? 1.8 + q() * 2 : 3 + q() * 3, edge ? coat + 'b0' : HAIRS[Math.floor(q() * 5)], edge ? .45 : .55); }
  };
  limb(27, 74, 13.5, 48, 6, 4.2, 170); // one arm up on the frame
  oval(c, 11.6, 46, 4, 5.2, soft, .2); for (const y of [43.4, 46, 48.6]) line(c, [8.6, y, 11, y + .2], face, .9);
  limb(40, 77, 33.8, 87, 5.2, 4.2, 110); // the other hangs down
  oval(c, 33.6, 89, 4.4, 3.6, soft); for (const x of [31.8, 34.4]) line(c, [x, 89.6, x, 91.6], face, .9);
  c.save(); c.translate(33, 61); c.rotate(-.08);
  coatOval(c, q, 1, 11, 8.5, 6.2, '#352722', Math.PI / 2, 4, 90); // chest fluff, only under the chin
  for (const q of [-1, 1]) { poly(c, [q * 13.4, -2, q * 12.2, -16, q * 3, -9], coat); line(c, [q * 12.6, -7, q * 12, -15.4, q * 6.4, -10.6], coat, 1.8); poly(c, [q * 11, -7, q * 11, -12.8, q * 6.8, -9.2], soft); }
  oval(c, 0, .4, 13.6, 11.2, coat); for (const q of [-1, 1]) poly(c, [q * 13, 1, q * 14.6, 5.4, q * 12, 5.2, q * 12, 8.4, q * 7, 9], coat); c.beginPath(); c.ellipse(0, .4, 13.4, 11.2, 0, .12 * Math.PI, .88 * Math.PI); c.strokeStyle = '#49362d'; c.lineWidth = .6; c.stroke(); // smooth sides, two small cheek tufts
  oval(c, 0, 1.4, 10.6, 8.8, face);
  for (const q of [-1, 1]) {
    dot(c, q * 5.6, -.4, 3.7, '#8a5a1c'); dot(c, q * 5.6, -.4, 3.3, '#eab03a'); dot(c, q * 5.6, -.4, 2.35, '#171215'); dot(c, q * 5.6 + .9, -1.4, .95, '#fffbe8');
    for (const d of [-1, 1.4]) line(c, [q * 5, 6 + d * .6, q * 16.5, 5.6 + d * 1.9], 'rgba(255,240,220,.6)', .5);
  }
  oval(c, -1.9, 6.2, 2.8, 2.2, '#352a2a'); oval(c, 1.9, 6.2, 2.8, 2.2, '#352a2a'); poly(c, [-1.8, 3.2, 1.8, 3.2, 0, 5.3], '#0d0a0c'); line(c, [-.9, 3.3, .7, 3.3], '#75656a', .6);
  curve(c, 0, 5.2, -.4, 7.6, -2.6, 7, '#0d0a0c', .8); curve(c, 0, 5.2, .4, 7.6, 2.6, 7, '#0d0a0c', .8);
  c.restore();
}

const SCENES = [
  (c, w, h) => { // Lola lights the first candle
    room(c, w, h); crucifix(c, 25, 7, 36);
    table(c, w, h, 78, '#a9685c'); candle(c, 25, 78, 19);
    person(c, 64, 46, 1.05, { style: 'bun', hair: GREY, shirt: '#8c9fc4', shawl: '#f3e7d3', look: -1, glasses: true });
    arm(c, 54, 76, 35, 61, '#8c9fc4');
  },
  (c, w, h) => { // Lolo untangles the lights
    room(c, w, h, '#ffe0a0', '#e9a25d');
    person(c, 46, 34, 1.08, { hair: GREY, shirt: '#78a08c', skin: 1, glasses: true, bow: true });
    c.beginPath(); c.moveTo(4, 84);
    c.bezierCurveTo(20, 48, 38, 96, 46, 68); c.bezierCurveTo(56, 48, 24, 58, 40, 80); c.bezierCurveTo(60, 100, 70, 50, 88, 82);
    c.strokeStyle = '#3f6b4e'; c.lineWidth = 1.8; c.stroke();
    bulbs(c, [[12, 72], [25, 73], [39, 80], [47, 63], [35, 63], [62, 81], [80, 73]]);
    dot(c, 70, 72, 3.6, '#7f7a78');
    arm(c, 30, 62, 28, 78, '#78a08c', 1); arm(c, 62, 62, 63, 72, '#78a08c', 1);
  },
  (c, w, h) => { // Ate hangs the parol
    room(c, w, h); c.save(); c.translate(65, 34); c.rotate(.26); line(c, [0, -40, 0, -20], '#8a5a3a', 1.2); parol(c, 0, 0, 19, 'handmade'); c.restore();
    person(c, 32, 56, 1.05, { style: 'long', shirt: '#f0a35c', look: 1 });
    arm(c, 44, 78, 56, 54, '#f0a35c');
  },
  (c, w, h) => { // Ninong fills the ang pao
    room(c, w, h); person(c, 32, 33, 1.08, { shirt: '#7f9fc4', skin: 1, look: 1, glasses: true });
    table(c, w, h, 83, '#6f9580');
    c.save(); c.translate(65, 62); c.rotate(.1); peso(c, 0, -14, 15, 27); angPao(c, 0, 5, 23, 31, true); c.restore();
    arm(c, 44, 60, 60, 38, '#7f9fc4', 1, 6.5); arm(c, 22, 66, 53, 74, '#7f9fc4', 1, 6.5);
    for (const [x, y, a] of [[14, 87, -.35], [27, 89, -.1], [40, 90, .14]]) { c.save(); c.translate(x, y); c.rotate(a); angPao(c, 0, 0, 14, 19); c.restore(); }
  },
  (c, w, h) => { // Bunso and the singing lights
    room(c, w, h, '#ffe6ad', '#eea763');
    c.beginPath(); c.moveTo(0, 12); c.quadraticCurveTo(24, 30, 46, 14); c.quadraticCurveTo(70, 30, 92, 12); c.strokeStyle = '#3f6b4e'; c.lineWidth = 1.6; c.stroke();
    bulbs(c, [[8, 17], [21, 22], [34, 20], [46, 15], [58, 20], [71, 22], [84, 17]]);
    person(c, 38, 52, 1.1, { style: 'kid', shirt: '#e2685d', look: 1 });
    box(c, 58, 70, 26, 17, '#4d8a65', 4); dot(c, 71, 78, 4.4, '#f6d15f');
    curve(c, 82, 72, 90, 44, 84, 18, '#3f6b4e', 1.4);
    arm(c, 48, 82, 69, 77, '#e2685d');
  },
  (c, w, h) => { // Nanay counts the plates
    room(c, w, h); person(c, 34, 42, 1.08, { style: 'bun', shirt: '#d9857f', skin: 1, look: 1 });
    table(c, w, h, 82, '#6f9580');
    for (let i = 0; i < 7; i++) { oval(c, 67, 82 - i * 4, 17, 4.6, i > 4 ? '#ffe9b5' : '#fffaf0'); oval(c, 67, 81 - i * 4, 11, 2.4, '#dccbb5'); }
    arm(c, 46, 72, 55, 58, '#d9857f', 1);
  },
  (c, w, h) => { // Tatay on the ladder
    room(c, w, h, '#ffe2a4', '#eca35c');
    line(c, [48, 26, 38, 104], '#8a5a3a', 3.5); line(c, [70, 26, 80, 104], '#8a5a3a', 3.5);
    person(c, 59, 28, .84, { shirt: '#6c93b8', skin: 2 });
    for (let y = 62; y < 100; y += 14) line(c, [43, y, 75, y], '#a87048', 3);
    c.beginPath(); c.moveTo(0, 8); c.quadraticCurveTo(48, 20, 94, 6); c.strokeStyle = '#3f6b4e'; c.lineWidth = 1.5; c.stroke();
    bulbs(c, [[12, 10], [26, 12], [40, 13], [76, 10], [88, 7]]);
    arm(c, 70, 46, 79, 15, '#6c93b8', 2, 5.5);
    person(c, 18, 74, .82, { style: 'pig', shirt: '#f0b35c', look: 1, sing: true });
    person(c, 84, 82, .74, { style: 'kid', shirt: '#7fae8c', look: -1, sing: true, skin: 1 });
    arm(c, 27, 92, 36, 70, '#f0b35c', 0, 5);
  },
  (c, w, h) => { // The old family photo
    room(c, w, h, '#fbdc9f', '#e8a262');
    box(c, 13, 14, 66, 58, '#8a5334', 3); box(c, 18, 19, 56, 48, '#f0dcb8', 2);
    c.save(); rr(c, 18, 19, 56, 48, 2); c.clip();
    person(c, 34, 36, .58, { style: 'bun', shirt: '#a68a72', hair: '#5f4a3e' }); person(c, 57, 34, .6, { shirt: '#8d7966', hair: '#4e3d34' });
    person(c, 28, 55, .46, { style: 'kid', shirt: '#c2a684' }); person(c, 46, 53, .46, { style: 'pig', shirt: '#b2937a' }); person(c, 63, 55, .46, { style: 'kid', shirt: '#9c8570' });
    c.fillStyle = 'rgba(190,130,70,.2)'; c.fillRect(0, 0, w, h); c.restore();
    const b = []; for (let i = 0; i < 6; i++) { b.push([14 + i * 12.8, 13]); b.push([14 + i * 12.8, 73]); } for (let i = 1; i < 4; i++) { b.push([12, 13 + i * 15]); b.push([80, 13 + i * 15]); }
    bulbs(c, b); box(c, 0, 86, w, 12, '#8f5b3d', 1); candle(c, 18, 87, 6); box(c, 66, 79, 9, 8, '#7ba38a', 2);
    for (const q of [66, 71, 76]) dot(c, q, 76, 3.4, '#fffbf0');
  },
  (c, w, h) => { // Tito turns the lechon
    room(c, w, h, '#ffd793', '#dd8a4c');
    person(c, 152, 34, .98, { shirt: '#fff6e6', skin: 2, look: -1 });
    line(c, [20, 100, 20, 54], '#7d5838', 4); line(c, [130, 100, 130, 54], '#7d5838', 4);
    coals(c, 74, 94, 96); lechon(c, 72, 58, .94); line(c, [134, 58, 142, 58, 142, 70], '#8b6440', 3.5);
    arm(c, 142, 64, 142, 71, '#fff6e6', 2); steam(c, 70, 40, 4);
  },
  (c, w, h) => { // Two cousins and the salmon belly
    room(c, w, h, '#ffe1a3', '#e79c59');
    person(c, 21, 27, .98, { style: 'kid', shirt: '#6fa3c0', look: 1, skin: 1, yuck: 'wobble', tilt: -.07 }); person(c, 79, 28, .96, { style: 'pig', shirt: '#f0938a', look: -1, yuck: 'tongue', tilt: .07 });
    table(c, w, h, 62, '#5f8f7d');
    oval(c, 50, 72, 35, 8.6, '#fffaf0'); oval(c, 50, 71.4, 30, 6.6, '#e6d9c6');
    salmonBelly(c, 37, 67, .82, -.1); salmonBelly(c, 63, 66.6, .82, .08); salmonBelly(c, 50, 71.4, .92, -.03);
    for (const x of [20.5, 79.5]) { dot(c, x, 72, 3.4, '#6f9f4d'); dot(c, x, 71.6, 2.5, '#f3e08a'); } // calamansi
    salmonBelly(c, 39, 46, .6, .2, -1); salmonBelly(c, 62, 47, .6, -.2, 1);
    arm(c, 30.5, 57, 40, 50.5, '#6fa3c0', 1, 6.5); arm(c, 70, 57, 60, 51.5, '#f0938a', 0, 6.5);
  },
  (c, w, h) => { // Tita and the sauce
    room(c, w, h); person(c, 38, 36, 1.06, { style: 'bun', shirt: '#b07ba0', look: 1, sing: true });
    box(c, 34, 66, 46, 34, '#6b7480', 7); oval(c, 57, 67, 23, 5.5, '#8a3f24'); oval(c, 54, 66, 12, 2, '#b8623a');
    line(c, [62, 66, 73, 40], '#9b6a42', 3.4); arm(c, 50, 62, 70, 47, '#b07ba0'); steam(c, 50, 56, 2);
  },
  (c, w, h) => { // Bibingka
    room(c, w, h, '#ffdfa0', '#e39551'); person(c, 28, 32, .95, { style: 'bun', shirt: '#7ba38a', skin: 1, look: 1 });
    table(c, w, h, 74, '#9a6846');
    oval(c, 82, 73, 25, 7, '#a8593a'); coals(c, 82, 56, 40); oval(c, 82, 71, 21, 5, '#5f9a5b'); oval(c, 82, 69, 17, 5, '#f7c65c');
    box(c, 78, 66, 7, 3, '#fff7df', 1); box(c, 88, 67, 5, 3, '#fff7df', 1); steam(c, 82, 48, 3);
    leaf(c, 34, 80, 19); oval(c, 34, 77, 14, 4.4, '#f3bb52'); oval(c, 34, 76, 9, 2.2, '#fbe08c'); arm(c, 38, 58, 58, 68, '#7ba38a', 1, 6);
  },
  (c, w, h) => { // Puto bumbong
    room(c, w, h, '#ffe0a8', '#e39a5a'); person(c, 98, 32, .95, { shirt: '#d9776a', skin: 2, look: -1 });
    table(c, w, h, 74, '#7d6048'); box(c, 16, 46, 40, 30, '#a9b0b4', 5);
    for (const q of [25, 36, 47]) box(c, q - 3.4, 26, 7, 24, '#c9a25e', 2);
    steam(c, 36, 25, 3); leaf(c, 84, 80, 22);
    for (let i = 0; i < 4; i++) box(c, 68 + i * 8, 71, 6, 10, i % 2 ? '#7d4a93' : '#8f5aa6', 3);
    for (let i = 0; i < 8; i++) dot(c, 69 + i * 4, 73 + (i % 3), 1.2, '#fff8ea');
  },
  (c, w, h) => { // Kuya and the lumpia
    room(c, w, h); person(c, 45, 38, 1.1, { shirt: '#6f9cc2', skin: 1 });
    table(c, w, h, 80, '#b8695c'); lumpia(c, 26, 86, 5);
    box(c, 50, 51, 12, 5, '#d9963f', 2.5); arm(c, 62, 72, 61, 54, '#6f9cc2', 1); oval(c, 66, 88, 15, 4, '#fbf0d8'); box(c, 58, 84, 16, 4, '#c98a45', 2);
  },
  (c, w, h) => { // Pancit
    room(c, w, h, '#ffe6b2', '#f0ab68'); person(c, 45, 32, 1.04, { style: 'long', shirt: '#e6a24e', skin: 3 });
    table(c, w, h, 78, '#5f8f7d'); pancit(c, 45, 87, 32);
    for (let i = -2; i <= 2; i++) curve(c, 65 + i * 1.6, 56, 66 + i * 2.6, 68, 58 + i * 3, 82, i % 2 ? '#f7d88a' : '#d99b3e', 1.5);
    arm(c, 58, 62, 66, 53, '#e6a24e', 3); 
  },
  (c, w, h) => { // Leche flan behind the pitcher
    room(c, w, h); person(c, 28, 50, 1.02, { style: 'kid', shirt: '#7fae8c', look: 1 });
    table(c, w, h, 80, '#c4574c'); oval(c, 78, 84, 19, 5, '#fffaf0'); box(c, 63, 70, 28, 13, '#eda531', 6); oval(c, 77, 71, 13, 3.6, '#9c4e1c');
    jug(c, 58, 86, '#8fb7cf'); arm(c, 36, 74, 45, 79, '#7fae8c');
  },
  (c, w, h) => { // Belfry (the bell itself swings, see street)
    c.fillStyle = vgrad(c, 0, h, '#ffdf9a', '#e8a05c'); c.fillRect(0, 0, w, h); glow(c, w / 2, 50, 60, '255,246,205', .9);
    line(c, [0, 22, w, 22], '#7a4c33', 6);
  },
  (c, w, h) => { // Asleep on Tatay's shoulder
    c.fillStyle = vgrad(c, 0, h, '#ffe9b4', '#eeaa66'); c.fillRect(0, 0, w, h); glow(c, 44, 24, 50, '255,250,220', .9);
    crucifix(c, 44, 5, 28);
    person(c, 34, 56, 1.08, { shirt: '#fbf1de', skin: 1 });
    person(c, 58, 62, .82, { style: 'kid', shirt: '#e58a7c', asleep: true, tilt: -.5 });
    arm(c, 34, 96, 66, 90, '#fbf1de', 1, 8);
  },
  (c, w, h) => { // Carolers
    room(c, w, h, '#ffe2a2', '#e2975a');
    person(c, 26, 66, .98, { style: 'pig', shirt: '#e58a7c', sing: true }); person(c, 66, 60, 1.04, { style: 'kid', shirt: '#7fae8c', skin: 1, sing: true });
    person(c, 106, 67, .96, { style: 'long', shirt: '#7ea6cc', skin: 2, sing: true });
    c.beginPath(); c.arc(86, 98, 11, 0, TAU); c.strokeStyle = '#b98348'; c.lineWidth = 3; c.stroke();
    for (let i = 0; i < 8; i++) dot(c, 86 + Math.cos(i * TAU / 8) * 11, 98 + Math.sin(i * TAU / 8) * 11, 2.6, i % 2 ? '#f5e6c0' : '#e0604f');
    arm(c, 76, 86, 79, 99, '#7fae8c', 1, 6.5); box(c, 14, 98, 26, 16, '#fff6df', 2); line(c, [27, 99, 27, 113], '#d9b98a', 1); arm(c, 42, 92, 40, 106, '#e58a7c', 0, 5);
  },
  (c, w, h) => { // Ninang and her godchildren
    room(c, w, h); person(c, 60, 34, 1.08, { style: 'long', shirt: '#d8637a', look: -1 });
    poly(c, [76, 60, 58, 34, 66, 27, 78, 24, 88, 29, 93, 38], '#f7dfae'); for (const q of [[62, 31], [72, 25], [84, 27]]) line(c, [76, 60, ...q], '#d9a862', 1.2);
    arm(c, 74, 74, 76, 60, '#d8637a');
    person(c, 15, 76, .72, { style: 'kid', shirt: '#7ea6cc', look: 1 }); person(c, 36, 82, .7, { style: 'pig', shirt: '#f0b35c', skin: 1, look: 1 });
    box(c, 50, 88, 12, 9, '#e0604f', 1.5); line(c, [56, 88, 56, 97], '#ffe9a8', 2);
  },
  (c, w, h) => { // One star left
    room(c, w, h, '#ffdb98', '#dc8f52'); line(c, [0, 6, w, 6], '#7d5838', 3); for (const q of [24, 104]) line(c, [q, 6, q, 15], '#7d5838', 1.4);
    line(c, [44, 6, 44, 18], '#7d5838', 1.4); parol(c, 44, 41, 23, 'last'); glow(c, 44, 41, 44, '255,236,170', .4);
    person(c, 92, 42, 1.02, { shirt: '#8c9fc4', skin: 2, look: -1 }); arm(c, 82, 68, 68, 52, '#8c9fc4', 2);
  },
  (c, w, h) => { // Jeepney passengers
    room(c, w, h, '#ffe39c', '#f0a75e');
    [['short', '#e58a7c', 0], ['long', '#7fae8c', 1], ['kid', '#f0b35c', 2], ['bun', '#7ea6cc', 0], ['pig', '#c98ab0', 1]].forEach(([style, shirt, skin], i) => person(c, 15 + i * 25.5, 25 + (i % 2) * 3, .84, { style, shirt, skin, hair: i === 3 ? GREY : HAIR, look: i % 2 ? -1 : 1 }));
    line(c, [0, 5, w, 5], '#d8dde0', 2.5);
  },
  (c, w, h) => { // Mama on a video call
    room(c, w, h, '#ffe0a5', '#e59c5e');
    box(c, 14, 8, 66, 48, '#3b3a4c', 5); box(c, 18, 12, 58, 40, '#b9dcec', 2);
    c.save(); rr(c, 18, 12, 58, 40, 2); c.clip(); poly(c, [22, 52, 22, 30, 28, 30, 28, 20, 33, 20, 33, 52], '#93bfd6'); poly(c, [66, 52, 66, 26, 73, 26, 73, 52], '#93bfd6');
    person(c, 45, 31, .84, { style: 'long', shirt: '#e58a7c', skin: 1 }); arm(c, 56, 52, 62, 28, '#e58a7c', 1, 5); c.restore();
    person(c, 16, 74, .78, { style: 'kid', shirt: '#7fae8c' }); person(c, 47, 78, .8, { style: 'bun', hair: GREY, shirt: '#c9b0d6', skin: 1 }); person(c, 78, 74, .78, { style: 'pig', shirt: '#f0b35c' });
    arm(c, 85, 92, 89, 66, '#f0b35c', 0, 4.5);
  },
  (c, w, h) => { // Kuya Jun at the gate
    room(c, w, h, '#ffe4a8', '#e59b5b'); person(c, 38, 58, .98, { style: 'bun', shirt: '#d9857f', skin: 1, look: 1, hair: '#6d5b55' });
    person(c, 65, 48, 1.08, { shirt: '#5f86a8', look: -1 }); arm(c, 54, 78, 30, 86, '#5f86a8');
    box(c, 74, 88, 24, 34, '#c85a4e', 4); line(c, [79, 88, 79, 76, 93, 76, 93, 88], '#5a4038', 2.4); line(c, [80, 94, 80, 116], '#e58a7c', 1.6); line(c, [92, 94, 92, 116], '#e58a7c', 1.6);
    box(c, 82, 98, 8, 6, '#fff3d2', 1);
  },
  (c, w, h) => { // Queso de bola
    room(c, w, h); person(c, 46, 32, 1.04, { shirt: '#7fae8c', skin: 1 }); table(c, w, h, 82, '#f1e2c4');
    c.beginPath(); c.moveTo(20, 84); c.quadraticCurveTo(30, 70, 46, 84); c.quadraticCurveTo(62, 70, 74, 84); c.lineTo(66, 91); c.lineTo(26, 91); c.closePath(); c.fillStyle = '#e8615a'; c.fill();
    queso(c, 46, 70, 17, true); arm(c, 30, 60, 30, 76, '#7fae8c', 1); arm(c, 62, 60, 64, 78, '#7fae8c', 1);
  },
  (c, w, h) => { // Karaoke
    room(c, w, h, '#ffdca4', '#e5956a');
    karaoke(c, 5, 8, 74, 47);
    box(c, -2, 67, 74, 34, '#8a5334', 3); box(c, -2, 67, 74, 3, '#b07448', 1.5); // the cabinet, with a speaker
    box(c, 6, 74, 25, 22, '#33293a', 3); dot(c, 18.5, 85, 8, '#5b4c66'); dot(c, 18.5, 85, 3.2, '#241d2b');
    for (let i = 0; i < 3; i++) dot(c, 41 + i * 8, 82, 2.2, BULBS[i]);
    line(c, [98, 71, 109, 53], '#e2607a', 8.5); line(c, [109, 53, 106, 26], SKIN[3], 6); line(c, [109, 53, 108.2, 45], '#e2607a', 8.5); // one hand up
    for (const [x, y] of [[100, 18], [103.5, 14.5], [107.5, 14], [111, 17]]) line(c, [106, 24, x, y], SKIN[3], 2.5);
    line(c, [106, 24, 99.5, 24.5], SKIN[3], 2.6); dot(c, 106, 24, 4, SKIN[3]);
    person(c, 86, 46, 1.08, { style: 'long', shirt: '#e2607a', skin: 3, look: -.4, tilt: .13, belt: true });
    line(c, [74, 72, 63, 84], '#e2607a', 8.5); line(c, [63, 84, 71, 66], SKIN[3], 6); // the other holds the mic
    line(c, [69, 70, 76.5, 58.5], '#2f2833', 3.8); dot(c, 77.5, 56.8, 4, '#a9a4b4'); dot(c, 76.6, 55.8, 1.6, '#dedbe6'); dot(c, 71, 66.5, 4, SKIN[3]);
  },
  (c, w, h) => { // Pocho on the ledge
    room(c, w, h, '#ffe3aa', '#ea9f62');
    curve(c, 0, 8, 24, 25, 48, 10, '#3f6b4e', 1.4); curve(c, 48, 10, 70, 25, 92, 8, '#3f6b4e', 1.4);
    bulbs(c, [[12, 15], [24, 18], [36, 16], [59, 16], [70, 18], [81, 15]]);
    box(c, -2, -2, 11, h, '#8d5a3e', 0); box(c, 7.4, -2, 1.6, h, '#b98058', 0); // the side of the frame
    box(c, -2, 81, w + 4, 17, '#a86a48', 0); box(c, -2, 81, w + 4, 2.5, '#d09a6c', 0);
    c.save(); c.translate(8, 83); c.scale(.86, .86); c.translate(-8, -83); ledgeCat(c); c.restore(); // a little smaller, paw still on the frame
  },
  (c, w, h) => { // Lolo says grace
    room(c, w, h, '#ffeabd', '#f0ae6c'); crucifix(c, 46, 5, 32);
    person(c, 46, 52, 1.05, { hair: GREY, shirt: '#fbf1de', skin: 1, bow: true });
    table(c, w, h, 90, '#c4574c'); line(c, [32, 84, 43, 77], '#fbf1de', 8); line(c, [60, 84, 49, 77], '#fbf1de', 8); oval(c, 46, 76, 5, 7.5, SKIN[1]); line(c, [46, 70, 46, 81], '#9a633f', 1);
    person(c, 13, 70, .68, { style: 'kid', shirt: '#7fae8c', bow: true }); person(c, 80, 70, .68, { style: 'pig', shirt: '#f0938a', bow: true });
  },
  (c, w, h) => { // Lola sits down
    room(c, w, h); box(c, 24, 34, 44, 60, '#8a5334', 7); box(c, 30, 40, 32, 40, '#a86a48', 4);
    person(c, 14, 30, .78, { style: 'long', shirt: '#7fae8c', look: 1 }); person(c, 79, 28, .8, { shirt: '#6c93b8', look: -1, skin: 1 });
    person(c, 46, 52, 1.02, { style: 'bun', hair: GREY, shirt: '#8c9fc4', shawl: '#f3e7d3', glasses: true });
    arm(c, 68, 58, 62, 74, '#6c93b8', 1, 6); table(c, w, h, 88, '#c4574c'); plate(c, 46, 93, 13);
  },
  (c, w, h) => { // Everyone is home
    room(c, w, h, '#ffedc0', '#f2ae68'); crucifix(c, 130, 3, 25); parol(c, 46, 12, 9, 'green'); parol(c, 214, 12, 9, 'coral');
    FAMILY.forEach((o, i) => person(c, 25 + i * 42, [40, 45, 41, 44, 45, 38][i], .98, o));
    for (let k = 0; k < 4; k++) line(c, [162.5 + k * 1.5, 61 + k * 1.5, 158.5 + k * 1.5, 64 + k * 1.6], SKIN[1], 2.1); // an arm around the shoulder
    bouquet(c, 150, 75);
    table(c, w, h, 87, '#c4574c');
    lumpia(c, 24, 97, 5); pancit(c, 63, 98, 20); queso(c, 91, 93, 7, true); lechon(c, 128, 95, .48);
    hamon(c, 186, 95, .66); oval(c, 234, 95, 14, 6, '#fffaf0'); for (let i = 0; i < 8; i++) dot(c, 225 + i * 2.6, 91 - (i % 3), 2.6, ['#f7e3a2', '#e8615a', '#8dbf72', '#fff8e8'][i % 4]);
    mug(c, 212, 103); mug(c, 44, 105); candle(c, 105, 104, 8); candle(c, 165, 104, 8);
  },
];

export function drawScene(c, i, w, h) { SCENES[i](c, w, h); }

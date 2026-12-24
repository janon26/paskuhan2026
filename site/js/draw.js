// Small drawing helpers shared by the street and the window scenes.
export const TAU = Math.PI * 2;

export function rr(c, x, y, w, h, r = 4) {
  const q = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + q, y);
  c.arcTo(x + w, y, x + w, y + h, q);
  c.arcTo(x + w, y + h, x, y + h, q);
  c.arcTo(x, y + h, x, y, q);
  c.arcTo(x, y, x + w, y, q);
  c.closePath();
}
export function box(c, x, y, w, h, fill, r = 3) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); }
export function dot(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); }
export function oval(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fillStyle = fill; c.fill();
}
export function line(c, pts, stroke, width = 2) {
  c.beginPath(); c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
}
export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function curve(c, x1, y1, cx, cy, x2, y2, stroke, width = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}
export function vgrad(c, y1, y2, ...stops) {
  const g = c.createLinearGradient(0, y1, 0, y2);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}
export function glow(c, x, y, r, rgb, a = 1) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(.4, `rgba(${rgb},${a * .35})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
export function random(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// The opening of a window: a soft rectangle, or an arch for the church and gate.
export function opening(c, kind, x, y, w, h) {
  if (kind === 'arch' || kind === 'belfry' || kind === 'door' || kind === 'gate') {
    const r = w / 2;
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + r);
    c.arc(x + r, y + r, r, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath();
  } else rr(c, x, y, w, h, kind === 'jeep' ? 10 : 5);
}
// Latin cross: the crossbar sits high, the lower arm is the longest.
export function cross(c, x, top, h, fill, t = h * .13) {
  const arm = h * .31;
  rr(c, x - t / 2, top, t, h, t * .25); c.fillStyle = fill; c.fill();
  rr(c, x - arm, top + h * .27, arm * 2, t, t * .25); c.fill();
}
export function crucifix(c, x, top, h) {
  cross(c, x, top, h, '#6b4027', h * .13);
  const y = top + h * .3;
  c.strokeStyle = '#f3dcb8'; c.lineWidth = h * .055; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - h * .24, y - h * .01); c.quadraticCurveTo(x, y + h * .1, x + h * .24, y - h * .01); c.stroke();
  c.beginPath(); c.moveTo(x, y + h * .05); c.lineTo(x + h * .015, y + h * .28); c.lineTo(x, y + h * .46); c.stroke();
  dot(c, x - h * .015, y - h * .01, h * .055, '#f3dcb8');
}
// Every parol on the street is its own design: no two share a star, a ring and a tail.
//   n points, k how deep the notches go, cols one colour per point (they repeat), inner a second star on top
//   petals: rounded points    panes: capiz shell lines    stripes: bands across each point
//   ring: hoop, double, beads, scallop, rays, bamboo    tail: fringe, ribbon, pompom, chain, tassel, streamers
const PAROLS = {
  classic:   { n: 5, k: .42, cols: ['#ef6f5e', '#f6c65b', '#6fb58a', '#f39a4d', '#7fb0d8'], ring: 'hoop', tail: 'fringe', trim: ['#ef8574', '#f6d98f'] },
  shell:     { n: 8, k: .62, cols: ['#fff6e2', '#f3dcc0'], panes: '#c79f74', inner: { n: 8, k: .5, r: .45, cols: ['#f7c765', '#f0ad4e'] }, tail: 'tassel', trim: ['#f3dcc0', '#d9a85c'] },
  rose:      { n: 5, k: .5, cols: ['#f07fa0', '#f9b3c4'], inner: { n: 5, k: .45, r: .55, cols: ['#fff0f0', '#ffd9e0'] }, tail: 'ribbon', trim: ['#e8607f', '#f9b3c4'] },
  banig:     { n: 6, k: .577, cols: ['#4fa58c', '#f2c45a'], stripes: '#fff3cf', ring: 'bamboo', tail: 'chain', trim: ['#4fa58c', '#f2c45a'] },
  sunburst:  { n: 12, k: .55, cols: ['#f7b733', '#ef7b45', '#f9d871'], inner: { n: 6, k: .5, r: .5, cols: ['#d8433f', '#ee6a50'] }, tail: 'pompom', trim: ['#ef7b45', '#f9d871'] },
  bethlehem: { n: 4, k: .24, cols: ['#fff3c4', '#ffe08a'], inner: { n: 4, k: .3, r: .62, turn: .5, cols: ['#9cc4ec', '#bcd9f5'] }, ring: 'beads', tail: 'streamers', trim: ['#9cc4ec', '#fff3c4'] },
  pampanga:  { n: 16, k: .8, petals: true, cols: ['#e8504f', '#f6c65b', '#53ab84', '#5b93d6'], mid: { n: 12, k: .7, r: .74, petals: true, cols: ['#fff0c0', '#f08bb0', '#8fd0b0'] }, inner: { n: 8, k: .5, r: .46, cols: ['#f6c65b', '#e8504f'] }, ring: 'scallop', tail: 'fringe', trim: ['#5b93d6', '#f6c65b'] },
  sampaguita:{ n: 5, k: .5, petals: true, cols: ['#fffaf0', '#f4ecdc'], inner: { n: 5, k: .4, r: .42, cols: ['#8fbf6a', '#b7d98a'] }, ring: 'double', ringCol: '#8fbf6a', tail: 'pompom', trim: ['#fffaf0', '#8fbf6a'] },
  violet:    { n: 7, k: .5, cols: ['#8b6cc4', '#b79be0'], inner: { n: 7, k: .5, r: .5, turn: .5, cols: ['#ffd97a', '#fff0b8'] }, tail: 'chain', trim: ['#8b6cc4', '#ffd97a'] },
  family:    { n: 10, k: .56, cols: ['#e14b48', '#fff0c8'], mid: { n: 10, k: .56, r: .74, turn: .5, cols: ['#3f9c78', '#f6c65b'] }, inner: { n: 5, k: .42, r: .52, cols: ['#fffbe6', '#ffe08a'] }, ring: 'rays', tail: 'streamers', trim: ['#e14b48', '#f6c65b'] },
  handmade:  { n: 5, k: .38, cols: ['#7fc4e0', '#f59ab0', '#fbe08a', '#a7d59a', '#c9a8e4'], stripes: '#fffaf0', ring: 'bamboo', tail: 'ribbon', trim: ['#f59ab0', '#7fc4e0'] },
  last:      { n: 5, k: .46, cols: ['#d8433f', '#ec6a55'], panes: '#f9d27a', inner: { n: 5, k: .46, r: .5, turn: .5, cols: ['#f7c04f', '#ffe39a'] }, ring: 'scallop', tail: 'tassel', trim: ['#d8433f', '#f7c04f'] },
  green:     { n: 6, k: .5, cols: ['#3f9c78', '#7cc79a'], inner: { n: 3, k: .5, r: .55, cols: ['#fff0b8'] }, ring: 'hoop', tail: 'ribbon', trim: ['#3f9c78', '#e8504f'] },
  coral:     { n: 8, k: .36, cols: ['#f0705c', '#ffb48a'], inner: { n: 4, k: .4, r: .5, cols: ['#fff3cf'] }, tail: 'fringe', trim: ['#f0705c', '#ffe0b0'] },
  blueJeep:  { n: 5, k: .5, cols: ['#4f8fd0', '#a8d0f2'], ring: 'hoop', ringCol: '#fff0cf' },
  goldJeep:  { n: 8, k: .55, cols: ['#ffd45e', '#fff3c4'], ring: 'beads' },
};
export function parol(c, x, y, r, name = 'classic', tails = true) {
  const d = PAROLS[name], gold = d.ringCol ?? '#f6d98f';
  if (tails && d.tail) for (const s of [-1, 1]) parolTail(c, x + s * r * .62, y + r * .82, r, s, d.tail, d.trim);
  if (d.ring) parolRing(c, x, y, r, d.ring, gold, d.cols);
  for (const layer of [d, d.mid, d.inner]) if (layer) parolStar(c, x, y, r * (layer.r ?? 1), layer);
  dot(c, x, y, r * .13, '#fff3cf');
}
function parolStar(c, x, y, r, { n, k, cols, turn = 0, petals, panes, stripes }) {
  const step = TAU / n, thin = Math.max(.5, r * .04);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i + turn) * step, p = (ang, q) => [x + Math.cos(ang) * q * r, y + Math.sin(ang) * q * r];
    const L = p(a - step / 2, k), R = p(a + step / 2, k), T = p(a, 1);
    c.beginPath(); c.moveTo(x, y); c.lineTo(...L);
    if (petals) { c.quadraticCurveTo(...p(a - step * .42, 1.04), ...T); c.quadraticCurveTo(...p(a + step * .42, 1.04), ...R); } else { c.lineTo(...T); c.lineTo(...R); }
    c.closePath(); c.fillStyle = cols[i % cols.length]; c.fill();
    if (petals) { line(c, [x, y, ...L], 'rgba(120,70,60,.28)', thin); continue; }
    poly(c, [x, y, ...T, ...R], 'rgba(110,50,50,.13)');                                     // the shaded half of a folded point
    const mix = (A, B, q) => [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q];
    if (stripes) for (const q of [.22, .56]) line(c, [...mix(L, T, q), ...mix(R, T, q)], stripes, Math.max(.8, r * .08));
    if (panes) { for (const q of [.4]) line(c, [...mix(L, T, q), ...mix(R, T, q)], panes, thin); line(c, [...L, x, y, ...R], panes, thin); }
    line(c, [x, y, ...T], panes ?? 'rgba(255,248,220,.6)', thin);
  }
}
function parolRing(c, x, y, r, kind, col, cols) {
  const at = (n, f) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * TAU / n; f(Math.cos(a), Math.sin(a), i, a); } };
  const hoop = (q, w, stroke = col) => { c.beginPath(); c.arc(x, y, r * q, 0, TAU); c.strokeStyle = stroke; c.lineWidth = Math.max(.9, r * w); c.stroke(); };
  if (kind === 'hoop') hoop(1.04, .08);
  if (kind === 'double') { hoop(1.1, .06); hoop(.94, .05, '#f6d98f'); }
  if (kind === 'beads') at(16, (a, b, i) => dot(c, x + a * r * 1.02, y + b * r * 1.02, r * .085, i % 2 ? col : '#fffaf0'));
  if (kind === 'scallop') { at(20, (a, b, i) => dot(c, x + a * r * 1.04, y + b * r * 1.04, r * .15, i % 2 ? cols[0] : col)); hoop(.98, .05); }
  if (kind === 'bamboo') { hoop(1.04, .11, '#b98a50'); at(10, (a, b) => line(c, [x + a * r * .99, y + b * r * .99, x + a * r * 1.09, y + b * r * 1.09], '#7d5838', Math.max(.6, r * .05))); }
  if (kind === 'rays') { hoop(1.02, .06); at(20, (a, b, i) => { line(c, [x + a * r * 1.02, y + b * r * 1.02, x + a * r * 1.17, y + b * r * 1.17], col, Math.max(.7, r * .04)); dot(c, x + a * r * 1.2, y + b * r * 1.2, r * .06, cols[i % 2]); }); }
}
function parolTail(c, x, y, r, s, kind, [a, b]) {
  const w = Math.max(.8, r * .07);
  if (kind === 'fringe') for (let k = -2; k <= 2; k++) curve(c, x, y, x + s * r * .18 + k, y + r * .48, x + s * r * .1 + k * r * .09, y + r * .93, k % 2 ? b : a, w);
  if (kind === 'streamers') for (let k = -1; k <= 1; k++) curve(c, x, y, x + s * r * (.3 + k * .1), y + r * .4, x + k * r * .16 - s * r * .06, y + r * (1 - Math.abs(k) * .2), k ? a : b, w * 1.3);
  if (kind === 'ribbon') { poly(c, [x - r * .1, y, x + r * .1, y, x + s * r * .22 + r * .13, y + r * .85, x + s * r * .22, y + r * .72, x + s * r * .22 - r * .13, y + r * .85], a); for (const q of [-1, 1]) oval(c, x + q * r * .14, y, r * .15, r * .09, b, q * .5); }
  if (kind === 'pompom') { line(c, [x, y, x + s * r * .08, y + r * .62], b, w * .8); fur(c, x + s * r * .08, y + r * .7, r * .16, r * .16, 8, r * .03, a); }
  if (kind === 'chain') for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + s * r * .04 * i, y + r * (.08 + i * .18), r * .095, 0, TAU); c.strokeStyle = i % 2 ? b : a; c.lineWidth = w; c.stroke(); }
  if (kind === 'tassel') { line(c, [x, y, x, y + r * .35], b, w * .8); poly(c, [x - r * .06, y + r * .35, x + r * .06, y + r * .35, x + r * .16, y + r * .85, x - r * .16, y + r * .85], a); dot(c, x, y + r * .36, r * .1, b); }
  dot(c, x, y, r * .09, b);
}
// A fluffy blob: an oval edged with rounded tufts.
export function fur(c, x, y, rx, ry, n, tuft, fill, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath();
  c.moveTo(rx, 0);
  for (let i = 1; i <= n; i++) { // soft, rounded tufts that all lean the same way
    const a = i / n * TAU, m = (i - .3) / n * TAU, out = tuft * (i % 3 ? 1.7 : 2.4);
    c.quadraticCurveTo(Math.cos(m) * (rx + out), Math.sin(m) * (ry + out), Math.cos(a) * rx, Math.sin(a) * ry);
  }
  c.closePath(); c.fillStyle = fill; c.fill(); c.restore();
}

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
export function parol(c, x, y, r, cols = ['#ef6f5e', '#f6c65b', '#6fb58a', '#f39a4d', '#7fb0d8'], tails = true) {
  if (tails) for (const s of [-1, 1]) {
    for (let k = -2; k <= 2; k++) curve(c, x + s * r * .62, y + r * .8, x + s * r * .8 + k, y + r * 1.3, x + s * r * .72 + k * r * .09, y + r * 1.75, k % 2 ? '#f6d98f' : '#ef8574', Math.max(.8, r * .07));
    dot(c, x + s * r * .62, y + r * .84, r * .11, '#f6d98f');
  }
  c.beginPath(); c.arc(x, y, r * 1.04, 0, TAU); c.strokeStyle = '#f6d98f'; c.lineWidth = Math.max(1, r * .08); c.stroke();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * TAU / 5;
    const p = (ang, q) => [x + Math.cos(ang) * q, y + Math.sin(ang) * q];
    poly(c, [x, y, ...p(a - TAU / 10, r * .42), ...p(a, r)], cols[i]);
    poly(c, [x, y, ...p(a, r), ...p(a + TAU / 10, r * .42)], cols[i]);
    line(c, [x, y, ...p(a, r)], 'rgba(255,248,220,.55)', Math.max(.6, r * .04));
  }
  dot(c, x, y, r * .15, '#fff3cf');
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

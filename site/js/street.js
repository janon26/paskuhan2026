import { WINDOWS } from './windows.js';
import { box, dot, oval, line, poly, curve, vgrad, glow, random, opening, cross, parol, rr, TAU } from './draw.js';
import { CLOCK } from './life.js';

export const STREET_W = 3790;
export const STREET_H = 640;
const GROUND = 520;

/* ---------- light strings ---------- */
export const BULB_COLORS = ['255,196,92', '255,104,92', '104,214,140', '110,184,255', '255,142,200'];
export const bulbs = [];   // { x, y, color, win, n }
const wires = [];

function nearest(x, y) {
  let best = 0, d = Infinity;
  WINDOWS.forEach((w, i) => { const q = Math.hypot(w.x - x, (w.y + w.h / 2 - y) * .8); if (q < d) { d = q; best = i; } });
  return best;
}
// Hang bulbs along a polyline at even spacing.
function hang(points, gap = 17, win = null) {
  let left = gap / 2, n = 0;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1], [bx, by] = points[i], len = Math.hypot(bx - ax, by - ay);
    let d = left;
    for (; d <= len; d += gap) {
      const x = ax + (bx - ax) * d / len, y = ay + (by - ay) * d / len;
      bulbs.push({ x, y, color: (n + Math.floor(ax)) % 5, win: win ?? nearest(x, y), n: n++ });
    }
    left = d - len;
  }
  wires.push(points);
}
function sag(x1, y1, x2, y2, drop, steps = 18) {
  const pts = [];
  for (let i = 0; i <= steps; i++) { const t = i / steps; pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + drop * 4 * t * (1 - t)]); }
  return pts;
}
function scallop(x1, x2, y, each = 80, drop = 11) {
  const n = Math.max(1, Math.round((x2 - x1) / each)), step = (x2 - x1) / n; let pts = [];
  for (let i = 0; i < n; i++) pts = pts.concat(sag(x1 + i * step, y, x1 + (i + 1) * step, y, drop, 8).slice(i ? 1 : 0));
  return pts;
}
WINDOWS.forEach((w, i) => {
  const p = w.kind === 'jeep' ? 6 : 9, l = w.x - w.w / 2 - p, r = w.x + w.w / 2 + p, t = w.y - p, b = w.y + w.h;
  if (w.kind === 'arch' || w.kind === 'belfry' || w.kind === 'door' || w.kind === 'gate') {
    const R = w.w / 2 + p, cy = w.y + w.w / 2, pts = [[l, b]];
    for (let k = 0; k <= 14; k++) { const a = Math.PI + k / 14 * Math.PI; pts.push([w.x + Math.cos(a) * R, cy + Math.sin(a) * R]); }
    pts.push([r, b]); hang(pts, 17, i);
  } else hang([[l, b], [l, t], [r, t], [r, b]], 17, i);
});
hang(scallop(40, 880, 188)); hang([[96, 176], [150, 100], [770, 100], [824, 176]], 17);
hang(scallop(74, 846, 356, 86, 9), 18);
hang([[888, 246], [1020, 128], [1152, 246]], 15);
hang(scallop(1172, 1568, 196)); hang([[1200, 184], [1250, 132], [1490, 132], [1540, 184]], 17);
hang(scallop(1594, 1816, 206, 74)); hang([[1606, 194], [1705, 128], [1804, 194]], 16);
hang([[2000, 222], [2040, 206], [2080, 160], [2145, 128], [2210, 160], [2250, 206], [2290, 222]], 14);
hang([[1880, 300], [1980, 300]], 14); hang([[1886, 156], [1930, 116], [1974, 156]], 13);
hang(scallop(2622, 2988, 196)); hang([[2652, 184], [2700, 132], [2910, 132], [2958, 184]], 17);
hang(scallop(3046, 3704, 190, 82)); hang([[3076, 178], [3130, 104], [3620, 104], [3674, 178]], 17);
hang(scallop(3076, 3674, 352, 86, 9), 18);
hang(sag(880, 190, 960, 182, 14)); hang(sag(1080, 182, 1172, 196, 16)); hang(sag(1568, 196, 1606, 200, 8));
hang(sag(1816, 206, 1880, 240, 14)); hang(sag(2290, 222, 2450, 190, 26)); hang(sag(2450, 190, 2622, 196, 28)); hang(sag(2290, 240, 2450, 262, 30)); hang(sag(2450, 262, 2622, 240, 26));
hang(sag(2988, 196, 3046, 190, 14)); hang(sag(3704, 190, 3790, 170, 12));
hang([[2632, 438], [2824, 438]], 15, 21); hang([[2640, 564], [2656, 564]], 15, 21); hang([[2698, 564], [2800, 564]], 15, 21); hang([[2844, 564], [2872, 564]], 14, 21);
const TREE = { x: 2450, y: 300 };
for (const [y, half] of [[-86, 38], [-54, 66], [-20, 76], [14, 66]]) hang(sag(TREE.x - half, TREE.y + y - 8, TREE.x + half, TREE.y + y + 6, 14), 14);

export const parols = [
  { x: 340, y: 398, r: 27, win: 1, kind: 'classic' }, { x: 220, y: 262, r: 15, win: 2, kind: 'shell' }, { x: 700, y: 262, r: 15, win: 6, kind: 'rose' },
  { x: 1020, y: 178, r: 17, win: 9, kind: 'banig' }, { x: 1705, y: 170, r: 16, win: 15, kind: 'sunburst' }, { x: 2795, y: 256, r: 17, win: 22, kind: 'sampaguita' },
  { x: 2450, y: 182, r: 24, win: 20, kind: 'bethlehem' }, { x: 3217, y: 262, r: 15, win: 25, kind: 'violet' }, { x: 3532, y: 262, r: 15, win: 28, kind: 'pampanga' }, { x: 3375, y: 140, r: 24, win: 29, kind: 'family' },
];
// Lights that burn from the very beginning: the church cross and the belén.
export const vigil = [
  { x: 2145, y: 78, r: 74, a: .5 }, { x: 2368, y: 484, r: 74, a: .62 }, { x: 1930, y: 66, r: 30, a: .3 },
];
export const BELL = { x: 1930, y: 212 };

/* ---------- closed shutters, one drawing per window ---------- */
export function drawClosed(c, w) {
  const { w: W, h: H, kind } = w;
  if (kind === 'capiz') {
    box(c, 0, 0, W, H, '#8b6248', 1);
    const cols = 6, rows = 6, cw = (W - 4) / cols, ch = (H - 4) / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) box(c, 3 + i * cw, 3 + j * ch, cw - 2, ch - 2, ['#d9d6c6', '#e6dfca', '#cfd2c8', '#e9dcc0'][(i * 5 + j * 3) % 4], 1.5);
    box(c, W / 2 - 2, 0, 4, H, '#7a5440', 1);
  } else if (kind === 'wood') {
    box(c, 0, 0, W, H, '#84604c', 1);
    for (const x of [3, W / 2 + 2]) { box(c, x, 3, W / 2 - 5, H - 6, '#a37a5e', 2); for (let y = 9; y < H - 8; y += 7) box(c, x + 5, y, W / 2 - 15, 3.6, '#8a6350', 1); }
  } else if (kind === 'awning' || kind === 'blind' || kind === 'stall') {
    box(c, 0, 0, W, H, '#b08d5c', 1);
    for (let y = 2; y < H; y += 6) box(c, 0, y, W, 4, y % 4 ? '#c9a670' : '#bf9a64', 1);
    for (let x = 14; x < W; x += 28) line(c, [x, 0, x, H], 'rgba(110,78,48,.5)', 1.4);
  } else if (kind === 'arch') {
    box(c, 0, 0, W, H, '#5d5870', 0);
    const cs = ['#7f96b4', '#b58a96', '#c2ab7d', '#7ba394', '#9a8bb2'];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) box(c, 2 + i * W / 4, 2 + j * H / 6, W / 4 - 3, H / 6 - 3, cs[(i * 2 + j * 3) % 5], 3);
    cross(c, W / 2, 20, 62, '#e9d6a4', 7);
  } else if (kind === 'door') {
    box(c, 0, 0, W, H, '#6e4b3b', 0);
    for (const x of [4, W / 2 + 2]) { box(c, x, 0, W / 2 - 6, H, '#8a6049', 2); for (let j = 0; j < 3; j++) box(c, x + 10, 22 + j * 36, W / 2 - 26, 28, '#7b5441', 4); }
    dot(c, W / 2 - 8, H * .6, 2.6, '#d8b56c'); dot(c, W / 2 + 8, H * .6, 2.6, '#d8b56c');
  } else if (kind === 'gate') {
    box(c, 0, 0, W, H, '#4c5a55', 0); for (let x = 6; x < W; x += 11) line(c, [x, 0, x, H], '#758a80', 3);
    for (const y of [38, 82]) line(c, [0, y, W, y], '#758a80', 3); box(c, W / 2 - 2, 0, 4, H, '#5b6f66', 0);
  } else { box(c, 0, 0, W, H, '#4a4257', 0); }
  c.fillStyle = 'rgba(60,40,60,.12)'; c.fillRect(0, 0, W, 5);
}

/* ---------- pieces ---------- */
function frame(c, w) {
  const x = w.x - w.w / 2, { y, w: W, h: H, kind } = w;
  if (kind === 'jeep') return;
  const wood = ['arch', 'belfry', 'door', 'gate'].includes(kind) ? '#f0dfbd' : '#74503e';
  c.save(); opening(c, kind, x - 5, y - 5, W + 10, H + 5); c.fillStyle = wood; c.fill();
  c.strokeStyle = 'rgba(80,50,50,.25)'; c.lineWidth = 1.2; c.stroke(); c.restore();
  if (kind === 'capiz' || kind === 'wood' || kind === 'awning') { box(c, x - 11, y + H, W + 22, 8, '#8d634b', 3); box(c, x - 8, y + H + 1, W + 16, 2, 'rgba(255,225,180,.35)', 1); box(c, x - 9, y - 11, W + 18, 8, '#8d634b', 3); }
  if (kind === 'stall' || kind === 'blind') box(c, x - 9, y + H, W + 18, 10, '#9a6d4e', 3);
}
function awningTop(c, w, a, b) {
  const x = w.x - w.w / 2 - 12, y = w.y - 34, W = w.w + 24, n = 9, s = W / n;
  for (let i = 0; i < n; i++) { c.beginPath(); c.moveTo(x + 7 + i * (W - 14) / n, y); c.lineTo(x + 7 + (i + 1) * (W - 14) / n, y); c.lineTo(x + (i + 1) * s, y + 22); c.arc(x + (i + .5) * s, y + 22, s / 2, 0, Math.PI); c.closePath(); c.fillStyle = i % 2 ? a : b; c.fill(); }
}
function roof(c, x1, x2, y, rx1, rx2, ry, col = '#9b5a50') {
  c.fillStyle = vgrad(c, ry, y, '#b56f5e', col); c.strokeStyle = col; c.lineWidth = 8; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x1, y); c.lineTo(rx1, ry); c.lineTo(rx2, ry); c.lineTo(x2, y); c.closePath(); c.stroke(); c.fill();
  c.save(); c.clip();
  const n = Math.round((x2 - x1) / 13);
  for (let i = 0; i <= n; i++) { const t = i / n; line(c, [x1 + (x2 - x1) * t, y, rx1 + (rx2 - rx1) * t, ry], 'rgba(90,40,50,.2)', 1.6); }
  for (let q = ry + 14; q < y; q += 14) line(c, [x1, q, x2, q], 'rgba(255,214,180,.13)', 2);
  c.restore();
  box(c, x1 - 6, y - 2, x2 - x1 + 12, 8, '#7a4b40', 4);
}
function plaster(c, x, y, w, h, a, b, seed) {
  c.fillStyle = vgrad(c, y, y + h, a, b); c.fillRect(x, y, w, h);
  const q = random(seed);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let i = 0; i < w / 14; i++) oval(c, x + q() * w, y + q() * h, 14 + q() * 34, 7 + q() * 16, q() > .5 ? 'rgba(255,240,215,.07)' : 'rgba(110,70,80,.06)');
  c.restore();
}
function planks(c, x, y, w, h, a, b) { c.fillStyle = vgrad(c, y, y + h, a, b); c.fillRect(x, y, w, h); for (let q = x + 16; q < x + w; q += 16) line(c, [q, y, q, y + h], 'rgba(60,30,40,.1)', 1.2); }
function stones(c, x, y, w, h, seed) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const q = random(seed); let row = 0;
  for (let yy = y; yy < y + h; yy += 22, row++) for (let xx = x - (row % 2) * 20; xx < x + w; xx += 42) {
    const l = Math.max(x, xx + 1.5), r = Math.min(x + w, xx + 40.5); if (r - l < 6) continue;
    box(c, l, yy + 1.5, r - l, 19, `rgba(${q() > .5 ? '255,244,222' : '150,105,100'},${.05 + q() * .09})`, 5);
  }
  c.restore();
}
function balusters(c, w) { const x = w.x - w.w / 2; box(c, x, w.y + w.h + 9, w.w, 22, '#5d4038', 3); for (let i = 0; i < 9; i++) box(c, x + 4 + i * (w.w - 8) / 9, w.y + w.h + 11, 4, 18, '#a97c5f', 2); }
function pot(c, x, y, s, col = '#b8664f', flower = '#fff4e2') {
  for (let i = -3; i <= 3; i++) curve(c, x, y - 12 * s, x + i * 5 * s, y - 28 * s, x + i * 9 * s, y - (32 - Math.abs(i) * 4) * s, i % 2 ? '#5f8c68' : '#74a077', 4 * s);
  for (let i = -2; i <= 2; i++) dot(c, x + i * 7 * s, y - (30 - Math.abs(i) * 3) * s, 2.8 * s, flower);
  poly(c, [x - 11 * s, y - 15 * s, x + 11 * s, y - 15 * s, x + 8 * s, y, x - 8 * s, y], col); box(c, x - 12.5 * s, y - 18 * s, 25 * s, 5 * s, col, 2);
}
function palm(c, x, y, h, lean, s = 1) {
  c.beginPath(); c.moveTo(x - 6 * s, y); c.quadraticCurveTo(x + lean * .2 - 4, y - h * .5, x + lean - 3 * s, y - h); c.lineTo(x + lean + 3 * s, y - h); c.quadraticCurveTo(x + lean * .2 + 7, y - h * .5, x + 7 * s, y); c.closePath(); c.fillStyle = '#7d5d54'; c.fill();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .12), L = 68 * s, tx = x + lean, ty = y - h, ex = tx + Math.cos(a) * L * 1.1, ey = ty + Math.sin(a) * L * .5 + 26 * s;
    c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * L * .6, ty + Math.sin(a) * L * .85, ex, ey); c.quadraticCurveTo(tx + Math.cos(a) * L * .5, ty + Math.sin(a) * L * .4, tx, ty); c.fillStyle = i % 2 ? '#56806a' : '#688f72'; c.fill(); }
  for (const q of [-5, 3, 9]) dot(c, x + lean + q * s, y - h + 5 * s, 4.6 * s, '#8a6a4a');
}
function post(c, x) { box(c, x - 4, 130, 8, 394, '#7b6462', 3); box(c, x - 26, 150, 52, 5, '#6b5553', 2); for (const q of [-22, 0, 22]) box(c, x + q - 2, 143, 4, 8, '#d9cfc4', 1.5); }

function houseA(c) {
  planks(c, 74, 182, 772, 168, '#c39a7c', '#a97a64'); 
  plaster(c, 66, 350, 788, 172, '#e8d3b4', '#cfae95', 3); stones(c, 66, 350, 788, 172, 4);
  box(c, 58, 342, 804, 12, '#7f5745', 4);
  for (const x of [72, 212, 372, 532, 692, 838]) box(c, x, 182, 10, 162, '#85594a', 2);
  roof(c, 40, 880, 182, 150, 770, 98);
  opening(c, 'gate', 278, 368, 124, 152); c.fillStyle = '#f0dfbd'; c.fill();
  opening(c, 'gate', 286, 377, 108, 143); c.fillStyle = '#7a5241'; c.fill();
  for (const x of [292, 343]) for (const y of [438, 480]) box(c, x, y, 45, 34, '#8f644e', 4);
  line(c, [340, 380, 340, 520], '#5f3d32', 2.5);
  pot(c, 252, 522, 1); pot(c, 428, 522, 1, '#a65a50', '#ffd9cf'); pot(c, 660, 522, 1.1, '#6f8f8b'); pot(c, 830, 522, .95);
}
function houseB(c) {
  planks(c, 922, 240, 196, 112, '#d3ab72', '#b78a58');
  for (let y = 246; y < 350; y += 12) line(c, [922, y, 1118, y], 'rgba(100,65,40,.13)', 1.5);
  for (const x of [926, 1106]) box(c, x, 346, 10, 176, '#7d5a42', 3);
  box(c, 914, 346, 212, 11, '#8d6446', 4); box(c, 936, 357, 170, 164, '#8f6a50', 2);
  c.fillStyle = vgrad(c, 124, 256, '#cfa56b', '#a87c50'); c.strokeStyle = '#a87c50'; c.lineWidth = 10; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(886, 246); c.quadraticCurveTo(980, 190, 1012, 128); c.lineTo(1028, 128); c.quadraticCurveTo(1060, 190, 1154, 246); c.closePath(); c.stroke(); c.fill();
  const q = random(9); for (let i = 0; i < 60; i++) { const x = 896 + q() * 248, t = Math.abs(x - 1020) / 134, y = 140 + t * 92 + q() * (100 - t * 92); line(c, [x, y, x + (x - 1020) * .08, y + 13], q() > .5 ? 'rgba(255,230,170,.3)' : 'rgba(90,55,35,.2)', 2); }
  pot(c, 900, 522, 1.1, '#8a6a58', '#ffcfd6');
}
function houseC(c) {
  planks(c, 1190, 192, 360, 162, '#a9bda0', '#8aa38e'); plaster(c, 1184, 352, 372, 170, '#ecd7b5', '#d3b196', 13);
  box(c, 1178, 344, 384, 11, '#6f7f6c', 4); roof(c, 1172, 1568, 190, 1250, 1490, 130, '#8f6258');
  for (const x of [1194, 1306, 1422, 1536]) box(c, x, 194, 8, 150, '#738b76', 2);
}
function houseD(c) {
  planks(c, 1612, 204, 186, 154, '#dba99b', '#c58f88'); plaster(c, 1606, 356, 198, 166, '#ecd9c0', '#d5b5a0', 17); box(c, 1600, 350, 210, 10, '#8f5f58', 4);
  roof(c, 1594, 1816, 200, 1690, 1720, 126, '#985850');
  opening(c, 'gate', 1662, 392, 86, 130); c.fillStyle = '#8c5d4b'; c.fill(); opening(c, 'gate', 1669, 400, 72, 122); c.fillStyle = '#a2725a'; c.fill();
  c.beginPath(); c.arc(1705, 440, 17, 0, TAU); c.strokeStyle = '#6c9a72'; c.lineWidth = 8; c.stroke(); for (let i = 0; i < 7; i++) dot(c, 1705 + Math.cos(i * TAU / 7) * 17, 440 + Math.sin(i * TAU / 7) * 17, 2.4, '#e0604f');
  dot(c, 1730, 470, 2.6, '#f0d08a'); pot(c, 1636, 522, 1); pot(c, 1774, 522, 1, '#6f8f8b', '#ffd9cf');
}
function church(c) {
  plaster(c, 1880, 156, 100, 366, '#efdfc6', '#cdb2a2', 21); stones(c, 1880, 300, 100, 222, 22);
  c.beginPath(); c.moveTo(1876, 158); c.bezierCurveTo(1880, 122, 1912, 116, 1922, 100); c.lineTo(1938, 100); c.bezierCurveTo(1948, 116, 1980, 122, 1984, 158); c.closePath(); c.fillStyle = vgrad(c, 100, 158, '#c08372', '#9c6058'); c.fill();
  box(c, 1872, 152, 116, 10, '#d9c0a4', 4); box(c, 1872, 300, 116, 10, '#d9c0a4', 4); cross(c, 1930, 46, 56, '#fbe6b0');
  dot(c, CLOCK.x, CLOCK.y, CLOCK.r + 4.5, '#d9c0a4'); dot(c, CLOCK.x, CLOCK.y, CLOCK.r, '#fdf3dc'); for (let i = 0; i < 12; i++) dot(c, CLOCK.x + Math.cos(i * TAU / 12) * 19.4, CLOCK.y + Math.sin(i * TAU / 12) * 19.4, i % 3 ? 1.1 : 2, '#7a5a50'); // the hands are drawn live
  c.beginPath(); c.moveTo(1992, 522); c.lineTo(1992, 226); c.bezierCurveTo(2050, 222, 2046, 172, 2084, 164); c.bezierCurveTo(2112, 158, 2112, 134, 2145, 132); c.bezierCurveTo(2178, 134, 2178, 158, 2206, 164); c.bezierCurveTo(2244, 172, 2240, 222, 2298, 226); c.lineTo(2298, 522); c.closePath();
  c.fillStyle = vgrad(c, 130, 522, '#f5e8d0', '#e6d0b4', '#cfb3a2'); c.fill(); c.strokeStyle = '#d9bf9f'; c.lineWidth = 6; c.stroke();
  c.save(); c.clip(); stones(c, 1992, 226, 306, 296, 23); c.restore();
  // The main cross
  box(c, 2131, 118, 28, 16, '#e2caa6', 4); cross(c, 2145, 26, 96, '#ffeab4', 12); cross(c, 2145, 31, 86, '#fff6da', 5);
  // Rose window
  dot(c, 2145, 192, 31, '#d9bf9f'); dot(c, 2145, 192, 26, '#8d8fae'); for (let i = 0; i < 8; i++) { const a = (i + .5) * TAU / 8; dot(c, 2145 + Math.cos(a) * 16, 192 + Math.sin(a) * 16, 6.6, ['#d9a1a0', '#e7cf95', '#9cc0ad', '#a9bcd8'][i % 4]); } dot(c, 2145, 192, 6.4, '#f7e7c0');
  for (const x of [2004, 2062, 2214, 2272]) { box(c, x, 236, 15, 286, '#efdcc0', 3); box(c, x - 4, 230, 23, 9, '#d9bf9f', 3); box(c, x - 4, 508, 23, 14, '#d0b397', 3); }
  box(c, 1992, 358, 306, 9, '#dcc4a4', 3);
  for (const x of [2046, 2244]) { opening(c, 'arch', x - 13, 410, 26, 58); c.fillStyle = '#bfa08e'; c.fill(); dot(c, x, 430, 5, '#f7ead2'); poly(c, [x - 4, 435, x + 4, 435, x + 8, 464, x - 8, 464], x < 2145 ? '#a9bcd8' : '#f1e3cb'); }
  box(c, 2060, 514, 170, 9, '#d9c4ac', 2); box(c, 2046, 522, 198, 9, '#cbb39c', 2);
}
function plaza(c) {
  // Mango tree
  c.beginPath(); c.moveTo(2437, 522); c.quadraticCurveTo(2444, 420, 2424, 340); c.lineTo(2476, 340); c.quadraticCurveTo(2456, 420, 2466, 522); c.closePath(); c.fillStyle = '#7b5a50'; c.fill();
  const q = random(31);
  for (let i = 0; i < 46; i++) { const a = q() * TAU, d = Math.sqrt(q()); oval(c, TREE.x + Math.cos(a) * d * 68, TREE.y - 32 + Math.sin(a) * d * 64, 21 + q() * 9, 17 + q() * 7, ['#557d66', '#648d6f', '#4d7461', '#76a07c'][i % 4]); }
  // Belén: Mary, Joseph and the Child
  for (const x of [2322, 2408]) box(c, x, 436, 7, 86, '#7d5a42', 2);
  box(c, 2329, 444, 80, 76, '#a3744f', 0); glow(c, 2368, 480, 58, '255,232,160', .95);
  poly(c, [2306, 446, 2368, 406, 2430, 446, 2422, 452, 2314, 452], '#c69a5e'); for (let i = 0; i < 12; i++) line(c, [2316 + i * 9, 446, 2342 + i * 4.6, 426], 'rgba(100,65,40,.25)', 1.6);
  const kneel = (x, robe, veil, dir) => { c.beginPath(); c.moveTo(x - 12, 514); c.quadraticCurveTo(x - 11, 478, x, 474); c.quadraticCurveTo(x + 11, 478, x + 12, 514); c.closePath(); c.fillStyle = robe; c.fill(); dot(c, x, 467, 9.5, veil); dot(c, x + dir * 2.4, 468, 6.8, '#d79c70'); c.beginPath(); c.arc(x + dir * 4.6, 467.5, 1.5, .1, 3); c.strokeStyle = '#4a2c25'; c.lineWidth = .9; c.stroke(); line(c, [x + dir * 4, 488, x + dir * 11, 490], '#d79c70', 4); };
  kneel(2344, '#86aedb', '#f7f3ea', 1); kneel(2394, '#a87a56', '#6b4a3a', -1);
  poly(c, [2354, 499, 2384, 499, 2379, 514, 2359, 514], '#8a5f42'); for (let i = 0; i < 9; i++) line(c, [2355 + i * 3.4, 500, 2353 + i * 4, 494], '#f3d184', 1.8);
  oval(c, 2370, 495, 9.5, 4.6, '#fffaf0'); dot(c, 2361, 493, 4.4, '#e0aa80'); c.beginPath(); c.arc(2361, 492, 7, 0, TAU); c.strokeStyle = 'rgba(255,240,180,.95)'; c.lineWidth = 1.2; c.stroke();
  // The star over the stable
  c.beginPath(); for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + i * TAU / 16, r = i % 2 ? 3 : i % 4 ? 8 : 14; c.lineTo(2368 + Math.cos(a) * r, 402 + Math.sin(a) * r); } c.closePath(); c.fillStyle = '#fff3c4'; c.fill();
  // Parol stall
  box(c, 2468, 378, 154, 144, '#a8795a', 3); for (const x of [2468, 2614]) box(c, x, 366, 8, 156, '#7d5a42', 2);
  pot(c, 2298, 540, .8, '#6f8f8b');
}
function houseE(c) {
  planks(c, 2640, 196, 330, 160, '#9fb3c4', '#8197ae'); plaster(c, 2634, 354, 342, 168, '#eedcc0', '#d4b69f', 41); box(c, 2628, 347, 354, 10, '#667a8c', 4);
  roof(c, 2622, 2988, 190, 2700, 2910, 130, '#92605a'); for (const x of [2642, 2790, 2960]) box(c, x, 198, 8, 148, '#6a8095', 2);
  for (const x of [2664, 2752]) { box(c, x, 392, 62, 74, '#7a5546', 4); box(c, x + 5, 397, 52, 64, '#a57d65', 2); }
}
function houseF(c) {
  planks(c, 3070, 186, 610, 162, '#d8a386', '#bb816e'); plaster(c, 3062, 346, 626, 176, '#f2e0c0', '#d9b99c', 51); stones(c, 3062, 346, 626, 176, 52);
  box(c, 3054, 340, 642, 12, '#8a5545', 4); for (const x of [3070, 3212, 3370, 3528, 3670]) box(c, x, 188, 10, 152, '#94594a', 2);
  roof(c, 3046, 3704, 184, 3130, 3620, 102, '#9c564c');
  opening(c, 'gate', 3568, 384, 92, 138); c.fillStyle = '#f0dfbd'; c.fill(); opening(c, 'gate', 3576, 393, 76, 129); c.fillStyle = '#7a4a3e'; c.fill();
  for (const x of [3582, 3617]) box(c, x, 446, 29, 66, '#92604e', 4); dot(c, 3610, 474, 2.6, '#f0d08a');
  pot(c, 3222, 522, 1.1, '#6f8f8b', '#ffd9cf'); pot(c, 3554, 522, 1); pot(c, 3674, 522, 1);
}
function jeepney(c) {
  const x = 2636; oval(c, x + 112, 592, 140, 8, 'rgba(50,30,60,.32)');
  box(c, x, 446, 178, 122, '#d96358', 14); box(c, x - 6, 440, 190, 13, '#f0c063', 6); box(c, x + 136, 508, 98, 60, '#d96358', 12); box(c, x + 180, 500, 50, 12, '#eceff0', 5); poly(c, [x + 206, 500, x + 218, 500, x + 215, 488, x + 209, 492], '#f4d58a');
  poly(c, [x + 172, 512, x + 164, 460, x + 178, 460, x + 192, 512], '#aecbd6');
  box(c, x + 4, 520, 222, 8, '#f4d58a', 3); box(c, x + 4, 531, 222, 7, '#6fa3b8', 3); box(c, x + 4, 541, 222, 5, '#fff0cf', 2);
  parol(c, x + 80, 548, 9, 'blueJeep', false); parol(c, x + 146, 548, 9, 'goldJeep', false);
  c.textAlign = 'center'; c.fillStyle = '#fff3cf'; box(c, x + 48, 424, 92, 18, '#4f7f8f', 5); c.fillStyle = '#fff3cf'; c.font = 'italic 13px "Sorts Mill Goudy", Georgia, serif'; c.fillText('Pauwi na', x + 94, 437.5);
  opening(c, 'jeep', x + 15, 457, 142, 60); c.fillStyle = '#eceff0'; c.fill();
  dot(c, x + 231, 530, 7.5, '#fff1bf'); box(c, x + 220, 552, 22, 9, '#dfe5e6', 4);
  for (const q of [40, 186]) { dot(c, x + q, 572, 19, '#443a48'); dot(c, x + q, 572, 9.5, '#dfe5e6'); dot(c, x + q, 572, 4, '#8d8794'); }
}
function ground(c) {
  c.fillStyle = vgrad(c, 518, 640, '#a68c90', '#8c7484', '#6a5872'); c.fillRect(0, 518, STREET_W + 40, 122);
  box(c, -10, 518, STREET_W + 50, 11, '#c9b0a6', 2); c.fillStyle = 'rgba(70,45,70,.22)'; c.fillRect(0, 529, STREET_W + 40, 4);
  const q = random(77);
  for (let row = 0; row < 6; row++) { const h = 11 + row * 2.6, y = 535 + row * 11 + row * row * 1.35; for (let x = -(q() * 40); x < STREET_W; x += 32 + row * 7) oval(c, x + q() * 7, y + h / 2, 13 + row * 3, h * .38, `rgba(${q() > .5 ? '255,232,214' : '66,44,78'},${.05 + q() * .07})`); }
}
function dog(c, x, y) { // an aspin, fast asleep
  oval(c, x, y + 1, 34, 5, 'rgba(50,30,60,.25)'); oval(c, x, y - 9, 26, 11, '#c9955f'); dot(c, x - 23, y - 9, 9, '#c9955f'); oval(c, x - 31, y - 6, 6, 4.4, '#e6c397'); dot(c, x - 36, y - 7, 1.7, '#4a2c25'); oval(c, x - 17, y - 13, 4, 8, '#a87446', .5); curve(c, x + 23, y - 8, x + 40, y - 4, x + 22, y - 1, '#c9955f', 6); c.beginPath(); c.arc(x - 26, y - 11, 2.4, .1, 3); c.strokeStyle = '#4a2c25'; c.lineWidth = 1.2; c.stroke();
}
function cat(c, x, y) { oval(c, x, y - 11, 10, 13, '#efe2d0'); dot(c, x, y - 28, 8, '#efe2d0'); poly(c, [x - 8, y - 30, x - 7, y - 41, x - 1, y - 35], '#efe2d0'); poly(c, [x + 8, y - 30, x + 7, y - 41, x + 1, y - 35], '#d99a62'); curve(c, x + 8, y - 3, x + 22, y - 2, x + 20, y - 16, '#d99a62', 4.5); for (const s of [-3, 3]) { c.beginPath(); c.arc(x + s, y - 28, 1.6, .1, 3); c.strokeStyle = '#5a3a30'; c.lineWidth = 1; c.stroke(); } }

const PIECES = [
  [-80, 130, c => palm(c, 22, 524, 300, 14, 1.05)], [820, 960, c => palm(c, 892, 524, 270, -10, .8)], [1080, 1240, c => palm(c, 1158, 524, 240, 10, .8)],
  [1780, 1920, c => palm(c, 1842, 524, 220, 6, .8)], [2960, 3110, c => palm(c, 3020, 524, 300, 4, .9)], [3650, 3860, c => palm(c, 3745, 524, 290, -8, 1)],
  [20, 900, houseA], [870, 1170, houseB], [1150, 1590, houseC], [1580, 1830, houseD], [1860, 2310, church], [2280, 2640, plaza], [2600, 3000, houseE], [3030, 3720, houseF],
  [2590, 2640, c => post(c, 2627)], [880, 930, c => post(c, 905)],
];
const AFTER = [
  [1170, 1560, c => { awningTop(c, WINDOWS[11], '#fbeed4', '#d9776a'); awningTop(c, WINDOWS[12], '#fbeed4', '#9a78ac'); }],
  [2440, 2660, c => { awningTop(c, WINDOWS[20], '#fbeed4', '#7fae9a'); }],
  [1060, 1240, c => dog(c, 1152, 562)], [460, 500, c => cat(c, 478, 526)], [3680, 3730, c => cat(c, 3706, 526)], [2600, 2880, jeepney],
];

export function drawStreet(c, x0, x1) {
  const seen = (a, b) => b > x0 - 40 && a < x1 + 40;
  for (const [a, b, draw] of PIECES.slice(0, 6)) if (seen(a, b)) draw(c);
  ground(c);
  for (const [a, b, draw] of PIECES.slice(6)) if (seen(a, b)) draw(c);
  WINDOWS.forEach((w, i) => { if (seen(w.x - 160, w.x + 160)) { frame(c, w); if ([0, 2, 3, 5, 6, 10, 13, 14, 15, 19, 22, 24, 25, 27, 28].includes(i) && w.y + w.h < 330 && i !== 15) balusters(c, { ...w, h: w.h - 2 }); } });
  for (const [a, b, draw] of AFTER) if (seen(a, b)) draw(c);
  for (const pts of wires) if (seen(Math.min(pts[0][0], pts.at(-1)[0]), Math.max(pts[0][0], pts.at(-1)[0]))) line(c, pts.flat(), 'rgba(58,78,66,.75)', 1.2);
  for (const b of bulbs) if (seen(b.x, b.x)) dot(c, b.x, b.y, 2.1, `rgba(${BULB_COLORS[b.color]},.8)`);
  for (const p of parols) if (seen(p.x - 40, p.x + 40)) parol(c, p.x, p.y, p.r, p.kind);
}

/* ---------- far hills and sky ---------- */
export function drawFar(c, w) {
  const q = random(5);
  c.fillStyle = vgrad(c, 200, 520, '#8d7ba0', '#c79aa0'); c.beginPath(); c.moveTo(0, 530);
  for (let x = 0; x <= w; x += 8) { const m = 150 * Math.exp(-Math.pow(Math.abs(x - w * .62) / 105, 1.15)); c.lineTo(x, 372 - m - Math.sin(x / 90) * 14 - Math.sin(x / 37) * 6); } c.lineTo(w, 530); c.closePath(); c.fill();
  c.fillStyle = vgrad(c, 340, 530, '#76688f', '#a37e93'); c.beginPath(); c.moveTo(0, 530);
  for (let x = 0; x <= w; x += 8) c.lineTo(x, 418 - Math.sin(x / 61 + 1) * 13 - Math.sin(x / 23) * 4); c.lineTo(w, 530); c.closePath(); c.fill();
  for (let i = 0; i < w / 46; i++) dot(c, q() * w, 424 + q() * 60, 1.3, 'rgba(255,224,160,.8)');
}
export function drawSky(c, w, h) {
  c.fillStyle = vgrad(c, 0, h * .8, '#2f3569', '#575084', '#a3728f', '#e6a98d', '#f3c79c'); c.fillRect(0, 0, w, h);
  const q = random(12), n = Math.round(w * h / 5200);
  for (let i = 0; i < n; i++) { const y = q() * h * .42; dot(c, q() * w, y, .6 + q() * .9, `rgba(255,248,226,${.25 + q() * .6 * (1 - y / (h * .5))})`); }
}

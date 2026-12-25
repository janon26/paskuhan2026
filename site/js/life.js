// Whoever is out on the street tonight: the taho vendor, the Angkas ride home, the dog and cats, and the church clock.
import { box, dot, oval, line, poly, curve, glow, TAU } from './draw.js';

const INK = '#3a2a2c';
const shadow = (c, w) => oval(c, 0, 1, w, w * .13, 'rgba(50,30,60,.3)');

/* ---------- the taho vendor ---------- */
function vendor(c, t, calling) {
  const skin = '#b87a50', shirt = '#5f9fa8', sway = Math.sin(t * 1.3) * .035, bob = Math.sin(t * 2.6) * .6;
  shadow(c, 62);
  for (const q of [-1, 1]) { line(c, [q * 6, -36, q * 7, -5], skin, 7); oval(c, q * 8.4, -1.8, 7.4, 2.6, '#c8564c'); }
  poly(c, [-13, -58, 13, -58, 14.5, -31, 1.5, -31, 0, -45, -1.5, -31, -14.5, -31], '#5a5470');
  c.save(); c.translate(0, bob);
  curve(c, -54, -86, 0, -98, 54, -86, '#a87a45', 4);                           // the pole
  for (const q of [-1, 1]) {
    c.save(); c.translate(q * 50, -87); c.rotate(sway * q);
    line(c, [0, 0, -13, 38], '#d9c39a', 1.3); line(c, [0, 0, 13, 38], '#d9c39a', 1.3);
    box(c, -16, 38, 32, 40, '#c3cbd2', 4); box(c, -16, 38, 9, 40, '#e6ebee', 4); box(c, 10, 38, 6, 40, '#98a3ae', 3);
    box(c, -18, 34, 36, 6, '#dfe5e9', 3); box(c, -5, 30, 10, 5, '#98a3ae', 2);
    if (q < 0) { box(c, -14.5, 50, 29, 14, '#fff6df', 2); c.fillStyle = '#b8463d'; c.font = '700 10px "Trebuchet MS", "Avenir Next", Roboto, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('TAHO', 0, 60.8, 26); }
    else { line(c, [-16, 55, 16, 55], '#98a3ae', 1.4); line(c, [-16, 66, 16, 66], '#98a3ae', 1.4); }
    c.restore();
  }
  c.beginPath(); c.moveTo(-14, -54); c.lineTo(-17, -82); c.quadraticCurveTo(-15, -93, 0, -93); c.quadraticCurveTo(15, -93, 17, -82); c.lineTo(14, -54); c.closePath(); c.fillStyle = shirt; c.fill();
  poly(c, [-5, -93, 5, -93, 0, -86], skin);
  line(c, [-15, -85, -24, -78], shirt, 8.5); line(c, [-24, -78, -27, -91], skin, 6); dot(c, -27, -92, 4, skin);      // one hand steadies the pole
  line(c, [15, -84, 21, -72], shirt, 8.5); line(c, [21, -72, 26, -77], skin, 6);                                     // the other holds out a cup
  poly(c, [21, -91, 33, -91, 31, -76, 23, -76], '#fffaf0'); poly(c, [21.5, -88, 32.5, -88, 32, -84, 22, -84], '#a8612c'); for (const x of [24, 27, 30]) dot(c, x, -88.5, 1.5, '#6d3a22'); dot(c, 27, -75.5, 4, skin);
  box(c, -3.6, -100, 7.2, 11, skin, 3); dot(c, -11.5, -108, 2.4, skin); dot(c, 11.5, -108, 2.4, skin); dot(c, 0, -109, 11.8, skin);
  c.beginPath(); c.moveTo(-11.5, -112); c.quadraticCurveTo(-10, -126, 0, -126); c.quadraticCurveTo(10, -126, 11.5, -112); c.closePath(); c.fillStyle = '#ecd08e'; c.fill(); // a buri hat
  oval(c, 0, -112, 22, 4.6, '#d8b56c'); oval(c, 0, -113, 21, 3.6, '#f0d898'); poly(c, [-11.6, -113, -11, -117.6, 11, -117.6, 11.6, -113], '#b8463d');
  for (const q of [-1, 1]) { c.beginPath(); c.arc(q * 4.6, -104.8, 2, Math.PI + .2, -.2); c.strokeStyle = '#4a2c25'; c.lineWidth = 1.2; c.lineCap = 'round'; c.stroke(); dot(c, q * 7.2, -102, 2, 'rgba(236,104,88,.35)'); }
  const call = calling ? 1.5 : Math.max(0, Math.sin(t * .9)); oval(c, 0, -101.6, 2.2 + call * .5, 1.7 + call * 1.7, '#7c3230');         // "Tahooo!"
  c.restore();
}

/* ---------- an Angkas home from the office Christmas party, with first prize ---------- */
function wheel(c, x) { dot(c, x, -16, 16, '#3b333f'); dot(c, x, -16, 11, '#cfd6dc'); dot(c, x, -16, 9, '#544a59'); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + .3; line(c, [x, -16, x + Math.cos(a) * 9.5, -16 + Math.sin(a) * 9.5], '#cfd6dc', 1.5); } dot(c, x, -16, 3, '#eef1f3'); }
function helmeted(c, x, y, skin, col, band, grin) {
  box(c, x - 4, y + 5, 7.6, 13, skin, 3); dot(c, x, y, 10.6, skin);
  c.beginPath(); c.arc(x - .8, y - 1.6, 12.8, Math.PI * .8, -Math.PI * .1); c.quadraticCurveTo(x + 3, y - 7.4, x - 5.4, y - 4.6); c.quadraticCurveTo(x - 8, y + 1, x - 7.6, y + 7); c.closePath(); c.fillStyle = col; c.fill();
  c.beginPath(); c.arc(x - .8, y - 1.6, 10.6, Math.PI * 1.12, -Math.PI * .24); c.strokeStyle = band; c.lineWidth = 2.2; c.lineCap = 'round'; c.stroke();
  line(c, [x - 7.4, y + 5, x - 2.6, y + 10.2], '#4a3f4c', 1.3);
  for (const q of [-1, 1]) { c.beginPath(); c.arc(x + 3 + q * 4, y + 1.4, 1.9, Math.PI + .2, -.2); c.strokeStyle = '#4a2c25'; c.lineWidth = 1.2; c.stroke(); dot(c, x + 3 + q * 5.6, y + 4.2, 1.9, 'rgba(236,104,88,.38)'); }
  c.beginPath(); c.arc(x + 3, y + 4.2, grin ? 3.5 : 2.4, .1, Math.PI - .1); if (grin) { c.closePath(); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = .8; } c.stroke();
}
function airFryer(c, sway) { // the prize, boxed and ribboned: 34 wide, 32 tall, standing on (0, 0)
  box(c, -17, -32, 34, 32, '#a9764a', 2); box(c, -17, -32, 34, 30.6, '#e2b47c', 2); box(c, -17, -32, 34, 5, '#efc994', 2);
  box(c, -4, -24.5, 18, 20, '#fff8e8', 1.6);
  box(c, -1, -22.5, 12, 15.6, '#4a4552', 4); oval(c, 5, -19.6, 3.9, 1.6, '#7d7788'); dot(c, 5, -19.6, .9, '#8fe0c0'); box(c, .4, -16, 9.2, 7.2, '#5f5968', 2); box(c, 3.2, -14.2, 3.6, 3.4, '#d9dde2', 1);
  box(c, -11.6, -32, 4.6, 32, '#d93a45', 0); box(c, -11.6, -32, 1.4, 32, '#ee6a6c', 0);
  for (const q of [-1, 1]) curve(c, -9.3, -32.5, -9.3 + q * 2, -29, -9.3 + q * 5 + sway, -24.5 + q * .6, '#d93a45', 2.2);          // ribbon ends
  for (const q of [-1, 1]) { c.save(); c.translate(-9.3, -32.5); c.scale(q, 1); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(2.6, -8, 10.6, -7.4, 8.8, -1.2); c.quadraticCurveTo(6, 2.4, 0, 0); c.fillStyle = '#e84b52'; c.fill(); oval(c, 5.4, -2.4, 1.9, 1.5, '#b02a35', -.5); c.restore(); }
  box(c, -11.3, -34.6, 4, 4.2, '#f27478', 1.4);
}
function angkas(c, t) {
  const blue = '#2f8fd0', navy = '#27476f', skin = '#d79c70', skin2 = '#b87a50', bob = Math.sin(t * 2.7) * .5, sway = Math.sin(t * 1.9);
  shadow(c, 60);
  wheel(c, -38); wheel(c, 42);
  c.save(); c.translate(0, bob);
  line(c, [31, -62, 36, -40, 42, -16], '#9aa5b0', 4.2); line(c, [-38, -16, -4, -21], '#8993a0', 5); line(c, [-45, -12, -10, -15], '#c3cbd2', 5);   // fork, swing arm, exhaust
  box(c, -9, -33, 25, 19, '#6d7480', 5); for (const y of [-28, -23, -18]) line(c, [-4, y, 9, y], '#a2aab4', 1.4);
  c.beginPath(); c.moveTo(-50, -51); c.lineTo(8, -46); c.quadraticCurveTo(20, -32, 28, -59); c.lineTo(38, -59); c.quadraticCurveTo(38, -28, 26, -21); c.quadraticCurveTo(12, -19, 3, -31); c.lineTo(-30, -35); c.closePath(); c.fillStyle = blue; c.fill();
  c.beginPath(); c.arc(42, -16, 19, -2.5, -.5); c.strokeStyle = navy; c.lineWidth = 4; c.lineCap = 'butt'; c.stroke();
  box(c, -46, -52, 66, 7, '#3b333f', 3.5); dot(c, -49, -48, 3.2, '#ef5b50');
  // the driver
  line(c, [13, -48, 28, -42, 23, -21], '#4a5270', 8.6); oval(c, 26, -18.6, 6.8, 3.2, '#3b333f');
  c.beginPath(); c.moveTo(1, -47); c.quadraticCurveTo(0, -84, 14, -85); c.quadraticCurveTo(26, -84, 24, -47); c.closePath(); c.fillStyle = blue; c.fill(); box(c, 2, -59, 22.4, 3, '#d8f06a', 1);
  helmeted(c, 17, -98, skin2, blue, '#fffaf0');
  line(c, [17, -77, 21, -65], '#2780bd', 8); line(c, [21, -65, 30, -66], skin2, 5.4); line(c, [27, -63, 33, -69], '#3b333f', 3.6); dot(c, 31, -66.4, 3.5, skin2);
  line(c, [31, -67, 28, -78], '#6d7480', 1.4); oval(c, 27.6, -80, 2.8, 4, '#cfe6f2', .2); box(c, 33, -64, 8, 10, '#fff1bf', 3.5);
  // the winner, right behind, with the box under her arm
  c.beginPath(); c.moveTo(-25, -90); c.quadraticCurveTo(-40, -80, -35 - sway * 1.2, -64); c.quadraticCurveTo(-24, -66, -17, -84); c.closePath(); c.fillStyle = '#3a2723'; c.fill();
  c.beginPath(); c.moveTo(-31, -48); c.quadraticCurveTo(-34, -84, -19, -85); c.quadraticCurveTo(-5, -84, -6, -48); c.closePath(); c.fillStyle = '#d8576a'; c.fill();
  helmeted(c, -18, -98, skin, '#f2c14e', '#fff6dc', true);
  line(c, [-18, -48, 3, -41, -3, -19], '#54496b', 8.6); oval(c, 0, -16.6, 6.8, 3.2, '#c8564c');
  c.save(); c.translate(-25, -40); c.rotate(-.05); airFryer(c, sway); c.restore();
  // her arm comes down over the box, elbow back, and holds it against her by the front edge
  line(c, [-32, -58.5, -12, -50.5], skin, 6); dot(c, -10.4, -50, 4.1, skin);
  for (const q of [-1.9, .5, 2.9]) line(c, [-9.4, -50.4 + q, -6.4, -49.8 + q], skin, 2.3);
  line(c, [-19.5, -77.5, -32.5, -59.5, -25.5, -56.2], '#c94a5e', 8.4); line(c, [-24.6, -59.6, -26.6, -52.8], '#a93a4e', 1.3);
  c.restore();
}

/* ---------- the sleeping dog and the two cats ---------- */
// Two joints a leg. p is how far through the stride, stride how wide it swings (0 is standing).
function leg(c, x, y, len, p, stride, col, w) {
  const a = Math.sin(p) * stride, bend = Math.max(0, Math.cos(p)) * stride * 1.2, h = len / 2;
  const kx = x + Math.sin(a) * h, ky = y + Math.cos(a) * h, fx = kx + Math.sin(a - bend) * h, fy = ky + Math.cos(a - bend) * h;
  line(c, [x, y, kx, ky, fx, fy], col, w); oval(c, fx + w * .22, fy, w * .72, w * .46, col);
}
function face(c, x, y, r) { dot(c, x, y, r, INK); dot(c, x + r * .35, y - r * .4, r * .35, '#fff'); }

function dogAsleep(c) { // an aspin, curled up on the stones
  const coat = '#c9955f';
  oval(c, 0, 1, 34, 5, 'rgba(50,30,60,.25)'); oval(c, 0, -9, 26, 11, coat); dot(c, -23, -9, 9, coat); oval(c, -31, -6, 6, 4.4, '#e6c397'); dot(c, -36, -7, 1.7, '#4a2c25'); oval(c, -17, -13, 4, 8, '#a87446', .5);
  curve(c, 23, -8, 40, -4, 22, -1, coat, 6); c.beginPath(); c.arc(-26, -11, 2.4, .1, 3); c.strokeStyle = '#4a2c25'; c.lineWidth = 1.2; c.stroke();
}
function dogAwake(c, p, run) { // the same aspin, up and running, facing right
  const coat = '#c9955f', shade = '#ab7a4a', pale = '#e6c397', s = .82 * run, wag = Math.sin(p * 1.4) * 5;
  shadow(c, 30); c.save(); c.translate(0, -Math.abs(Math.sin(p)) * 3.4 * run); c.rotate(Math.sin(p + .6) * .05 * run);
  leg(c, -14, -23, 22, p + .5, s, shade, 4.8); leg(c, 15, -23, 22, p + 3.5, s, shade, 4.8);
  curve(c, -21, -31, -33, -34, -35, -46 + wag, coat, 5);
  oval(c, -1, -27, 23, 9, coat); oval(c, 12, -27, 11, 10.4, coat); oval(c, 8, -21, 13, 4.4, pale);
  leg(c, -16, -23, 22, p, s, coat, 5.6); leg(c, 13, -22, 21, p + 3, s, coat, 5.4);
  line(c, [16, -32, 25, -42], coat, 12); dot(c, 27, -45, 8.8, coat);
  poly(c, [29, -50, 41, -45.5, 41, -41, 29, -38], pale); oval(c, 37, -42.6, 5.6, 3.6, pale); dot(c, 42, -44.8, 2, '#4a2c25');
  if (run > .1) oval(c, 35.4, -37, 2.3, 3.6, '#ee8f96', .2);
  curve(c, 40.5, -41.4, 36, -38.6, 31, -40.8, INK, 1); oval(c, 20.5, -46 - run * 1.6, 3.8, 7.6, '#a87446', .5 + run * .45); face(c, 31, -47.4, 1.6);
  c.restore();
}
const CREAM = '#efe2d0', GINGER = '#d99a62';
function catAsleep(c) { // dozing where it sits
  oval(c, 0, -11, 10, 13, CREAM); dot(c, 0, -28, 8, CREAM); poly(c, [-8, -30, -7, -41, -1, -35], CREAM); poly(c, [8, -30, 7, -41, 1, -35], GINGER); curve(c, 8, -3, 22, -2, 20, -16, GINGER, 4.5);
  for (const s of [-3, 3]) { c.beginPath(); c.arc(s, -28, 1.6, .1, 3); c.strokeStyle = '#5a3a30'; c.lineWidth = 1; c.stroke(); }
}
function catAwake(c, p, run) { // tail up, facing right
  const s = .95 * run, shade = '#d3c3b0', sway = Math.sin(p * .8) * 3;
  shadow(c, 23); c.save(); c.translate(0, -Math.abs(Math.sin(p)) * 3.6 * run); c.rotate(Math.sin(p + .5) * .07 * run);
  leg(c, -11, -16, 15, p + .5, s, shade, 3.8); leg(c, 11, -16, 15, p + 3.5, s, shade, 3.8);
  c.beginPath(); c.moveTo(-15, -21); c.bezierCurveTo(-28, -20, -25, -36, -32 + sway, -41); c.strokeStyle = GINGER; c.lineWidth = 4.4; c.lineCap = 'round'; c.stroke();
  oval(c, -1, -19, 18, 7.6, CREAM); oval(c, -5, -23, 9, 3.6, GINGER, -.06);
  leg(c, -12, -16, 15, p, s, CREAM, 4.4); leg(c, 10, -16, 15, p + 3, s, CREAM, 4.2);
  poly(c, [12, -32, 11.4, -42, 18.4, -36], GINGER); poly(c, [19, -36, 25.4, -42, 25.6, -32], CREAM); dot(c, 18.6, -29, 8.4, CREAM);
  face(c, 17, -30, 1.5); face(c, 23.4, -30, 1.5); poly(c, [19.4, -27.6, 21.8, -27.6, 20.6, -26.2], '#d98a86'); curve(c, 18.6, -25, 20.6, -23.6, 22.8, -25, INK, .9);
  c.restore();
}

/* ---------- the church clock, on the viewer's own time ---------- */
export const CLOCK = { x: 1930, y: 360, r: 23 };
function clockHands(c, date) {
  const m = date.getMinutes() + date.getSeconds() / 60, h = date.getHours() % 12 + m / 60;
  const hand = (turn, len, w) => { const a = turn * TAU; line(c, [-Math.sin(a) * 2.5, Math.cos(a) * 2.5, Math.sin(a) * len, -Math.cos(a) * len], '#4d332f', w); };
  hand(h / 12, 11, 2.8); hand(m / 60, 17, 1.7); dot(c, 0, 0, 2.1, '#4d332f');
}

/* ---------- everyone in their place ---------- */
const VENDOR = { x: 886, y: 584 }, ANGKAS = { x: 1152, y: 600 };
// They sleep at home until the fireworks, then run between two ends of the street (from, to) in their own lane.
const sleeper = (home, lane, from, to, pace, step, asleep, awake) => ({ home, lane, from, to, pace, step, asleep, awake, x: home.x, y: home.y, v: 0, way: 1, stride: 0, up: false });
const DOG = sleeper({ x: 324, y: 562 }, 600, 70, 1720, 135, 12, dogAsleep, dogAwake);
const ANIMALS = [
  sleeper({ x: 478, y: 526 }, 590, 90, 1660, 122, 9, catAsleep, catAwake),
  sleeper({ x: 3706, y: 526 }, 596, 2230, 3770, 128, 9, catAsleep, catAwake),
  DOG,
];
let awake = false, lastT = 0;
export function wake() { awake = true; }
export function sleep() { awake = false; }       // they run home first, then lie down
function moveAnimals(t, still) {
  const dt = Math.max(0, Math.min(.05, t - lastT)); lastT = t;
  for (const a of ANIMALS) {
    if (still) { Object.assign(a, a.home, { v: 0, up: awake }); continue; }
    if (awake) {
      a.up = true;
      if (a.x > a.to) a.way = -1; else if (a.x < a.from) a.way = 1;
      a.v += (a.way * a.pace - a.v) * (1 - Math.exp(-dt * 2.6));
    } else if (a.up) {
      const gap = a.home.x - a.x; a.v += (Math.max(-420, Math.min(420, gap * 3)) - a.v) * (1 - Math.exp(-dt * 7));
      if (Math.abs(gap) < 2 && Math.abs(a.v) < 12 && Math.abs(a.y - a.home.y) < 2) { Object.assign(a, a.home, { v: 0, way: 1, up: false }); continue; }
    } else continue;
    const lane = awake || Math.abs(a.x - a.home.x) > 60 ? a.lane : a.home.y;
    a.x += a.v * dt; a.y += (lane - a.y) * (1 - Math.exp(-dt * 3)); a.stride += Math.abs(a.v) * dt / a.step;
  }
}

/* ---------- tapping them ---------- */
const JEEP = { x: 2755, y: 592 };
const LINES = {
  vendor: 'Tahoooo! Still warm, with extra sago.',
  angkas: 'First prize at the office party. She is not letting go of that box.',
  sleeper: 'Shh. He ate well tonight.',
  dog: 'The fireworks woke him up. He is not complaining.',
  jeepney: 'Pauwi na. There is always room for one more.',
};
const pokedAt = {};
// Who is under this point? Boxes are left, right and height around each one's feet, front to back.
export function lifeAt(x, y, t, still, pad = 6) {
  const boxes = [[DOG.up ? 'dog' : 'sleeper', DOG, 40, 42, DOG.up ? 56 : 28], ['angkas', ANGKAS, 54, 62, 114], ['vendor', VENDOR, 68, 68, 128], ['jeepney', JEEP, 126, 126, 168]];
  const hit = boxes.find(([, at, l, r, h]) => x > at.x - l - pad && x < at.x + r + pad && y > at.y - h - pad && y < at.y + 6 + pad);
  return hit ? { name: hit[0], line: LINES[hit[0]] } : null;
}
export function poke(name, t) { pokedAt[name] = t; }
const since = (name, t) => name in pokedAt ? t - pokedAt[name] : Infinity;

export function drawLife(c, left, right, t, still) {
  const at = (x, y, s, draw) => { if (x < left - 140 || x > right + 140) return; c.save(); c.translate(x, y); c.scale(s, s); draw(); c.restore(); };
  const hop = name => { const q = since(name, t) / .45; return still || q >= 1 ? 0 : Math.sin(q * Math.PI) * 7; };
  moveAnimals(t, still);
  const clock = still ? 0 : t;
  at(CLOCK.x, CLOCK.y, 1, () => clockHands(c, new Date()));
  const beam = since('jeepney', t); if (beam < 1.6) at(2867, 530, 1, () => glow(c, 0, 0, 62, '255,240,190', .9 * Math.sin(Math.min(1, beam / 1.6) * Math.PI)));
  at(VENDOR.x, VENDOR.y - hop('vendor'), 1, () => vendor(c, clock, since('vendor', t) < 1));
  at(ANGKAS.x, ANGKAS.y - hop('angkas'), 1, () => angkas(c, clock));
  for (const a of ANIMALS) {
    const fast = Math.min(1, Math.abs(a.v) / 90), turn = still ? 1 : a.v / 40;
    if (a.up) at(a.x, a.y - (a === DOG ? hop('dog') : 0), 1, () => { c.scale(Math.abs(turn) < .12 ? .12 * a.way : Math.max(-1, Math.min(1, turn)), 1); a.awake(c, a.stride, fast); });
    else at(a.x, a.y, 1, () => a.asleep(c));
  }
  const nap = since('sleeper', t);
  if (nap < 3 && !DOG.up) at(DOG.x - 30, DOG.y - 24, 1, () => { for (let i = 0; i < 3; i++) { // z z z
    const q = still ? .3 + i * .2 : (nap - i * .45) / 1.8; if (q <= 0 || q >= 1) continue;
    const x = -6 - q * 12 + (still ? 0 : Math.sin(q * 6) * 3), y = -q * 40, z = 3 + q * 3;
    c.globalAlpha = Math.sin(q * Math.PI); line(c, [x - z, y - z, x + z, y - z, x - z, y + z, x + z, y + z], '#fff0c4', 1.8); } c.globalAlpha = 1; });
}
// Soft pools of light, so nobody is lost in the dark before the windows are lit.
export const lifeLights = () => [[VENDOR.x, 525, 95], [ANGKAS.x, 540, 95]];

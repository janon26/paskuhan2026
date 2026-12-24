// Whoever is out on the street tonight: the taho vendor, the Angkas ride home, the dogs, and the church clock.
import { box, dot, oval, line, poly, curve, fur, glow, TAU } from './draw.js';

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

/* ---------- dogs ---------- */
// Two joints a leg. p is how far through the stride, stride how wide it swings (0 is standing).
function leg(c, x, y, len, p, stride, col, w) {
  const a = Math.sin(p) * stride, bend = Math.max(0, Math.cos(p)) * stride * 1.2, h = len / 2;
  const kx = x + Math.sin(a) * h, ky = y + Math.cos(a) * h, fx = kx + Math.sin(a - bend) * h, fy = ky + Math.cos(a - bend) * h;
  line(c, [x, y, kx, ky, fx, fy], col, w); oval(c, fx + w * .22, fy, w * .72, w * .46, col);
}
function face(c, x, y, r) { dot(c, x, y, r, INK); dot(c, x + r * .35, y - r * .4, r * .35, '#fff'); }

function tallDog(c, p, run) { // lean, long legged, a bit fluffy
  const coat = '#fbf7f0', shade = '#d9d2d6', lift = Math.abs(Math.sin(p)) * 3.4 * run;
  shadow(c, 32); c.save(); c.translate(0, -lift); c.rotate(Math.sin(p + .6) * .045 * run);
  const s = .8 * run;
  leg(c, -15, -28, 27, p + .5, s, shade, 5); leg(c, 15, -28, 27, p + 3.5, s, shade, 5);
  const wag = Math.sin(p * 1.2) * 3;
  for (let i = 0; i <= 6; i++) { const q = i / 6; fur(c, -22 - q * 17, -37 - q * 13 + q * q * 5 + wag * q, 3 + Math.sin(q * 2.7) * 3.2, 3 + Math.sin(q * 2.7) * 2.6, 7, 1.2, i % 2 ? coat : '#f1ebe6', q); }
  fur(c, -3, -34, 21, 8.6, 20, 1.3, coat); fur(c, 13, -34, 11, 11.5, 13, 1.7, coat); oval(c, -15, -32, 8.6, 9.4, coat);
  leg(c, -17, -28, 27, p, s, coat, 5.8); leg(c, 13, -27, 26, p + 3, s, coat, 5.6);
  line(c, [16, -38, 25, -51], coat, 15); fur(c, 18.5, -41, 9, 8.6, 10, 2, coat, .5); fur(c, 24, -51, 6.6, 6.4, 9, 1.4, coat);
  for (const [x, y] of [[14, -30], [18, -35], [-8, -36], [-1, -33]]) curve(c, x, y, x - 2, y + 3, x - 5, y + 3.4, shade, 1.1);
  poly(c, [20, -58, 15.5 - run * 2, -68 + run * 3, 26, -61], shade); dot(c, 27, -55, 8.2, coat);
  poly(c, [30, -59.5, 43, -54.5, 42.5, -51, 30, -48.5], coat); oval(c, 38, -52, 5.6, 3, coat); dot(c, 43.2, -54, 2, INK);
  if (run) { c.beginPath(); c.moveTo(33, -49.5); c.quadraticCurveTo(38, -46.5, 35.5, -42.5); c.quadraticCurveTo(31.5, -43, 33, -49.5); c.fillStyle = '#ee8f96'; c.fill(); } 
  curve(c, 41, -50.6, 36, -48.4, 31.5, -50.4, INK, 1);
  poly(c, [23, -60, 19 - run * 3, -70 + run * 3, 30, -62], coat); poly(c, [23.4, -61.4, 20.6 - run * 2.6, -67.6 + run * 2.4, 27.4, -62], '#efc3bd'); face(c, 31, -56.6, 1.5);
  c.restore();
}
function roundDog(c, p, run) { // short, smooth and very well fed
  const coat = '#fffbf4', shade = '#dcd4d6', lift = Math.abs(Math.sin(p)) * 2.2 * run, jig = Math.sin(p * 2) * .7 * run;
  shadow(c, 32); c.save(); c.translate(0, -lift);
  const s = .72 * run;
  leg(c, -13, -11, 11, p + .7, s, shade, 6.4); leg(c, 14, -11, 11, p + 3.7, s, shade, 6.4);
  curve(c, -25, -25, -33, -27, -34, -35 + Math.sin(p * 1.6) * 2.4, coat, 4.4);
  oval(c, -1, -20 + jig * .5, 27.5, 16.4 + jig * .5, coat); oval(c, -1, -12.5 + jig, 21, 9.4, '#f3ece8'); oval(c, 0, -23, 24, 12.6, coat); // all that belly
  leg(c, -16, -11, 11, p, s, coat, 7.2); leg(c, 12, -11, 11, p + 3, s, coat, 7.2);
  oval(c, 18, -26, 11.5, 12, coat); dot(c, 26, -32, 10.6, coat); oval(c, 25, -23.6, 8.4, 4.4, '#f3ece8');
  curve(c, 15.5, -26, 19, -21.4, 25, -19.6, shade, 1.3);
  oval(c, 34, -28.6, 6.8, 5, coat); oval(c, 38.6, -31, 2.5, 1.9, INK);
  if (run) oval(c, 33.4, -22, 2.6, 4, '#ee8f96', .2);
  curve(c, 38, -27.6, 34, -23.8, 29, -26.4, INK, 1.1);
  oval(c, 19.4, -35 + jig, 4.2, 7.4, '#e9d8cd', .5 + run * .3); face(c, 30.4, -34.4, 1.7);
  c.restore();
}
function shihTzu(c, t) { // beige, all fur, with a nub for a tail
  const coat = '#dfc49c', light = '#f3e4c8', deep = '#c19f72', wag = Math.sin(t * 9) * 1.5 * Math.max(0, Math.sin(t * .8));
  shadow(c, 31);
  fur(c, 25.5, -27 + wag, 3.7, 3.9, 7, .9, deep); fur(c, 25.3, -27.4 + wag, 2.9, 3.1, 7, .7, coat);  // the nub
  for (const x of [-9, 14]) oval(c, x, -2, 5.4, 3, light);
  fur(c, 6, -18, 20.5, 13.4, 19, 1.9, coat);
  for (let i = 0; i < 9; i++) { const x = -12 + i * 4.4; c.beginPath(); c.moveTo(x - 3.4, -14); c.quadraticCurveTo(x - 3, -5, x - .6, -1.6 - (i % 2) * 1.8); c.quadraticCurveTo(x + 3.4, -6, x + 3.6, -14); c.closePath(); c.fillStyle = i % 2 ? coat : '#d5b78c'; c.fill(); } // coat to the ground
  for (const [x, y] of [[4, -27], [11, -28], [18, -25], [8, -20], [15, -18], [21, -17]]) curve(c, x, y, x + 2.4, y + 2.6, x + 2, y + 6.4, deep, 1);
  c.save(); c.translate(-13, -28); c.rotate(Math.sin(t * .7) * .05);
  fur(c, 0, 1, 12.6, 11.8, 14, 1.8, coat);
  for (const q of [-1, 1]) { fur(c, q * 12, 3, 4.6, 10.4, 11, 1.4, deep, -q * .14); curve(c, q * 12, -3, q * 13.4, 3, q * 12.4, 9, '#a98658', .9); }
  for (const q of [-1, 0, 1]) curve(c, q * 1.6, -5, q * 4, -14, q * 8.4, -9.6, light, 3);              // hair falling both ways
  fur(c, -4, 6.4, 5.4, 4.6, 8, 1.3, light); fur(c, 4, 6.4, 5.4, 4.6, 8, 1.3, light); oval(c, 0, 10, 4, 3.2, light);
  const shut = !!t && t % 4.6 < .14;
  for (const q of [-1, 1]) if (shut) line(c, [q * 5.4 - 2, -.4, q * 5.4 + 2, -.4], INK, 1.2); else { dot(c, q * 5.4, -.6, 2.5, '#2b1d1c'); dot(c, q * 5.4 + .8, -1.5, .85, '#fff'); }
  oval(c, 0, 3.2, 2.4, 1.7, '#2b1d1c'); curve(c, 0, 4.6, -.6, 7.4, -3, 6.8, INK, .9); curve(c, 0, 4.6, .6, 7.4, 3, 6.8, INK, .9); oval(c, 0, 8.4, 1.6, 2, '#ee8f96');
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
const VENDOR = { x: 886, y: 584 }, ANGKAS = { x: 1152, y: 600 }, SHIH_TZU = { x: 3440, y: 588 };
const RUN = { x: 1960, reach: 300, pace: .36 };
// Back and forth past the church, slowing into each turn.
function runner(t, lag) {
  const a = t * RUN.pace - lag, v = Math.cos(a);
  return { x: RUN.x + Math.sin(a) * RUN.reach, flip: Math.max(-1, Math.min(1, v * 7)) || .01, run: Math.min(1, .25 + Math.abs(v) * 1.3), way: Math.sin(a) * RUN.reach * Math.sign(v) };
}
export function dogsAt(t, still) {
  if (still) return [{ x: 1905, y: 572, flip: 1, run: 0, way: 0 }, { x: 1995, y: 600, flip: -1, run: 0, way: 0 }];
  return [{ ...runner(t, 0), y: 572 }, { ...runner(t, .42), y: 602 }];
}

/* ---------- tapping them ---------- */
const SLEEPER = { x: 324, y: 562 }, JEEP = { x: 2755, y: 592 };
const LINES = {
  vendor: 'Tahoooo! Still warm, with extra sago.',
  angkas: 'First prize at the office party. She is not letting go of that box.',
  tall: 'He has run past the church forty times tonight.',
  round: 'He is also running. In his own way.',
  shihTzu: 'Her whole tail is a nub, and all of it is wagging.',
  sleeper: 'Shh. He ate well tonight.',
  jeepney: 'Pauwi na. There is always room for one more.',
};
const pokedAt = {};
// Who is under this point? Boxes are left, right and height around each one's feet, front to back.
export function lifeAt(x, y, t, still, pad = 6) {
  const [tall, round] = dogsAt(t, still);
  const boxes = [['shihTzu', SHIH_TZU, 32, 32, 48], ['round', round, 40, 40, 46], ['tall', tall, 44, 44, 70], ['angkas', ANGKAS, 54, 62, 114], ['vendor', VENDOR, 68, 68, 128], ['sleeper', SLEEPER, 40, 42, 28], ['jeepney', JEEP, 126, 126, 168]];
  const hit = boxes.find(([, at, l, r, h]) => x > at.x - l - pad && x < at.x + r + pad && y > at.y - h - pad && y < at.y + 6 + pad);
  return hit ? { name: hit[0], line: LINES[hit[0]] } : null;
}
export function poke(name, t) { pokedAt[name] = t; }
const since = (name, t) => name in pokedAt ? t - pokedAt[name] : Infinity;

export function drawLife(c, left, right, t, still) {
  const at = (x, y, s, draw) => { if (x < left - 140 || x > right + 140) return; c.save(); c.translate(x, y); c.scale(s, s); draw(); c.restore(); };
  const hop = name => { const q = since(name, t) / .45; return still || q >= 1 ? 0 : Math.sin(q * Math.PI) * 7; };
  const [tall, round] = dogsAt(t, still), clock = still ? 0 : t;
  at(CLOCK.x, CLOCK.y, 1, () => clockHands(c, new Date()));
  const beam = since('jeepney', t); if (beam < 1.6) at(2867, 530, 1, () => glow(c, 0, 0, 62, '255,240,190', .9 * Math.sin(Math.min(1, beam / 1.6) * Math.PI)));
  at(VENDOR.x, VENDOR.y - hop('vendor'), 1, () => vendor(c, clock, since('vendor', t) < 1));
  at(ANGKAS.x, ANGKAS.y - hop('angkas'), 1, () => angkas(c, clock));
  at(tall.x, tall.y - hop('tall'), 1, () => { c.scale(tall.flip, 1); tallDog(c, tall.way / 13, tall.run); });
  at(round.x, round.y - hop('round'), 1, () => { c.scale(round.flip, 1); roundDog(c, round.way / 7, round.run); });
  at(SHIH_TZU.x, SHIH_TZU.y - hop('shihTzu'), 1.1, () => shihTzu(c, clock));
  const nap = since('sleeper', t);
  if (nap < 3) at(SLEEPER.x - 30, SLEEPER.y - 24, 1, () => { for (let i = 0; i < 3; i++) { // z z z
    const q = still ? .3 + i * .2 : (nap - i * .45) / 1.8; if (q <= 0 || q >= 1) continue;
    const x = -6 - q * 12 + (still ? 0 : Math.sin(q * 6) * 3), y = -q * 40, z = 3 + q * 3;
    c.globalAlpha = Math.sin(q * Math.PI); line(c, [x - z, y - z, x + z, y - z, x - z, y + z, x + z, y + z], '#fff0c4', 1.8); } c.globalAlpha = 1; });
}
// Soft pools of light, so nobody is lost in the dark before the windows are lit.
export const lifeLights = (t, still) => [[VENDOR.x, 525, 95], [ANGKAS.x, 540, 95], [SHIH_TZU.x, 566, 62], ...dogsAt(t, still).map(d => [d.x, d.y - 25, 66])];

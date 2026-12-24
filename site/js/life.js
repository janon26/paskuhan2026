// Whoever is out on the street tonight: the taho vendor, the Angkas ride home, the dogs, and the church clock.
import { box, dot, oval, line, poly, curve, fur, TAU } from './draw.js';

const INK = '#3a2a2c';
const shadow = (c, w) => oval(c, 0, 1, w, w * .13, 'rgba(50,30,60,.3)');

/* ---------- the taho vendor ---------- */
function vendor(c, t) {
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
  const call = Math.max(0, Math.sin(t * .9)); oval(c, 0, -101.6, 2.2 + call * .5, 1.7 + call * 1.7, '#7c3230');         // "Tahooo!"
  c.restore();
}

/* ---------- an Angkas home from the office Christmas party, with first prize ---------- */
const FONT = '"Trebuchet MS", "Avenir Next", Roboto, sans-serif';
function words(c, text, x, y, size, col, max) { c.fillStyle = col; c.font = `700 ${size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(text, x, y, max); }
function wheel(c, x) { dot(c, x, -16, 16, '#3b333f'); dot(c, x, -16, 11, '#cfd6dc'); dot(c, x, -16, 9, '#544a59'); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + .3; line(c, [x, -16, x + Math.cos(a) * 9.5, -16 + Math.sin(a) * 9.5], '#cfd6dc', 1.5); } dot(c, x, -16, 3, '#eef1f3'); }
function helmeted(c, x, y, skin, col, band, grin) {
  box(c, x - 4, y + 5, 7.6, 13, skin, 3); dot(c, x, y, 10.6, skin);
  c.beginPath(); c.arc(x - .8, y - 1.6, 12.8, Math.PI * .8, -Math.PI * .1); c.quadraticCurveTo(x + 3, y - 7.4, x - 5.4, y - 4.6); c.quadraticCurveTo(x - 8, y + 1, x - 7.6, y + 7); c.closePath(); c.fillStyle = col; c.fill();
  c.beginPath(); c.arc(x - .8, y - 1.6, 10.6, Math.PI * 1.12, -Math.PI * .24); c.strokeStyle = band; c.lineWidth = 2.2; c.lineCap = 'round'; c.stroke();
  line(c, [x - 7.4, y + 5, x - 2.6, y + 10.2], '#4a3f4c', 1.3);
  for (const q of [-1, 1]) { c.beginPath(); c.arc(x + 3 + q * 4, y + 1.4, 1.9, Math.PI + .2, -.2); c.strokeStyle = '#4a2c25'; c.lineWidth = 1.2; c.stroke(); dot(c, x + 3 + q * 5.6, y + 4.2, 1.9, 'rgba(236,104,88,.38)'); }
  c.beginPath(); c.arc(x + 3, y + 4.2, grin ? 3.5 : 2.4, .1, Math.PI - .1); if (grin) { c.closePath(); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = .8; } c.stroke();
}
function airFryer(c, sway) { // a box nearly as big as she is
  box(c, -27, -104, 56, 57, '#a9764a', 2); box(c, -27, -104, 56, 55, '#e2b47c', 2); box(c, -27, -104, 56, 7, '#efc994', 2);
  box(c, -4, -103, 30, 7.4, '#f7cf5a', 1.6); words(c, '1ST PRIZE', 11, -97.3, 5.6, '#8c3a2c', 27);
  box(c, -5, -94, 31, 42, '#fff8e8', 2);
  box(c, 1, -91, 19, 23, '#4a4552', 6); oval(c, 10.5, -86.6, 6.2, 2.4, '#7d7788'); dot(c, 10.5, -86.6, 1.3, '#8fe0c0'); box(c, 3, -81.4, 15, 11, '#5f5968', 3); box(c, 7.6, -78.6, 5.8, 5, '#d9dde2', 1.6);
  words(c, 'AIR', 10.5, -60.2, 8.4, '#c2453d', 28); words(c, 'FRYER', 10.5, -53.6, 8.4, '#c2453d', 28);
  box(c, -17.5, -104, 7, 57, '#d93a45', 0); box(c, -17.5, -104, 2, 57, '#ee6a6c', 0);
  for (const q of [-1, 1]) curve(c, -14, -105, -14 + q * 3, -99, -14 + q * 8 + sway * 2, -91 + q, '#d93a45', 3.4);          // ribbon ends
  for (const q of [-1, 1]) { c.beginPath(); c.moveTo(-14, -105); c.bezierCurveTo(-14 + q * 4, -118, -14 + q * 17, -117, -14 + q * 14, -107); c.quadraticCurveTo(-14 + q * 10, -101, -14, -105); c.fillStyle = '#e84b52'; c.fill(); oval(c, -14 + q * 8.4, -108.6, 3, 2.4, '#b02a35', -q * .5); }
  box(c, -17, -108.4, 6, 6.4, '#f27478', 2);
}
function angkas(c, t) {
  const blue = '#2f8fd0', navy = '#27476f', skin = '#d79c70', skin2 = '#b87a50', bob = Math.sin(t * 2.7) * .5, sway = Math.sin(t * 1.9);
  c.save(); c.translate(8, 0); shadow(c, 78); c.restore();
  wheel(c, -46); wheel(c, 62);
  c.save(); c.translate(0, bob);
  line(c, [48, -64, 55, -40, 62, -16], '#9aa5b0', 4.4); line(c, [-46, -16, -10, -20], '#8993a0', 5); line(c, [-52, -12, -20, -15], '#c3cbd2', 5.4);   // fork, swing arm, exhaust
  box(c, -14, -33, 34, 20, '#6d7480', 5); for (const y of [-28, -23, -18]) line(c, [-9, y, 11, y], '#a2aab4', 1.4);
  c.beginPath(); c.moveTo(-64, -50); c.lineTo(14, -46); c.quadraticCurveTo(34, -28, 45, -60); c.lineTo(57, -60); c.quadraticCurveTo(56, -28, 40, -20); c.quadraticCurveTo(18, -18, 4, -31); c.lineTo(-40, -35); c.closePath(); c.fillStyle = blue; c.fill();
  curve(c, -54, -46, -20, -38, 8, -37, '#bfe3f7', 2.4); c.beginPath(); c.arc(62, -16, 19, -2.5, -.5); c.strokeStyle = navy; c.lineWidth = 4; c.lineCap = 'butt'; c.stroke();
  box(c, -58, -52, 98, 7, '#3b333f', 3.5); dot(c, -62, -47, 3.4, '#ef5b50');
  words(c, 'ANGKAS', 25, -25.4, 6.4, '#ffffff', 26);
  // the driver
  c.save(); c.translate(3.5, 0);
  line(c, [34, -48, 50, -43, 45, -21], '#4a5270', 9); oval(c, 48, -18.6, 7, 3.2, '#3b333f');
  c.beginPath(); c.moveTo(24, -47); c.quadraticCurveTo(22, -84, 36, -85); c.quadraticCurveTo(48, -84, 46, -47); c.closePath(); c.fillStyle = blue; c.fill(); box(c, 29, -59, 17, 3, '#d8f06a', 1);
  helmeted(c, 38, -98, skin2, blue, '#fffaf0'); c.restore();
  // the winner
  line(c, [-40, -49, -17, -42, -23, -19], '#54496b', 9); oval(c, -20, -16.6, 7, 3.2, '#c8564c');
  c.beginPath(); c.moveTo(-49, -90); c.quadraticCurveTo(-63, -80, -57 - sway * 1.2, -64); c.quadraticCurveTo(-46, -66, -40, -84); c.closePath(); c.fillStyle = '#3a2723'; c.fill();
  c.beginPath(); c.moveTo(-54, -48); c.quadraticCurveTo(-58, -84, -42, -85); c.quadraticCurveTo(-27, -84, -28, -48); c.closePath(); c.fillStyle = '#d8576a'; c.fill();
  c.save(); c.translate(1, -47); c.scale(1.12, 1.16); c.translate(-1, 47); airFryer(c, sway); c.restore();
  helmeted(c, -43, -98, skin, '#f2c14e', '#fff6dc', true);
  line(c, [-45, -76, -36, -58], '#d8576a', 8); line(c, [-36, -58, -8, -56], skin, 5.8); line(c, [-36, -58, -28, -57.4], '#d8576a', 8); dot(c, -7, -56, 3.8, skin);  // hugging it tight
  line(c, [43, -78, 45, -67], blue, 8); line(c, [45, -67, 51, -67], skin2, 5.4); line(c, [47, -64, 53, -70], '#3b333f', 3.6); dot(c, 51.4, -67.4, 3.6, skin2);
  line(c, [50, -68, 47, -80], '#6d7480', 1.4); oval(c, 46.6, -82, 3, 4.2, '#cfe6f2', .2);
  box(c, 53, -65, 8, 10, '#fff1bf', 3.5);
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
const VENDOR = { x: 886, y: 584 }, ANGKAS = { x: 324, y: 600 }, SHIH_TZU = { x: 3440, y: 588 };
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
export function drawLife(c, left, right, t, still) {
  const at = (x, y, s, draw) => { if (x < left - 90 || x > right + 90) return; c.save(); c.translate(x, y); c.scale(s, s); draw(); c.restore(); };
  const [tall, round] = dogsAt(t, still), clock = still ? 0 : t;
  at(CLOCK.x, CLOCK.y, 1, () => clockHands(c, new Date()));
  at(VENDOR.x, VENDOR.y, 1, () => vendor(c, clock));
  at(ANGKAS.x, ANGKAS.y, 1, () => angkas(c, clock));
  at(tall.x, tall.y, 1, () => { c.scale(tall.flip, 1); tallDog(c, tall.way / 13, tall.run); });
  at(round.x, round.y, 1, () => { c.scale(round.flip, 1); roundDog(c, round.way / 7, round.run); });
  at(SHIH_TZU.x, SHIH_TZU.y, 1.1, () => shihTzu(c, clock));
}
// Soft pools of light, so nobody is lost in the dark before the windows are lit.
export const lifeLights = (t, still) => [[VENDOR.x, 525, 95], [ANGKAS.x, 540, 95], [SHIH_TZU.x, 566, 62], ...dogsAt(t, still).map(d => [d.x, d.y - 25, 66])];

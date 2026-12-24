import { SONG, FREQ, BEAT, ROUNDS, ROUND_SECONDS } from './song.js';

// A small square-wave voice, like the chip inside old singing Christmas lights.
// The low-pass filter takes the sharp edge off so it stays gentle on phone speakers.
let ctx = null;
let master = null;
let tuneBus = null;
let on = true;

function setup() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = on ? 1 : 0;
  const soften = ctx.createBiquadFilter();
  soften.type = 'lowpass';
  soften.frequency.value = 2600;
  soften.Q.value = 0.4;
  master.connect(soften);
  soften.connect(ctx.destination);
}

// Call from inside a tap: phones only allow sound after one.
export function unlock() {
  setup();
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
}

function beep(name, when, length, out) {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = 'square';
  osc.frequency.value = FREQ[name];
  const peak = 0.085;
  env.gain.setValueAtTime(0, when);
  env.gain.linearRampToValueAtTime(peak, when + 0.012);
  env.gain.setTargetAtTime(peak * 0.55, when + 0.02, 0.09);
  env.gain.setTargetAtTime(0, when + length, 0.035);
  osc.connect(env);
  env.connect(out);
  osc.start(when);
  osc.stop(when + length + 0.3);
}

export function playNote(index, length = 0.26) {
  if (!ctx) return;
  beep(SONG[index][0], ctx.currentTime + 0.01, length, master);
}

export function playTune(delay) {
  stopTune();
  if (!ctx) return;
  tuneBus = ctx.createGain();
  tuneBus.connect(master);
  const start = ctx.currentTime + delay;
  for (let round = 0; round < ROUNDS; round++) {
    let t = start + round * ROUND_SECONDS;
    for (const [name, beats] of SONG) {
      beep(name, t, beats * BEAT * 0.78, tuneBus);
      t += beats * BEAT;
    }
  }
}

// The church bells, on notes from the tune. They stop whenever the tune would.
export function playBells(delay) {
  stopTune();
  if (!ctx) return;
  tuneBus = ctx.createGain();
  tuneBus.connect(master);
  [392, 293.66, 392, 493.88, 392].forEach((freq, i) => {
    for (const [ratio, peak, fade] of [[.5, .05, 1.5], [1, .06, 1.1], [2, .03, .6], [3, .014, .3]]) tone('sine', [freq * ratio], ctx.currentTime + delay + i * 1.5, peak, fade, tuneBus, 4.5);
  });
}

// One soft voice that slides through the given pitches, then fades.
function tone(type, freqs, when, peak, fade, out, length) {
  const osc = ctx.createOscillator(), env = ctx.createGain(), hold = length ? 0 : fade;
  const end = when + (length ?? fade * 2 + .3);
  osc.type = type;
  osc.frequency.setValueAtTime(freqs[0], when);
  freqs.slice(1).forEach((f, i) => osc.frequency.linearRampToValueAtTime(f, when + fade * (i + 1) / (freqs.length - 1)));
  env.gain.setValueAtTime(0, when);
  env.gain.linearRampToValueAtTime(peak, when + .012);
  env.gain.setTargetAtTime(0, when + .012 + hold, length ? fade : .05);
  osc.connect(env); env.connect(out);
  osc.start(when); osc.stop(end);
}

// What each character says when tapped: [voice, pitches, start, loudness, length].
const CALLS = {
  vendor: [['triangle', [330, 392], 0, .15, .16], ['triangle', [392, 440, 392, 330], .24, .16, .75]],
  angkas: [['triangle', [740], 0, .12, .07], ['triangle', [740], .17, .12, .1]],
  tall: [['sawtooth', [520, 260], 0, .1, .08], ['sawtooth', [500, 240], .22, .09, .08]],
  round: [['sawtooth', [300, 150], 0, .13, .1]],
  shihTzu: [['sawtooth', [880, 520], 0, .07, .06], ['sawtooth', [920, 560], .15, .06, .05]],
  jeepney: [['triangle', [392], 0, .1, .13], ['triangle', [494], 0, .1, .13], ['triangle', [392], .22, .1, .34], ['triangle', [494], .22, .1, .34]],
};
export function playCall(name) {
  if (ctx) for (const [type, freqs, at, peak, fade] of CALLS[name] ?? []) tone(type, freqs, ctx.currentTime + .01 + at, peak, fade, master);
}

export function stopTune() {
  if (!tuneBus) return;
  const bus = tuneBus;
  tuneBus = null;
  bus.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
  setTimeout(() => bus.disconnect(), 250);
}

export function setSound(value) {
  on = value;
  if (ctx) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.02);
}

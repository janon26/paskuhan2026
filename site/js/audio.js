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

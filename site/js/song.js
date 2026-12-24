// "We Wish You a Merry Christmas", first verse, G major, three beats to the bar.
// Each entry is [note, length in beats]. Eight full bars, so it loops cleanly.
export const SONG = [
  ['D4', 1], ['G4', 1], ['G4', .5], ['A4', .5], ['G4', .5], ['F#4', .5], ['E4', 1], ['E4', 1],
  ['E4', 1], ['A4', 1], ['A4', .5], ['B4', .5], ['A4', .5], ['G4', .5], ['F#4', 1], ['D4', 1],
  ['D4', 1], ['B4', 1], ['B4', .5], ['C5', .5], ['B4', .5], ['A4', .5], ['G4', 1], ['E4', 1],
  ['D4', .5], ['D4', .5], ['E4', 1], ['A4', 1], ['F#4', 1], ['G4', 2],
];

export const FREQ = {
  D4: 293.66, E4: 329.63, 'F#4': 369.99, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25,
};

export const BEAT = 0.42; // seconds
export const ROUNDS = 3;
export const ROUND_SECONDS = SONG.reduce((sum, [, beats]) => sum + beats, 0) * BEAT;

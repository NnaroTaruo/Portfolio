// A pentatonic scale shared by the toolkit, cassette and Wavv.
const notes = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99];
const cues = {
  tap: [0],
  hello: [3, 6],
  sending: [1, 3],
  sent: [2, 4, 5],
};

let enabled = false;
let context: AudioContext | undefined;

export function enableEffects(on: boolean) {
  enabled = on;
  if (!on && context) {
    void context.close().catch(() => {});
    context = undefined;
  }
}

// A soft pluck with a quick attack and a shorter, brighter overtone.
function pluck(audio: AudioContext, frequency: number, time: number) {
  for (const [ratio, volume, duration] of [[1, .065, .23], [2.01, .016, .095]]) {
    const oscillator = audio.createOscillator();
    const envelope = audio.createGain();
    oscillator.frequency.setValueAtTime(frequency * ratio * 1.035, time);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * ratio, time + .028);
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(volume, time + .006);
    envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
    oscillator.connect(envelope).connect(audio.destination);
    oscillator.start(time);
    oscillator.stop(time + duration);
  }
}

export function playEffect(cue: keyof typeof cues | number) {
  if (!enabled || document.hidden) return;
  try {
    const audio = context ??= new AudioContext();
    if (audio.state !== "running") void audio.resume().catch(() => {});
    const sequence = typeof cue === "number" ? [cue % notes.length] : cues[cue];
    const start = audio.currentTime;
    sequence.forEach((index, i) => pluck(audio, notes[index], start + i * .085));
  } catch {
    // Audio may be blocked. Navigation and form handling still work.
  }
}

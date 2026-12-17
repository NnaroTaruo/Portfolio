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
    lastWave = -1;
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

// Filter a short rush of white noise. The low wash arrives first, then the
// higher hiss of the foam rises and recedes. Reuse the samples between taps.
let water: AudioBuffer | undefined;
let lastWave = -1;
function surf(audio: AudioContext) {
  const start = audio.currentTime;
  if (start >= lastWave && start - lastWave < .25) return;
  lastWave = start;
  if (!water || water.sampleRate !== audio.sampleRate) {
    water = audio.createBuffer(1, Math.ceil(audio.sampleRate * 2), audio.sampleRate);
    const samples = water.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  const source = audio.createBufferSource();
  source.buffer = water;
  source.playbackRate.value = .94 + Math.random() * .12;
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(350, start);
  filter.frequency.exponentialRampToValueAtTime(4300, start + .28);
  filter.frequency.exponentialRampToValueAtTime(620, start + 1.65);
  const envelope = audio.createGain();
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(.18, start + .16);
  envelope.gain.exponentialRampToValueAtTime(.065, start + .58);
  envelope.gain.linearRampToValueAtTime(.083, start + .75);
  envelope.gain.exponentialRampToValueAtTime(.0001, start + 1.7);
  source.connect(filter).connect(envelope).connect(audio.destination);
  source.start(start);
  source.stop(start + 1.72);
}

export function playEffect(cue: keyof typeof cues | "surf" | number) {
  if (!enabled || document.hidden) return;
  try {
    const audio = context ??= new AudioContext();
    if (audio.state !== "running") void audio.resume().catch(() => {});
    if (cue === "surf") return surf(audio);
    const sequence = typeof cue === "number" ? [cue % notes.length] : cues[cue];
    const start = audio.currentTime;
    sequence.forEach((index, i) => pluck(audio, notes[index], start + i * .085));
  } catch {
    // Audio may be blocked. Navigation and form handling still work.
  }
}

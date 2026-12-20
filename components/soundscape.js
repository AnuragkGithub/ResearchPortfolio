let audioContext;
let soundscapeActive = false;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  audioContext ||= new AudioContext();
  return audioContext;
}

function playCue(kind) {
  if (!soundscapeActive || !audioContext || audioContext.state !== "running") return;

  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.gain.value = kind === "entry" ? 0.3 : 0.24;
  master.connect(audioContext.destination);

  const notes = kind === "entry"
    ? [392, 523.25, 659.25]
    : kind === "scroll"
      ? [587.33, 880]
      : [330, 440];
  const duration = kind === "entry" ? 0.62 : kind === "scroll" ? 0.3 : 0.12;
  const peak = kind === "entry" ? 0.095 : kind === "scroll" ? 0.06 : 0.045;

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    const start = now + index * (kind === "entry" ? 0.08 : 0.035);
    oscillator.type = kind === "touch" ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(frequency * (0.99 + Math.random() * 0.02), start);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(peak, start + 0.018);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  });

  if (kind === "scroll") {
    const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.22, audioContext.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = (Math.random() * 2 - 1) * 0.22;
    }

    const noise = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const envelope = audioContext.createGain();
    noise.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1500, now);
    filter.frequency.exponentialRampToValueAtTime(650, now + 0.2);
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.05, now + 0.035);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);
    noise.connect(filter);
    filter.connect(envelope);
    envelope.connect(master);
    noise.start(now);
    noise.stop(now + 0.22);
  }
}

export function startSoundscape() {
  const context = getAudioContext();
  if (!context) return;
  soundscapeActive = true;
  context.resume().then(() => playCue("entry")).catch(() => {});
}

export function stopSoundscape() {
  soundscapeActive = false;
}

export function playInteractionCue(kind) {
  playCue(kind);
}
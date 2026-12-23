let cachedWavDataUri: string | null = null;
let sharedAudioEl: HTMLAudioElement | null = null;

export function buildPianoWeddingMarchDataUri(): string {
  if (cachedWavDataUri) return cachedWavDataUri;

  const sampleRate = 22050;
  const durationSec = 6.6;
  const totalSamples = Math.floor(sampleRate * durationSec);
  const mix = new Float32Array(totalSamples);

  function addPianoNote(freq: number, startSec: number, durSec: number, vel: number) {
    const startIdx = Math.floor(startSec * sampleRate);
    const len = Math.floor((durSec + 0.45) * sampleRate);
    const endIdx = Math.min(totalSamples, startIdx + len);
    for (let i = startIdx; i < endIdx; i++) {
      const t = (i - startIdx) / sampleRate;
      const attack = Math.min(1, t / 0.008);
      const decay = Math.exp(-t * (2.6 / Math.max(0.35, durSec)));
      const env = attack * decay * vel;
      const w1 = Math.sin(2 * Math.PI * freq * t);
      const w2 = 0.42 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 4.5);
      const w3 = 0.16 * Math.sin(2 * Math.PI * freq * 3 * t) * Math.exp(-t * 7.5);
      const w4 = 0.06 * Math.sin(2 * Math.PI * freq * 4 * t) * Math.exp(-t * 11.0);
      mix[i] += (w1 + w2 + w3 + w4) * env;
    }
  }

  // Mendelssohn Wedding March (C Major, Solo Grand Piano, ~6.4s)
  const melodyNotes: [number, number, number, number][] = [
    [261.63, 0.0, 0.14, 0.24],
    [261.63, 0.14, 0.14, 0.24],
    [261.63, 0.28, 0.14, 0.26],
    [523.25, 0.42, 0.65, 0.34],
    [261.63, 1.12, 0.14, 0.24],
    [261.63, 1.26, 0.14, 0.24],
    [261.63, 1.4, 0.14, 0.26],
    [523.25, 1.54, 0.65, 0.34],
    [261.63, 2.24, 0.14, 0.24],
    [261.63, 2.38, 0.14, 0.24],
    [261.63, 2.52, 0.14, 0.26],
    [523.25, 2.66, 0.38, 0.32],
    [587.33, 3.06, 0.38, 0.32],
    [587.33, 3.46, 0.38, 0.32],
    [659.25, 3.86, 0.58, 0.36],
    [523.25, 4.48, 0.28, 0.3],
    [440.0, 4.78, 0.28, 0.28],
    [349.23, 5.08, 0.28, 0.28],
    [293.66, 5.38, 0.28, 0.28],
    [261.63, 5.68, 0.85, 0.34],
  ];
  melodyNotes.forEach(([f, s, d, v]) => addPianoNote(f, s, d, v));

  const leftHandChords: [number[], number, number, number][] = [
    [[130.81, 196.0, 261.63, 329.63], 0.42, 0.65, 0.14],
    [[130.81, 196.0, 261.63, 329.63], 1.54, 0.65, 0.14],
    [[130.81, 196.0, 261.63, 329.63], 2.66, 0.38, 0.13],
    [[146.83, 196.0, 246.94, 392.0], 3.06, 0.78, 0.13],
    [[130.81, 196.0, 261.63, 329.63], 3.86, 0.58, 0.15],
    [[174.61, 220.0, 261.63, 349.23], 4.48, 0.58, 0.13],
    [[146.83, 196.0, 246.94, 392.0], 5.08, 0.58, 0.13],
    [[130.81, 196.0, 261.63, 329.63, 523.25], 5.68, 0.9, 0.16],
  ];
  leftHandChords.forEach(([chord, s, d, v]) => {
    chord.forEach((f, idx) => addPianoNote(f, s + idx * 0.015, d, v));
  });

  const buffer = new ArrayBuffer(44 + totalSamples * 2);
  const view = new DataView(buffer);
  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + totalSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, totalSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const clamped = Math.max(-0.95, Math.min(0.95, mix[i]));
    view.setInt16(offset, Math.round(clamped * 32767), true);
    offset += 2;
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 8192;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + chunkSize)));
  }
  cachedWavDataUri = 'data:audio/wav;base64,' + btoa(binary);
  return cachedWavDataUri;
}

export function stopWeddingMarch(): void {
  if (sharedAudioEl) {
    try {
      sharedAudioEl.pause();
      sharedAudioEl.currentTime = 0;
    } catch {
      // Ignore audio pause errors in restricted contexts
    }
  }
}

export function unlockWeddingMarchAudio(): void {
  try {
    if (!sharedAudioEl) {
      sharedAudioEl = new Audio(buildPianoWeddingMarchDataUri());
      sharedAudioEl.preload = 'auto';
      sharedAudioEl.volume = 0.9;
    }
  } catch {
    // Ignore audio initialization errors
  }
}

export function playWeddingMarch(onEnded: () => void): boolean {
  stopWeddingMarch();
  unlockWeddingMarchAudio();
  if (!sharedAudioEl) return false;

  sharedAudioEl.onended = onEnded;
  try {
    sharedAudioEl.currentTime = 0;
    const playPromise = sharedAudioEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        onEnded();
      });
    }
    return true;
  } catch {
    onEnded();
    return false;
  }
}

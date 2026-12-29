const SAMPLE_RATE = 44100;

function writeString(view: DataView, offset: number, text: string): void {
  for (let index = 0; index < text.length; index += 1) {
    view.setUint8(offset + index, text.charCodeAt(index));
  }
}

function encodeWav(left: Float32Array, right: Float32Array): Blob {
  const frames = left.length;
  const buffer = new ArrayBuffer(44 + frames * 4);
  const view = new DataView(buffer);
  writeString(view, 0, "RIFF");
  view.setUint32(4, 36 + frames * 4, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 2, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 4, true);
  view.setUint16(32, 4, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, "data");
  view.setUint32(40, frames * 4, true);
  let offset = 44;
  for (let index = 0; index < frames; index += 1) {
    const l = Math.max(-1, Math.min(1, left[index] ?? 0));
    const r = Math.max(-1, Math.min(1, right[index] ?? 0));
    view.setInt16(offset, l * 0x7fff, true);
    view.setInt16(offset + 2, r * 0x7fff, true);
    offset += 4;
  }
  return new Blob([buffer], { type: "audio/wav" });
}

function noteFrequency(semitonesFromA4: number): number {
  return 440 * Math.pow(2, semitonesFromA4 / 12);
}

const PROGRESSION: number[][] = [
  [0, 3, 7], // Am
  [-4, 0, 5], // F
  [3, 7, 10], // C
  [-2, 2, 5], // G
];

/** Gera uma trilha instrumental de 8 s (90 BPM) no próprio navegador. */
export function generateMusicLoop(seconds = 8, bpm = 90): Blob {
  const frames = Math.floor(SAMPLE_RATE * seconds);
  const left = new Float32Array(frames);
  const right = new Float32Array(frames);
  const beat = 60 / bpm;
  const chordLength = beat * 2;

  for (let frame = 0; frame < frames; frame += 1) {
    const t = frame / SAMPLE_RATE;
    const chordIndex = Math.floor(t / chordLength) % PROGRESSION.length;
    const chord = PROGRESSION[chordIndex] ?? PROGRESSION[0]!;
    const beatPhase = (t % beat) / beat;

    let pad = 0;
    for (const semitone of chord) {
      const frequency = noteFrequency(semitone - 12);
      pad += Math.sin(2 * Math.PI * frequency * t) * 0.09;
      pad += Math.sin(2 * Math.PI * frequency * 2 * t) * 0.03;
    }
    const padEnvelope = 0.6 + 0.4 * Math.sin(Math.PI * ((t % chordLength) / chordLength));

    const bassFrequency = noteFrequency((chord[0] ?? 0) - 24);
    const bass = Math.sin(2 * Math.PI * bassFrequency * t) * Math.exp(-beatPhase * 3) * 0.28;

    const kick = Math.sin(2 * Math.PI * 55 * t) * Math.exp(-beatPhase * 14) * 0.5;

    const hatPhase = ((t + beat / 2) % beat) / beat;
    const hat = (Math.random() * 2 - 1) * Math.exp(-hatPhase * 60) * 0.09;

    const master = (pad * padEnvelope + bass + kick + hat) * 0.7;
    const pan = Math.sin(t * 0.6) * 0.15;
    left[frame] = master * (1 - pan);
    right[frame] = master * (1 + pan);
  }

  return encodeWav(left, right);
}

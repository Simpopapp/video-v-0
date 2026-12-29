export interface SilenceRange {
  start: number;
  end: number;
}

export interface SilenceOptions {
  thresholdDb: number;
  minSilence: number;
  windowSize: number;
}

const DEFAULTS: SilenceOptions = {
  thresholdDb: -38,
  minSilence: 0.35,
  windowSize: 0.05,
};

function rmsDb(samples: Float32Array, from: number, to: number): number {
  let sum = 0;
  for (let index = from; index < to; index += 1) {
    const value = samples[index] ?? 0;
    sum += value * value;
  }
  const rms = Math.sqrt(sum / Math.max(1, to - from));
  if (rms <= 0.0000001) return -120;
  return 20 * Math.log10(rms);
}

/** Encontra trechos silenciosos num sinal de áudio (mono). Função pura, testável. */
export function detectSilenceRanges(
  samples: Float32Array,
  sampleRate: number,
  options: Partial<SilenceOptions> = {},
): SilenceRange[] {
  const config = { ...DEFAULTS, ...options };
  const windowSamples = Math.max(1, Math.floor(sampleRate * config.windowSize));
  const ranges: SilenceRange[] = [];
  let openStart: number | null = null;

  for (let offset = 0; offset < samples.length; offset += windowSamples) {
    const end = Math.min(samples.length, offset + windowSamples);
    const db = rmsDb(samples, offset, end);
    const isSilent = db < config.thresholdDb;
    if (isSilent && openStart === null) {
      openStart = offset / sampleRate;
    }
    if (!isSilent && openStart !== null) {
      const endTime = offset / sampleRate;
      if (endTime - openStart >= config.minSilence) {
        ranges.push({ start: openStart, end: endTime });
      }
      openStart = null;
    }
  }
  if (openStart !== null) {
    const endTime = samples.length / sampleRate;
    if (endTime - openStart >= config.minSilence) {
      ranges.push({ start: openStart, end: endTime });
    }
  }
  return ranges;
}

export async function detectSilencesFromBlob(
  blob: Blob,
  options: Partial<SilenceOptions> = {},
): Promise<SilenceRange[]> {
  if (typeof window === "undefined") return [];
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return [];
  const context = new Ctor();
  try {
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    const channels = buffer.numberOfChannels;
    const length = buffer.length;
    const mono = new Float32Array(length);
    for (let channel = 0; channel < channels; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let index = 0; index < length; index += 1) {
        mono[index] = (mono[index] ?? 0) + (data[index] ?? 0) / channels;
      }
    }
    return detectSilenceRanges(mono, buffer.sampleRate, options);
  } catch {
    return [];
  } finally {
    void context.close();
  }
}

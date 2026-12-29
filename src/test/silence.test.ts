import { describe, expect, it } from "vitest";

import { detectSilenceRanges } from "@/lib/editor/silence";

const SAMPLE_RATE = 8000;

function buildSignal(pattern: { amplitude: number; seconds: number }[]): Float32Array {
  const total = pattern.reduce((sum, part) => sum + Math.round(part.seconds * SAMPLE_RATE), 0);
  const samples = new Float32Array(total);
  let offset = 0;
  for (const part of pattern) {
    const length = Math.round(part.seconds * SAMPLE_RATE);
    for (let index = 0; index < length; index += 1) {
      samples[offset + index] =
        Math.sin((index / SAMPLE_RATE) * 2 * Math.PI * 220) * part.amplitude;
    }
    offset += length;
  }
  return samples;
}

describe("detecção de silêncio", () => {
  it("encontra o trecho silencioso do meio", () => {
    const samples = buildSignal([
      { amplitude: 0.6, seconds: 1 },
      { amplitude: 0, seconds: 1 },
      { amplitude: 0.6, seconds: 1 },
    ]);
    const ranges = detectSilenceRanges(samples, SAMPLE_RATE);
    expect(ranges).toHaveLength(1);
    expect(ranges[0]?.start).toBeGreaterThan(0.9);
    expect(ranges[0]?.end).toBeLessThan(2.1);
  });

  it("ignora silêncios curtos demais", () => {
    const samples = buildSignal([
      { amplitude: 0.6, seconds: 1 },
      { amplitude: 0, seconds: 0.1 },
      { amplitude: 0.6, seconds: 1 },
    ]);
    expect(detectSilenceRanges(samples, SAMPLE_RATE)).toHaveLength(0);
  });

  it("detecta silêncio no fim do arquivo", () => {
    const samples = buildSignal([
      { amplitude: 0.5, seconds: 1 },
      { amplitude: 0, seconds: 0.8 },
    ]);
    const ranges = detectSilenceRanges(samples, SAMPLE_RATE);
    expect(ranges).toHaveLength(1);
    expect(ranges[0]?.end).toBeCloseTo(1.8, 1);
  });

  it("respeita limiar mais alto", () => {
    const samples = buildSignal([
      { amplitude: 0.05, seconds: 1 },
      { amplitude: 0.6, seconds: 1 },
    ]);
    expect(detectSilenceRanges(samples, SAMPLE_RATE, { thresholdDb: -20 })).toHaveLength(1);
    expect(detectSilenceRanges(samples, SAMPLE_RATE, { thresholdDb: -80 })).toHaveLength(0);
  });
});

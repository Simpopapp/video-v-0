import { describe, expect, it } from "vitest";

import { formatDuration, formatTimestamp, parseTimestamp } from "@/lib/editor/time";

describe("tempo", () => {
  it("formata duração em mm:ss", () => {
    expect(formatDuration(0)).toBe("0:00");
    expect(formatDuration(83.4)).toBe("1:23");
    expect(formatDuration(-4)).toBe("0:00");
  });

  it("formata timestamps de SRT e VTT", () => {
    expect(formatTimestamp(83.45, "srt")).toBe("00:01:23,450");
    expect(formatTimestamp(83.45, "vtt")).toBe("00:01:23.450");
    expect(formatTimestamp(3661.5, "srt")).toBe("01:01:01,500");
  });

  it("lê timestamps de volta", () => {
    expect(parseTimestamp("00:01:23,450")).toBeCloseTo(83.45, 3);
    expect(parseTimestamp("00:01:23.450")).toBeCloseTo(83.45, 3);
    expect(parseTimestamp("01:23,500")).toBeCloseTo(83.5, 3);
  });

  it("faz ida e volta sem perder o valor", () => {
    const value = 3725.678;
    expect(parseTimestamp(formatTimestamp(value, "srt"))).toBeCloseTo(value, 3);
  });
});

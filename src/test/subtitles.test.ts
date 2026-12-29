import { describe, expect, it } from "vitest";

import { cuesFromProject, parseSubtitles, toSrt, toVtt } from "@/lib/editor/subtitles";
import { addClip, createClip, createProject, replaceCaptionTrack } from "@/lib/editor/project";
import { DEFAULT_TEXT } from "@/lib/editor/presets";

describe("legendas", () => {
  it("exporta SRT com índices e tempos", () => {
    const srt = toSrt([
      { start: 0, duration: 2, text: "Primeira" },
      { start: 2.5, duration: 1.5, text: "Segunda" },
    ]);
    expect(srt).toContain("1\n00:00:00,000 --> 00:00:02,000\nPrimeira");
    expect(srt).toContain("2\n00:00:02,500 --> 00:00:04,000\nSegunda");
  });

  it("exporta VTT com cabeçalho", () => {
    const vtt = toVtt([{ start: 1, duration: 1, text: "Oi" }]);
    expect(vtt.startsWith("WEBVTT")).toBe(true);
    expect(vtt).toContain("00:00:01.000 --> 00:00:02.000");
  });

  it("lê SRT e VTT de volta", () => {
    const srt =
      "1\n00:00:00,000 --> 00:00:02,000\nOlá <i>mundo</i>\n\n2\n00:00:03,000 --> 00:00:04,500\nFim";
    const cues = parseSubtitles(srt);
    expect(cues).toHaveLength(2);
    expect(cues[0]?.text).toBe("Olá mundo");
    expect(cues[1]?.start).toBeCloseTo(3, 3);
    expect(cues[1]?.duration).toBeCloseTo(1.5, 3);
  });

  it("cria clipes de legenda no projeto e lê de volta", () => {
    const project = createProject("Legendas");
    const withCues = replaceCaptionTrack(project, [
      { start: 0, duration: 2, text: "Primeira" },
      { start: 2, duration: 2, text: "Segunda" },
    ]);
    const cues = cuesFromProject(withCues);
    expect(cues).toHaveLength(2);
    expect(cues[1]?.text).toBe("Segunda");
  });

  it("ignora blocos sem tempo", () => {
    expect(parseSubtitles("texto solto\nsem tempo")).toHaveLength(0);
  });

  it("usa trilha de texto comum quando não há trilha de legendas", () => {
    const project = createProject("Sem legenda");
    const textTrack = project.tracks[1]!;
    const clip = createClip({
      kind: "text",
      start: 1,
      duration: 2,
      label: "t",
      text: { ...DEFAULT_TEXT, content: "Texto" },
    });
    const withClip = addClip(project, textTrack.id, clip);
    const cues = cuesFromProject(withClip);
    expect(cues[0]?.text).toBe("Texto");
  });
});

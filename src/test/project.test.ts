import { describe, expect, it } from "vitest";

import {
  addClip,
  applySilenceCuts,
  createClip,
  createProject,
  duplicateClip,
  projectDuration,
  removeClip,
  splitClip,
  updateClip,
} from "@/lib/editor/project";
import { DEFAULT_TEXT } from "@/lib/editor/presets";

function projectWithClip(duration = 6, start = 0) {
  const project = createProject("Teste");
  const track = project.tracks[0]!;
  const clip = createClip({ kind: "color", start, duration, label: "Cena" });
  return { project: addClip(project, track.id, clip), trackId: track.id, clipId: clip.id };
}

describe("projeto", () => {
  it("cria projeto com trilhas de vídeo, texto e áudio", () => {
    const project = createProject("Meu vídeo");
    expect(project.tracks.map((track) => track.kind)).toEqual(["video", "text", "audio"]);
    expect(projectDuration(project)).toBe(0);
  });

  it("adiciona clipe e deriva a duração do projeto", () => {
    const { project } = projectWithClip(6, 2);
    expect(projectDuration(project)).toBe(8);
  });

  it("divide um clipe em dois cuja soma é a duração original", () => {
    const { project, clipId } = projectWithClip(6);
    const split = splitClip(project, clipId, 2.5);
    const clips = split.tracks[0]!.clips;
    expect(clips).toHaveLength(2);
    expect(clips[0]!.duration + clips[1]!.duration).toBeCloseTo(6, 5);
    expect(clips[1]!.start).toBeCloseTo(2.5, 5);
  });

  it("não divide fora dos limites do clipe", () => {
    const { project, clipId } = projectWithClip(4);
    expect(splitClip(project, clipId, 0.02)).toBe(project);
    expect(splitClip(project, clipId, 3.99)).toBe(project);
  });

  it("exclui com ripple fechando o buraco", () => {
    const { project, trackId, clipId } = projectWithClip(2, 0);
    const second = createClip({ kind: "color", start: 4, duration: 2, label: "Depois" });
    const withTwo = addClip(project, trackId, second);
    const result = removeClip(withTwo, clipId, true);
    const clips = result.tracks[0]!.clips;
    expect(clips).toHaveLength(1);
    expect(clips[0]!.start).toBeCloseTo(2, 5);
  });

  it("exclui sem ripple mantendo a posição", () => {
    const { project, trackId, clipId } = projectWithClip(2, 0);
    const second = createClip({ kind: "color", start: 4, duration: 2, label: "Depois" });
    const withTwo = addClip(project, trackId, second);
    const result = removeClip(withTwo, clipId, false);
    expect(result.tracks[0]!.clips[0]!.start).toBeCloseTo(4, 5);
  });

  it("duplica deslocando para o fim do original", () => {
    const { project, clipId } = projectWithClip(3, 1);
    const result = duplicateClip(project, clipId);
    const clips = result.tracks[0]!.clips;
    expect(clips).toHaveLength(2);
    expect(clips[1]!.start).toBeCloseTo(4, 5);
  });

  it("atualiza propriedades do clipe", () => {
    const { project, clipId } = projectWithClip(3);
    const result = updateClip(project, clipId, { opacity: 0.4, speed: 2 });
    expect(result.tracks[0]!.clips[0]!.opacity).toBe(0.4);
    expect(result.tracks[0]!.clips[0]!.speed).toBe(2);
  });

  it("corta silêncios e fecha as lacunas", () => {
    const { project, clipId } = projectWithClip(10, 0);
    const result = applySilenceCuts(project, clipId, [{ start: 3, end: 5 }]);
    const clips = result.tracks[0]!.clips;
    expect(clips).toHaveLength(2);
    expect(clips[0]!.duration).toBeCloseTo(3, 5);
    expect(clips[1]!.start).toBeCloseTo(3, 5);
    expect(clips[1]!.inPoint).toBeCloseTo(5, 5);
    expect(projectDuration(result)).toBeCloseTo(8, 5);
  });

  it("mantém texto padrão ao criar legenda", () => {
    const project = createProject("Legendas");
    const textTrack = project.tracks[1]!;
    const clip = createClip({
      kind: "text",
      start: 0,
      duration: 2,
      label: "oi",
      text: { ...DEFAULT_TEXT },
    });
    const result = addClip(project, textTrack.id, clip);
    expect(result.tracks[1]!.clips[0]!.text?.content).toBe(DEFAULT_TEXT.content);
  });
});

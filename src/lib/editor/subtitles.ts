import { formatTimestamp, parseTimestamp } from "./time";
import type { Project } from "./types";

export interface Cue {
  start: number;
  duration: number;
  text: string;
}

export function cuesFromProject(project: Project): Cue[] {
  const track =
    project.tracks.find(
      (item) => item.kind === "text" && item.name.toLowerCase().includes("legenda"),
    ) ?? project.tracks.find((item) => item.kind === "text");
  if (!track) return [];
  return track.clips
    .filter((clip) => clip.kind === "text" && clip.text)
    .map((clip) => ({
      start: clip.start,
      duration: clip.duration,
      text: clip.text?.content ?? "",
    }))
    .sort((a, b) => a.start - b.start);
}

export function toSrt(cues: Cue[]): string {
  return cues
    .map((cue, index) => {
      const from = formatTimestamp(cue.start, "srt");
      const to = formatTimestamp(cue.start + cue.duration, "srt");
      return `${index + 1}\n${from} --> ${to}\n${cue.text.trim()}\n`;
    })
    .join("\n");
}

export function toVtt(cues: Cue[]): string {
  const body = cues
    .map((cue) => {
      const from = formatTimestamp(cue.start, "vtt");
      const to = formatTimestamp(cue.start + cue.duration, "vtt");
      return `${from} --> ${to}\n${cue.text.trim()}\n`;
    })
    .join("\n");
  return `WEBVTT\n\n${body}`;
}

function stripTags(input: string): string {
  return input
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

export function parseSubtitles(input: string): Cue[] {
  const normalized = input.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
  const blocks = normalized.split(/\n{2,}/);
  const cues: Cue[] = [];
  for (const block of blocks) {
    const lines = block.split("\n").filter((line) => line.trim().length > 0);
    if (lines.length === 0) continue;
    const timeLineIndex = lines.findIndex((line) => line.includes("-->"));
    if (timeLineIndex === -1) continue;
    const timeLine = lines[timeLineIndex] ?? "";
    const [rawFrom, rawTo] = timeLine.split("-->");
    if (!rawFrom || !rawTo) continue;
    const start = parseTimestamp(rawFrom);
    const end = parseTimestamp(rawTo.trim().split(/\s+/)[0] ?? rawTo);
    const text = stripTags(lines.slice(timeLineIndex + 1).join(" "));
    if (!text) continue;
    cues.push({ start, duration: Math.max(0.3, end - start), text });
  }
  return cues.sort((a, b) => a.start - b.start);
}

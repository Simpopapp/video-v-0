import { DEFAULT_FILTER, DEFAULT_TEXT, isPremiumFilter } from "./presets";
import { clamp, uid } from "./time";
import type {
  AspectRatio,
  Clip,
  ClipKind,
  Project,
  Template,
  TextSettings,
  Track,
  TrackKind,
} from "./types";

export const MIN_CLIP = 0.12;

export function createTrack(kind: TrackKind, name: string): Track {
  return {
    id: uid("trk"),
    kind,
    name,
    muted: false,
    hidden: false,
    locked: false,
    clips: [],
  };
}

export interface ClipInit {
  kind: ClipKind;
  start: number;
  duration: number;
  label: string;
  mediaId?: string;
  color?: string;
  text?: TextSettings | null;
  inPoint?: number;
  premium?: boolean;
}

export function createClip(init: ClipInit): Clip {
  return {
    id: uid("clp"),
    kind: init.kind,
    start: Math.max(0, init.start),
    duration: Math.max(MIN_CLIP, init.duration),
    inPoint: init.inPoint ?? 0,
    speed: 1,
    reversed: false,
    volume: 1,
    fadeIn: 0,
    fadeOut: 0,
    opacity: 1,
    transform: { x: 0, y: 0, scale: 1, rotate: 0, mirror: false },
    filter: { ...DEFAULT_FILTER },
    transition: "none",
    transitionDuration: 0.6,
    effect: "none",
    rounded: 0,
    mediaId: init.mediaId ?? "",
    text: init.text ?? null,
    color: init.color ?? "#1c1815",
    premium: init.premium ?? false,
    label: init.label,
  };
}

export function createProject(name = "Novo projeto", aspect: AspectRatio = "9:16"): Project {
  const now = Date.now();
  return {
    id: uid("prj"),
    name,
    aspect,
    background: "#0d0b0a",
    createdAt: now,
    updatedAt: now,
    tracks: [
      createTrack("video", "Principal"),
      createTrack("text", "Texto"),
      createTrack("audio", "Áudio"),
    ],
    previewQuality: "auto",
    plan: "free",
  };
}

export function projectDuration(project: Project): number {
  let end = 0;
  for (const track of project.tracks) {
    for (const clip of track.clips) {
      end = Math.max(end, clip.start + clip.duration);
    }
  }
  return end;
}

export function allClips(project: Project): Clip[] {
  return project.tracks.flatMap((track) => track.clips);
}

export function findClip(project: Project, clipId: string): { track: Track; clip: Clip } | null {
  for (const track of project.tracks) {
    const clip = track.clips.find((item) => item.id === clipId);
    if (clip) return { track, clip };
  }
  return null;
}

export function clipActiveAt(clip: Clip, time: number): boolean {
  return time >= clip.start && time < clip.start + clip.duration;
}

function touch(project: Project): Project {
  return { ...project, updatedAt: Date.now() };
}

function sortClips(clips: Clip[]): Clip[] {
  return [...clips].sort((a, b) => a.start - b.start);
}

export function addClip(project: Project, trackId: string, clip: Clip): Project {
  return touch({
    ...project,
    tracks: project.tracks.map((track) =>
      track.id === trackId ? { ...track, clips: sortClips([...track.clips, clip]) } : track,
    ),
  });
}

export function addClips(project: Project, additions: { trackId: string; clip: Clip }[]): Project {
  const next = additions.reduce((acc, item) => addClip(acc, item.trackId, item.clip), project);
  return touch(next);
}

export function updateClip(project: Project, clipId: string, patch: Partial<Clip>): Project {
  return touch({
    ...project,
    tracks: project.tracks.map((track) => ({
      ...track,
      clips: track.clips.map((clip) => (clip.id === clipId ? { ...clip, ...patch } : clip)),
    })),
  });
}

export function updateClipFilter(
  project: Project,
  clipId: string,
  patch: Partial<Clip["filter"]>,
): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  return updateClip(project, clipId, { filter: { ...found.clip.filter, ...patch } });
}

export function removeClip(project: Project, clipId: string, ripple: boolean): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  const removedEnd = found.clip.start + found.clip.duration;
  const gap = found.clip.duration;
  return touch({
    ...project,
    tracks: project.tracks.map((track) => {
      const without = track.clips.filter((clip) => clip.id !== clipId);
      if (!ripple || track.id !== found.track.id) {
        return { ...track, clips: without };
      }
      return {
        ...track,
        clips: without.map((clip) =>
          clip.start >= removedEnd - 1e-3
            ? { ...clip, start: Math.max(0, clip.start - gap) }
            : clip,
        ),
      };
    }),
  });
}

function resolveCollision(clips: Clip[], moving: Clip, desiredStart: number): number {
  const others = clips.filter((clip) => clip.id !== moving.id).sort((a, b) => a.start - b.start);
  let start = Math.max(0, desiredStart);
  let shifted = true;
  let guard = 0;
  while (shifted && guard < 200) {
    shifted = false;
    guard += 1;
    for (const other of others) {
      const overlapStart = start < other.start + other.duration - 1e-3;
      const overlapEnd = start + moving.duration > other.start + 1e-3;
      if (overlapStart && overlapEnd) {
        start = other.start + other.duration;
        shifted = true;
      }
    }
  }
  return start;
}

export function moveClip(
  project: Project,
  clipId: string,
  desiredStart: number,
  targetTrackId?: string,
): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  const targetTrack = targetTrackId
    ? project.tracks.find((track) => track.id === targetTrackId)
    : found.track;
  if (!targetTrack || targetTrack.locked) return project;
  if (
    targetTrack.kind !== found.track.kind &&
    !(targetTrack.kind === "video" && found.clip.kind === "text")
  ) {
    return project;
  }
  const moving: Clip = { ...found.clip };
  const start = resolveCollision(targetTrack.clips, moving, desiredStart);
  moving.start = start;
  return touch({
    ...project,
    tracks: project.tracks.map((track) => {
      const without = track.clips.filter((clip) => clip.id !== clipId);
      if (track.id === targetTrack.id) {
        return { ...track, clips: sortClips([...without, moving]) };
      }
      return { ...track, clips: without };
    }),
  });
}

export function trimClip(
  project: Project,
  clipId: string,
  edge: "start" | "end",
  time: number,
): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  const clip = found.clip;
  const end = clip.start + clip.duration;
  if (edge === "start") {
    const earliest = clip.start - clip.inPoint / Math.max(0.1, clip.speed);
    const nextStart = clamp(time, Math.max(0, earliest), end - MIN_CLIP);
    const delta = nextStart - clip.start;
    return updateClip(project, clipId, {
      start: nextStart,
      duration: clip.duration - delta,
      inPoint: Math.max(0, clip.inPoint + delta * clip.speed),
    });
  }
  const nextEnd = Math.max(clip.start + MIN_CLIP, time);
  return updateClip(project, clipId, { duration: nextEnd - clip.start });
}

export function splitClip(project: Project, clipId: string, at: number): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  const clip = found.clip;
  const end = clip.start + clip.duration;
  if (at <= clip.start + MIN_CLIP || at >= end - MIN_CLIP) return project;
  const leftDuration = at - clip.start;
  const left: Clip = { ...clip, duration: leftDuration };
  const right: Clip = {
    ...clip,
    id: uid("clp"),
    start: at,
    duration: end - at,
    inPoint: clip.inPoint + leftDuration * clip.speed,
  };
  return touch({
    ...project,
    tracks: project.tracks.map((track) =>
      track.id === found.track.id
        ? {
            ...track,
            clips: sortClips([...track.clips.filter((item) => item.id !== clipId), left, right]),
          }
        : track,
    ),
  });
}

export function duplicateClip(project: Project, clipId: string): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  const copy: Clip = {
    ...found.clip,
    id: uid("clp"),
    start: found.clip.start + found.clip.duration,
    filter: { ...found.clip.filter },
    transform: { ...found.clip.transform },
    text: found.clip.text ? { ...found.clip.text } : null,
  };
  copy.start = resolveCollision(found.track.clips, copy, copy.start);
  return addClip(project, found.track.id, copy);
}

export function setTrack(project: Project, trackId: string, patch: Partial<Track>): Project {
  return touch({
    ...project,
    tracks: project.tracks.map((track) => (track.id === trackId ? { ...track, ...patch } : track)),
  });
}

export function addTrack(project: Project, kind: TrackKind): Project {
  const label = kind === "video" ? "Sobreposição" : kind === "text" ? "Legendas" : "Música";
  const count = project.tracks.filter((track) => track.kind === kind).length + 1;
  return touch({
    ...project,
    tracks: [...project.tracks, createTrack(kind, `${label} ${count}`)],
  });
}

export function removeTrack(project: Project, trackId: string): Project {
  const remaining = project.tracks.filter((track) => track.id !== trackId);
  if (!remaining.some((track) => track.kind === "video")) {
    remaining.unshift(createTrack("video", "Principal"));
  }
  return touch({ ...project, tracks: remaining });
}

export function setAspect(project: Project, aspect: AspectRatio): Project {
  return touch({ ...project, aspect });
}

export function applyTemplate(project: Project, template: Template): Project {
  const videoTrack = createTrack("video", "Principal");
  const textTrack = createTrack("text", "Texto");
  const audioTrack = createTrack("audio", "Áudio");
  let cursor = 0;
  template.scenes.forEach((scene, index) => {
    videoTrack.clips.push(
      createClip({
        kind: "color",
        start: cursor,
        duration: scene.duration,
        label: `Cena ${index + 1}`,
        color: scene.color,
        premium: template.premium,
      }),
    );
    textTrack.clips.push(
      createClip({
        kind: "text",
        start: cursor,
        duration: scene.duration,
        label: scene.text.slice(0, 22),
        premium: template.premium,
        text: {
          ...DEFAULT_TEXT,
          content: scene.text,
          size: scene.text.length > 22 ? 5 : 7,
        },
      }),
    );
    cursor += scene.duration;
  });
  return touch({
    ...project,
    name: project.name,
    aspect: template.aspect,
    background: template.palette[1],
    tracks: [videoTrack, textTrack, audioTrack],
  });
}

export function replaceCaptionTrack(
  project: Project,
  cues: { start: number; duration: number; text: string }[],
): Project {
  const track =
    project.tracks.find(
      (item) => item.kind === "text" && item.name.toLowerCase().includes("legenda"),
    ) ?? createTrack("text", "Legendas");
  const clips = cues.map((cue) =>
    createClip({
      kind: "text",
      start: cue.start,
      duration: Math.max(MIN_CLIP, cue.duration),
      label: cue.text.slice(0, 22),
      text: {
        ...DEFAULT_TEXT,
        content: cue.text,
        size: 5.5,
        background: "#100d0a",
        animation: "pop",
      },
    }),
  );
  const exists = project.tracks.some((item) => item.id === track.id);
  return touch({
    ...project,
    tracks: exists
      ? project.tracks.map((item) => (item.id === track.id ? { ...item, clips } : item))
      : [...project.tracks, { ...track, clips }],
  });
}

export function applySilenceCuts(
  project: Project,
  clipId: string,
  ranges: { start: number; end: number }[],
): Project {
  const found = findClip(project, clipId);
  if (!found) return project;
  const clip = found.clip;
  const mediaStart = clip.inPoint;
  const mediaEnd = clip.inPoint + clip.duration * clip.speed;
  const cuts = ranges
    .map((range) => ({
      start: Math.max(mediaStart, range.start),
      end: Math.min(mediaEnd, range.end),
    }))
    .filter((range) => range.end - range.start > 0.05)
    .sort((a, b) => a.start - b.start);
  if (cuts.length === 0) return project;

  const segments: { start: number; end: number }[] = [];
  let cursor = mediaStart;
  for (const cut of cuts) {
    if (cut.start > cursor) segments.push({ start: cursor, end: cut.start });
    cursor = Math.max(cursor, cut.end);
  }
  if (cursor < mediaEnd) segments.push({ start: cursor, end: mediaEnd });
  if (segments.length === 0) return project;

  let timelineCursor = clip.start;
  const clips: Clip[] = segments.map((segment) => {
    const duration = (segment.end - segment.start) / Math.max(0.1, clip.speed);
    const next: Clip = {
      ...clip,
      id: uid("clp"),
      start: timelineCursor,
      duration,
      inPoint: segment.start,
    };
    timelineCursor += duration;
    return next;
  });

  return touch({
    ...project,
    tracks: project.tracks.map((track) =>
      track.id === found.track.id
        ? {
            ...track,
            clips: sortClips([...track.clips.filter((item) => item.id !== clipId), ...clips]),
          }
        : track,
    ),
  });
}

export function premiumItems(project: Project): string[] {
  const labels = new Set<string>();
  for (const clip of allClips(project)) {
    if (clip.premium) labels.add(clip.label);
    if (isPremiumFilter(clip.filter.preset)) labels.add(`Filtro ${clip.filter.preset}`);
    if (clip.transition === "spin" || clip.transition === "glitch") {
      labels.add(`Transição ${clip.transition}`);
    }
  }
  return [...labels];
}

export function ensureTracks(project: Project): Project {
  if (project.tracks.some((track) => track.kind === "video")) return project;
  return { ...project, tracks: [createTrack("video", "Principal"), ...project.tracks] };
}

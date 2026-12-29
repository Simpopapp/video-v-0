import { getImage, getVideo } from "./media";
import { exportSize } from "./presets";
import { drawFrame } from "./render";
import { syncMedia } from "./sync";
import { clamp } from "./time";
import type { Project } from "./types";

const MIME_CANDIDATES = [
  "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
  "video/mp4",
  "video/webm;codecs=vp9,opus",
  "video/webm;codecs=vp8,opus",
  "video/webm",
];

let audioContext: AudioContext | null = null;
let streamDestination: MediaStreamAudioDestinationNode | null = null;
const mediaSources = new WeakMap<HTMLMediaElement, MediaElementAudioSourceNode>();

function projectHasAudio(project: Project): boolean {
  return project.tracks.some((track) =>
    track.clips.some(
      (clip) => clip.mediaId.length > 0 && (clip.kind === "video" || clip.kind === "audio"),
    ),
  );
}

/**
 * A trilha de áudio só entra no arquivo quando existe mídia com som e o contexto
 * está realmente rodando: uma trilha muda faz o MediaRecorder encerrar a gravação
 * antes do fim.
 */
async function ensureAudioGraph(project: Project): Promise<MediaStreamAudioDestinationNode | null> {
  if (typeof window === "undefined") return null;
  if (!projectHasAudio(project)) return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioContext) {
    audioContext = new Ctor();
  }
  if (audioContext.state !== "running") {
    try {
      await audioContext.resume();
    } catch {
      return null;
    }
  }
  if (audioContext.state !== "running") return null;
  if (!streamDestination) {
    streamDestination = audioContext.createMediaStreamDestination();
    const keepAlive = audioContext.createConstantSource();
    const gain = audioContext.createGain();
    gain.gain.value = 0.0001;
    keepAlive.connect(gain);
    gain.connect(streamDestination);
    keepAlive.start();
  }
  return streamDestination;
}

function connectMedia(element: HTMLMediaElement): void {
  if (!audioContext || !streamDestination) return;
  if (mediaSources.has(element)) return;
  try {
    const source = audioContext.createMediaElementSource(element);
    source.connect(streamDestination);
    source.connect(audioContext.destination);
    mediaSources.set(element, source);
  } catch {
    // elemento já ligado a outro contexto: segue sem áudio na exportação
  }
}

export function pickMimeType(): { mimeType: string; extension: string } {
  if (typeof MediaRecorder === "undefined") {
    return { mimeType: "", extension: "webm" };
  }
  for (const candidate of MIME_CANDIDATES) {
    if (MediaRecorder.isTypeSupported(candidate)) {
      return {
        mimeType: candidate,
        extension: candidate.startsWith("video/mp4") ? "mp4" : "webm",
      };
    }
  }
  return { mimeType: "", extension: "webm" };
}

export function estimateBytes(width: number, height: number, fps: number, seconds: number): number {
  const videoBps = clamp(width * height * fps * 0.12, 2_000_000, 16_000_000);
  const audioBps = 128_000;
  return ((videoBps + audioBps) / 8) * Math.max(0.1, seconds);
}

export interface ExportRequest {
  project: Project;
  height: number;
  fps: number;
  from: number;
  to: number;
  onProgress: (value: number) => void;
  shouldCancel: () => boolean;
}

export interface ExportResult {
  blob: Blob;
  extension: string;
  mimeType: string;
}

export async function exportVideo(request: ExportRequest): Promise<ExportResult> {
  const { project, height, fps, from, to, onProgress, shouldCancel } = request;
  const size = exportSize(project.aspect, height);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponível neste navegador");

  const stream = canvas.captureStream(fps);
  const destination = await ensureAudioGraph(project);
  if (destination) {
    const track = destination.stream.getAudioTracks()[0];
    if (track) stream.addTrack(track);
  }

  const { mimeType, extension } = pickMimeType();
  const videoBps = clamp(size.width * size.height * fps * 0.12, 2_000_000, 16_000_000);
  const recorder = new MediaRecorder(stream, {
    ...(mimeType ? { mimeType } : {}),
    videoBitsPerSecond: videoBps,
    audioBitsPerSecond: 128_000,
  });

  for (const track of project.tracks) {
    for (const clip of track.clips) {
      if (!clip.mediaId) continue;
      if (clip.kind !== "video" && clip.kind !== "audio") continue;
      const element = getVideo(clip.id, clip.mediaId);
      if (element) connectMedia(element);
    }
  }

  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  const media = { getVideo, getImage };
  syncMedia(project, from, true);
  drawFrame(ctx, project, from, media);
  recorder.start(200);

  const duration = Math.max(0.2, to - from);
  await new Promise<void>((resolve) => {
    const startedAt = performance.now();
    const step = () => {
      const elapsed = (performance.now() - startedAt) / 1000;
      const time = from + elapsed;
      if (shouldCancel() || time >= to) {
        syncMedia(project, to, false);
        drawFrame(ctx, project, Math.min(to - 0.001, Math.max(from, time)), media);
        onProgress(1);
        resolve();
        return;
      }
      syncMedia(project, time, true);
      drawFrame(ctx, project, time, media);
      onProgress(clamp(elapsed / duration, 0, 1));
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  recorder.stop();
  await stopped;
  stream.getTracks().forEach((track) => track.stop());
  syncMedia(project, from, false);

  return {
    blob: new Blob(chunks, { type: mimeType || "video/webm" }),
    extension,
    mimeType: mimeType || "video/webm",
  };
}

export async function exportFrameBlob(
  project: Project,
  time: number,
  height = 1080,
): Promise<Blob | null> {
  const size = exportSize(project.aspect, height);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  syncMedia(project, time, false);
  drawFrame(ctx, project, time, { getVideo, getImage });
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

import { getMedia, putMedia } from "./storage";
import { uid } from "./time";
import type { MediaAsset } from "./types";

const urlCache = new Map<string, string>();
const imageCache = new Map<string, HTMLImageElement>();
const videoCache = new Map<string, HTMLVideoElement>();
const pendingLoads = new Map<string, Promise<string | null>>();

export function mediaKindFromType(type: string): "video" | "image" | "audio" | null {
  if (type.startsWith("video/")) return "video";
  if (type.startsWith("image/")) return "image";
  if (type.startsWith("audio/")) return "audio";
  return null;
}

function probeVideo(url: string): Promise<{ duration: number; width: number; height: number }> {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    const done = (duration: number, width: number, height: number) => {
      video.src = "";
      resolve({ duration: Number.isFinite(duration) ? duration : 0, width, height });
    };
    video.onloadedmetadata = () => {
      done(video.duration, video.videoWidth, video.videoHeight);
    };
    video.onerror = () => done(0, 0, 0);
    video.src = url;
  });
}

function probeAudio(url: string): Promise<{ duration: number }> {
  return new Promise((resolve) => {
    const audio = document.createElement("audio");
    audio.preload = "metadata";
    const done = (duration: number) => {
      audio.src = "";
      resolve({ duration: Number.isFinite(duration) ? duration : 0 });
    };
    audio.onloadedmetadata = () => done(audio.duration);
    audio.onerror = () => done(0);
    audio.src = url;
  });
}

function probeImage(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => resolve({ width: 0, height: 0 });
    image.src = url;
  });
}

export async function importMediaFile(file: File): Promise<MediaAsset | null> {
  const kind = mediaKindFromType(file.type);
  if (!kind) return null;
  const id = uid("med");
  const url = URL.createObjectURL(file);
  let duration = 0;
  let width = 0;
  let height = 0;
  if (kind === "video") {
    const meta = await probeVideo(url);
    duration = meta.duration;
    width = meta.width;
    height = meta.height;
  } else if (kind === "audio") {
    duration = (await probeAudio(url)).duration;
  } else {
    const meta = await probeImage(url);
    width = meta.width;
    height = meta.height;
    duration = 5;
  }
  await putMedia(id, file);
  urlCache.set(id, url);
  return { id, name: file.name, kind, duration, width, height };
}

export function hasUrl(mediaId: string): boolean {
  return urlCache.has(mediaId);
}

export function mediaUrl(mediaId: string): string | undefined {
  return urlCache.get(mediaId);
}

export function registerMediaBlob(id: string, blob: Blob): void {
  urlCache.set(id, URL.createObjectURL(blob));
}

export async function ensureMediaUrl(mediaId: string): Promise<string | null> {
  const cached = urlCache.get(mediaId);
  if (cached) return cached;
  const pending = pendingLoads.get(mediaId);
  if (pending) return pending;
  const load = (async () => {
    try {
      const blob = await getMedia(mediaId);
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      urlCache.set(mediaId, url);
      return url;
    } catch {
      return null;
    } finally {
      pendingLoads.delete(mediaId);
    }
  })();
  pendingLoads.set(mediaId, load);
  return load;
}

export function getImage(mediaId: string): HTMLImageElement | null {
  const url = urlCache.get(mediaId);
  if (!url) return null;
  const cached = imageCache.get(mediaId);
  if (cached) return cached.complete ? cached : null;
  const image = new Image();
  image.decoding = "async";
  image.src = url;
  imageCache.set(mediaId, image);
  return null;
}

export function getVideo(clipId: string, mediaId: string): HTMLVideoElement | null {
  const url = urlCache.get(mediaId);
  if (!url) return null;
  const cached = videoCache.get(clipId);
  if (cached && cached.src === url) return cached;
  const video = document.createElement("video");
  video.src = url;
  video.preload = "auto";
  video.playsInline = true;
  video.muted = false;
  videoCache.set(clipId, video);
  return video;
}

export function pauseAllVideos(except: Set<string> = new Set()): void {
  for (const [clipId, video] of videoCache) {
    if (!except.has(clipId) && !video.paused) {
      video.pause();
    }
  }
}

export function clearMediaRuntime(): void {
  for (const video of videoCache.values()) {
    video.pause();
    video.removeAttribute("src");
  }
  videoCache.clear();
  imageCache.clear();
}

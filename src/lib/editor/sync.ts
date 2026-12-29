import { getVideo, pauseAllVideos } from "./media";
import { clamp } from "./time";
import type { Project } from "./types";

function volumeAt(
  project: Project,
  time: number,
  clipVolume: number,
  fadeIn: number,
  fadeOut: number,
  start: number,
  duration: number,
): number {
  let gain = clipVolume;
  if (fadeIn > 0 && time < start + fadeIn) gain *= clamp((time - start) / fadeIn, 0, 1);
  if (fadeOut > 0) {
    const tail = start + duration - time;
    if (tail < fadeOut) gain *= clamp(tail / fadeOut, 0, 1);
  }
  void project;
  return clamp(gain, 0, 1);
}

export function syncMedia(project: Project, time: number, playing: boolean): void {
  const active = new Set<string>();
  for (const track of project.tracks) {
    for (const clip of track.clips) {
      if (!clip.mediaId) continue;
      if (clip.kind !== "video" && clip.kind !== "audio") continue;
      const isActive = time >= clip.start && time < clip.start + clip.duration;
      if (!isActive) continue;
      const element = getVideo(clip.id, clip.mediaId);
      if (!element) continue;
      active.add(clip.id);
      const expected = clip.inPoint + (time - clip.start) * clip.speed;
      const limit = Math.max(0, (Number.isFinite(element.duration) ? element.duration : 0) - 0.05);
      const gain = volumeAt(
        project,
        time,
        clip.volume,
        clip.fadeIn,
        clip.fadeOut,
        clip.start,
        clip.duration,
      );
      element.volume = gain;
      element.muted = track.muted || gain === 0;

      if (clip.reversed) {
        if (!element.paused) element.pause();
        const target = clamp(expected, 0, limit);
        if (Math.abs(element.currentTime - target) > 0.04) {
          try {
            element.currentTime = target;
          } catch {
            // elemento ainda sem metadados
          }
        }
        continue;
      }

      if (Math.abs(element.currentTime - expected) > 0.24) {
        try {
          element.currentTime = clamp(expected, 0, limit);
        } catch {
          // elemento ainda sem metadados
        }
      }
      if (playing) {
        if (element.paused) {
          const promise = element.play();
          if (promise && typeof promise.catch === "function") promise.catch(() => undefined);
        }
        element.playbackRate = clamp(clip.speed, 0.25, 4);
      } else if (!element.paused) {
        element.pause();
      }
    }
  }
  pauseAllVideos(active);
}

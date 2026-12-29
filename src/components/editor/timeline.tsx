import {
  Copy,
  Eye,
  EyeOff,
  Lock,
  Magnet,
  Minus,
  Plus,
  Scissors,
  Snowflake,
  Trash2,
  Unlock,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { mediaUrl } from "@/lib/editor/media";
import {
  MIN_CLIP,
  addTrack,
  duplicateClip,
  moveClip,
  removeClip,
  setTrack,
  splitClip,
  trimClip,
} from "@/lib/editor/project";
import { clamp, formatDuration } from "@/lib/editor/time";
import type { Clip, Project, TrackKind } from "@/lib/editor/types";
import { cn } from "@/lib/utils";

const ROW_HEIGHT: Record<TrackKind, number> = { video: 64, text: 48, audio: 52 };

interface DragState {
  clip: Clip;
  mode: "move" | "start" | "end";
  startX: number;
  start: number;
  duration: number;
}

interface PreviewState {
  id: string;
  start: number;
  duration: number;
}

export function Timeline({
  project,
  time,
  onSeek,
  selectedClipId,
  onSelectClip,
  onApply,
  onFreeze,
}: {
  project: Project;
  time: number;
  onSeek: (value: number) => void;
  selectedClipId: string | null;
  onSelectClip: (id: string | null) => void;
  onApply: (updater: (project: Project) => Project) => void;
  onFreeze: () => void;
}) {
  const [pxPerSecond, setPxPerSecond] = useState(44);
  const [snap, setSnap] = useState(true);
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const previewRef = useRef<PreviewState | null>(null);
  const scrubRef = useRef(false);

  const duration = useMemo(
    () =>
      project.tracks.reduce(
        (end, track) => Math.max(end, ...track.clips.map((clip) => clip.start + clip.duration), 0),
        0,
      ),
    [project],
  );
  const totalSeconds = Math.max(duration + 6, 12);
  const totalWidth = totalSeconds * pxPerSecond;

  const snapTargets = useMemo(() => {
    const values: { value: number; clipId: string }[] = [
      { value: 0, clipId: "" },
      { value: time, clipId: "" },
    ];
    for (const track of project.tracks) {
      for (const clip of track.clips) {
        values.push({ value: clip.start, clipId: clip.id });
        values.push({ value: clip.start + clip.duration, clipId: clip.id });
      }
    }
    return values;
  }, [project, time]);

  const snapValue = useCallback(
    (value: number, excludeId: string): number => {
      if (!snap) return value;
      const threshold = 8 / pxPerSecond;
      let best = value;
      let bestDistance = threshold;
      for (const target of snapTargets) {
        if (target.clipId === excludeId) continue;
        const distance = Math.abs(target.value - value);
        if (distance < bestDistance) {
          best = target.value;
          bestDistance = distance;
        }
      }
      return best;
    },
    [snap, pxPerSecond, snapTargets],
  );

  const updatePreview = (next: PreviewState | null) => {
    previewRef.current = next;
    setPreview(next);
  };

  const beginDrag = (event: React.PointerEvent, clip: Clip, mode: "move" | "start" | "end") => {
    if (event.button !== 0) return;
    event.stopPropagation();
    event.preventDefault();
    onSelectClip(clip.id);
    dragRef.current = {
      clip,
      mode,
      startX: event.clientX,
      start: clip.start,
      duration: clip.duration,
    };
    updatePreview({ id: clip.id, start: clip.start, duration: clip.duration });
  };

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const delta = (event.clientX - drag.startX) / pxPerSecond;
      if (drag.mode === "move") {
        const nextStart = snapValue(Math.max(0, drag.start + delta), drag.clip.id);
        updatePreview({ id: drag.clip.id, start: nextStart, duration: drag.duration });
        return;
      }
      if (drag.mode === "start") {
        const earliest = Math.max(
          0,
          drag.start - drag.clip.inPoint / Math.max(0.1, drag.clip.speed),
        );
        const maxStart = drag.start + drag.duration - MIN_CLIP;
        const nextStart = clamp(snapValue(drag.start + delta, drag.clip.id), earliest, maxStart);
        updatePreview({
          id: drag.clip.id,
          start: nextStart,
          duration: drag.start + drag.duration - nextStart,
        });
        return;
      }
      const nextEnd = Math.max(
        drag.start + MIN_CLIP,
        snapValue(drag.start + drag.duration + delta, drag.clip.id),
      );
      updatePreview({ id: drag.clip.id, start: drag.start, duration: nextEnd - drag.start });
    };

    const handleUp = () => {
      const drag = dragRef.current;
      const current = previewRef.current;
      dragRef.current = null;
      updatePreview(null);
      if (!drag || !current) return;
      if (drag.mode === "move") {
        if (Math.abs(current.start - drag.start) > 0.001) {
          onApply((projectState) => moveClip(projectState, drag.clip.id, current.start));
        }
        return;
      }
      if (drag.mode === "start") {
        if (Math.abs(current.start - drag.start) > 0.001) {
          onApply((projectState) => trimClip(projectState, drag.clip.id, "start", current.start));
        }
        return;
      }
      const nextEnd = current.start + current.duration;
      const originalEnd = drag.start + drag.duration;
      if (Math.abs(nextEnd - originalEnd) > 0.001) {
        onApply((projectState) => trimClip(projectState, drag.clip.id, "end", nextEnd));
      }
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [pxPerSecond, snapValue, onApply]);

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (!scrubRef.current) return;
      const element = document.getElementById("timeline-scroll");
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left + element.scrollLeft;
      onSeek(x / pxPerSecond);
    };
    const handleUp = () => {
      scrubRef.current = false;
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [pxPerSecond, onSeek]);

  const selected = project.tracks
    .flatMap((track) => track.clips)
    .find((clip) => clip.id === selectedClipId);

  const splitAtPlayhead = () => {
    if (selected && time > selected.start && time < selected.start + selected.duration) {
      onApply((projectState) => splitClip(projectState, selected.id, time));
      return;
    }
    onApply((projectState) => {
      let next = projectState;
      for (const track of projectState.tracks) {
        for (const clip of track.clips) {
          if (time > clip.start + MIN_CLIP && time < clip.start + clip.duration - MIN_CLIP) {
            next = splitClip(next, clip.id, time);
          }
        }
      }
      return next;
    });
  };

  const rulerStep = pxPerSecond > 90 ? 1 : pxPerSecond > 40 ? 2 : pxPerSecond > 20 ? 5 : 10;
  const ticks = Math.ceil(totalSeconds / rulerStep) + 1;

  return (
    <section className="border-t border-border bg-surface" aria-label="Linha do tempo">
      <div className="flex flex-wrap items-center gap-1 border-b border-border/70 px-2 py-1.5">
        <Button
          size="sm"
          variant={snap ? "secondary" : "ghost"}
          className="gap-1.5"
          aria-pressed={snap}
          onClick={() => setSnap((value) => !value)}
        >
          <Magnet className="size-3.5" />
          <span className="hidden sm:inline">Ímã</span>
        </Button>
        <Button size="sm" variant="ghost" className="gap-1.5" onClick={splitAtPlayhead}>
          <Scissors className="size-3.5" />
          <span className="hidden sm:inline">Dividir</span>
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="gap-1.5"
          disabled={!selected}
          onClick={() =>
            selected && onApply((projectState) => duplicateClip(projectState, selected.id))
          }
        >
          <Copy className="size-3.5" />
          <span className="hidden sm:inline">Duplicar</span>
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="gap-1.5"
          disabled={!selected}
          onClick={() =>
            selected && onApply((projectState) => removeClip(projectState, selected.id, true))
          }
        >
          <Trash2 className="size-3.5" />
          <span className="hidden sm:inline">Excluir</span>
        </Button>
        <Button size="sm" variant="ghost" className="gap-1.5" onClick={onFreeze}>
          <Snowflake className="size-3.5" />
          <span className="hidden sm:inline">Congelar</span>
        </Button>
        <div className="ml-auto flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Diminuir zoom"
            onClick={() => setPxPerSecond((value) => clamp(value - 8, 8, 160))}
          >
            <Minus className="size-4" />
          </Button>
          <span className="w-12 text-center font-mono text-[0.65rem] text-muted-foreground">
            {Math.round(pxPerSecond)}px/s
          </span>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Aumentar zoom"
            onClick={() => setPxPerSecond((value) => clamp(value + 8, 8, 160))}
          >
            <Plus className="size-4" />
          </Button>
        </div>
      </div>

      <div className="flex max-h-[34vh] min-h-[150px]">
        <div className="w-20 shrink-0 border-r border-border/70 sm:w-28">
          <div className="h-6 border-b border-border/70" />
          {project.tracks.map((track) => (
            <div
              key={track.id}
              className="flex flex-col justify-center gap-0.5 border-b border-border/60 px-1.5"
              style={{ height: ROW_HEIGHT[track.kind] }}
            >
              <div className="flex items-center gap-1">
                <span className="truncate text-[0.62rem] font-medium uppercase tracking-wider text-muted-foreground">
                  {track.name}
                </span>
              </div>
              <div className="flex items-center gap-0.5">
                {track.kind !== "text" ? (
                  <button
                    type="button"
                    aria-label={
                      track.muted ? `Ativar som de ${track.name}` : `Silenciar ${track.name}`
                    }
                    aria-pressed={track.muted}
                    className="rounded p-0.5 text-muted-foreground hover:text-foreground"
                    onClick={() =>
                      onApply((projectState) =>
                        setTrack(projectState, track.id, { muted: !track.muted }),
                      )
                    }
                  >
                    {track.muted ? <VolumeX className="size-3" /> : <Volume2 className="size-3" />}
                  </button>
                ) : null}
                <button
                  type="button"
                  aria-label={track.hidden ? `Mostrar ${track.name}` : `Ocultar ${track.name}`}
                  aria-pressed={track.hidden}
                  className="rounded p-0.5 text-muted-foreground hover:text-foreground"
                  onClick={() =>
                    onApply((projectState) =>
                      setTrack(projectState, track.id, { hidden: !track.hidden }),
                    )
                  }
                >
                  {track.hidden ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                </button>
                <button
                  type="button"
                  aria-label={track.locked ? `Desbloquear ${track.name}` : `Bloquear ${track.name}`}
                  aria-pressed={track.locked}
                  className="rounded p-0.5 text-muted-foreground hover:text-foreground"
                  onClick={() =>
                    onApply((projectState) =>
                      setTrack(projectState, track.id, { locked: !track.locked }),
                    )
                  }
                >
                  {track.locked ? <Lock className="size-3" /> : <Unlock className="size-3" />}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div id="timeline-scroll" className="relative flex-1 overflow-x-auto overflow-y-hidden">
          <div style={{ width: totalWidth }} className="relative">
            <div
              className="sticky top-0 z-20 h-6 cursor-pointer border-b border-border/70 bg-surface"
              onPointerDown={(event) => {
                scrubRef.current = true;
                const rect = event.currentTarget.getBoundingClientRect();
                onSeek((event.clientX - rect.left) / pxPerSecond);
              }}
            >
              {Array.from({ length: ticks }, (_, index) => index * rulerStep).map((second) => (
                <span
                  key={second}
                  className="absolute top-0 h-full border-l border-border/50 pl-1 font-mono text-[0.55rem] leading-6 text-muted-foreground"
                  style={{ left: second * pxPerSecond }}
                >
                  {formatDuration(second)}
                </span>
              ))}
            </div>

            {project.tracks.map((track) => (
              <div
                key={track.id}
                className="relative border-b border-border/60 bg-track/60"
                style={{ height: ROW_HEIGHT[track.kind] }}
                onPointerDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  onSelectClip(null);
                  const rect = event.currentTarget.getBoundingClientRect();
                  onSeek((event.clientX - rect.left) / pxPerSecond);
                }}
              >
                {track.clips.map((clip) => {
                  const override = preview && preview.id === clip.id ? preview : null;
                  const start = override ? override.start : clip.start;
                  const clipDuration = override ? override.duration : clip.duration;
                  const isSelected = clip.id === selectedClipId;
                  const thumb =
                    clip.kind === "image" && clip.mediaId ? mediaUrl(clip.mediaId) : undefined;
                  return (
                    <div
                      key={clip.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${clip.label}, ${formatDuration(clipDuration)}`}
                      onPointerDown={(event) => beginDrag(event, clip, "move")}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onSelectClip(clip.id);
                        }
                      }}
                      className={cn(
                        "group absolute top-1 flex items-end overflow-hidden rounded-md border text-left transition-shadow",
                        isSelected ? "border-primary ring-2 ring-primary/40" : "border-border/80",
                        track.locked ? "opacity-60" : "",
                      )}
                      style={{
                        left: start * pxPerSecond,
                        width: Math.max(16, clipDuration * pxPerSecond),
                        height: ROW_HEIGHT[track.kind] - 8,
                        backgroundColor:
                          clip.kind === "color"
                            ? clip.color
                            : isSelected
                              ? "var(--color-clip-active)"
                              : "var(--color-clip)",
                        backgroundImage: thumb ? `url(${thumb})` : undefined,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <span className="relative z-10 flex w-full items-center justify-between gap-1 px-1.5 pb-1">
                        <span className="truncate text-[0.6rem] font-medium text-white/90">
                          {clip.kind === "text" ? (clip.text?.content ?? clip.label) : clip.label}
                        </span>
                        <span className="shrink-0 font-mono text-[0.55rem] text-white/70">
                          {clipDuration.toFixed(1)}s
                        </span>
                      </span>
                      <span
                        role="presentation"
                        onPointerDown={(event) => beginDrag(event, clip, "start")}
                        className="absolute inset-y-0 left-0 z-20 w-2 cursor-ew-resize bg-white/0 hover:bg-white/30"
                      />
                      <span
                        role="presentation"
                        onPointerDown={(event) => beginDrag(event, clip, "end")}
                        className="absolute inset-y-0 right-0 z-20 w-2 cursor-ew-resize bg-white/0 hover:bg-white/30"
                      />
                    </div>
                  );
                })}
              </div>
            ))}

            <div
              className="pointer-events-none absolute bottom-0 top-0 z-30 w-px bg-primary"
              style={{ left: time * pxPerSecond }}
            >
              <span className="absolute -left-1.5 top-0 size-3 rounded-full bg-primary shadow" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 border-t border-border/70 px-2 py-1.5">
        <span className="eyebrow mr-1">Trilhas</span>
        {(["video", "text", "audio"] as TrackKind[]).map((kind) => (
          <Button
            key={kind}
            size="sm"
            variant="ghost"
            className="gap-1"
            onClick={() => onApply((projectState) => addTrack(projectState, kind))}
          >
            <Plus className="size-3" />
            {kind === "video" ? "vídeo" : kind === "text" ? "texto" : "áudio"}
          </Button>
        ))}
        <span className="ml-auto font-mono text-[0.62rem] text-muted-foreground">
          {formatDuration(duration)} ·{" "}
          {project.tracks.reduce((sum, track) => sum + track.clips.length, 0)} clipes
        </span>
      </div>
    </section>
  );
}

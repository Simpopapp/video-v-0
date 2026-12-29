import { useEffect, useRef } from "react";

import { getImage, getVideo } from "@/lib/editor/media";
import { aspectSize } from "@/lib/editor/presets";
import { drawFrame } from "@/lib/editor/render";
import { syncMedia } from "@/lib/editor/sync";
import type { Project } from "@/lib/editor/types";

export function Preview({
  project,
  time,
  playing,
  mediaVersion,
}: {
  project: Project;
  time: number;
  playing: boolean;
  mediaVersion: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const height =
    project.previewQuality === "baixa" ? 480 : project.previewQuality === "alta" ? 1080 : 720;
  const size = aspectSize(project.aspect, height);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (canvas.width !== size.width) canvas.width = size.width;
    if (canvas.height !== size.height) canvas.height = size.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    syncMedia(project, time, playing);
    drawFrame(ctx, project, time, { getVideo, getImage });
  }, [project, time, playing, mediaVersion, size.width, size.height]);

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center bg-black/50 p-3 sm:p-4">
      <canvas
        ref={canvasRef}
        width={size.width}
        height={size.height}
        aria-label="Prévia do projeto"
        className="max-h-full max-w-full rounded-lg border border-border/80 bg-black object-contain shadow-2xl shadow-black/50"
      />
    </div>
  );
}

import { filterPresetCss, fontStack } from "./presets";
import { clamp } from "./time";
import type { Clip, Project, TextSettings } from "./types";

export interface RenderMedia {
  getVideo: (clipId: string, mediaId: string) => HTMLVideoElement | null;
  getImage: (mediaId: string) => HTMLImageElement | null;
}

function easeOut(value: number): number {
  return 1 - Math.pow(1 - value, 3);
}

let noiseCanvas: HTMLCanvasElement | null = null;

function getNoise(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  if (noiseCanvas) return noiseCanvas;
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(canvas.width, canvas.height);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = 120 + Math.random() * 135;
    image.data[i] = value;
    image.data[i + 1] = value;
    image.data[i + 2] = value;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  noiseCanvas = canvas;
  return canvas;
}

function coverRect(
  sourceWidth: number,
  sourceHeight: number,
  width: number,
  height: number,
): { sx: number; sy: number; sw: number; sh: number } {
  const scale = Math.max(width / sourceWidth, height / sourceHeight);
  const sw = width / scale;
  const sh = height / scale;
  return {
    sx: (sourceWidth - sw) / 2,
    sy: (sourceHeight - sh) / 2,
    sw,
    sh,
  };
}

function roundedPath(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.max(0, Math.min(radius, Math.min(width, height) / 2));
  ctx.beginPath();
  ctx.moveTo(-width / 2 + r, -height / 2);
  ctx.lineTo(width / 2 - r, -height / 2);
  ctx.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + r);
  ctx.lineTo(width / 2, height / 2 - r);
  ctx.quadraticCurveTo(width / 2, height / 2, width / 2 - r, height / 2);
  ctx.lineTo(-width / 2 + r, height / 2);
  ctx.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - r);
  ctx.lineTo(-width / 2, -height / 2 + r);
  ctx.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + r, -height / 2);
  ctx.closePath();
}

interface Line {
  words: { text: string; width: number }[];
  width: number;
}

function layoutLines(ctx: CanvasRenderingContext2D, content: string, maxWidth: number): Line[] {
  const words = content.split(/\s+/).filter(Boolean);
  const lines: Line[] = [];
  let current: Line = { words: [], width: 0 };
  const spaceWidth = ctx.measureText(" ").width;
  for (const word of words) {
    const width = ctx.measureText(word).width;
    const projected = current.words.length === 0 ? width : current.width + spaceWidth + width;
    if (projected > maxWidth && current.words.length > 0) {
      lines.push(current);
      current = { words: [{ text: word, width }], width };
    } else {
      current.words.push({ text: word, width });
      current.width = projected;
    }
  }
  if (current.words.length > 0) lines.push(current);
  return lines.length > 0 ? lines : [{ words: [], width: 0 }];
}

function drawTextContent(
  ctx: CanvasRenderingContext2D,
  text: TextSettings,
  progress: number,
  width: number,
  height: number,
): void {
  const fontPx = Math.max(10, (text.size / 100) * height);
  const font = `${text.weight} ${fontPx}px ${fontStack(text.font)}`;
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";

  let content = text.content;
  if (text.animation === "typewriter") {
    const reveal = Math.floor(clamp(progress * 1.35, 0, 1) * content.length);
    content = content.slice(0, reveal);
  }
  if (!content.trim()) return;

  const maxWidth = width * 0.86;
  const lines = layoutLines(ctx, content, maxWidth);
  const lineHeight = fontPx * 1.16;
  const totalHeight = lines.length * lineHeight;
  const startY = -totalHeight / 2 + lineHeight / 2;

  if (text.animation === "pop") {
    const pop = clamp(progress / 0.16, 0, 1);
    const scale = 0.72 + 0.28 * easeOut(pop) + Math.sin(pop * Math.PI) * 0.06;
    ctx.scale(scale, scale);
  }
  if (text.animation === "glitch") {
    const shift = fontPx * 0.06;
    ctx.save();
    ctx.globalAlpha *= 0.55;
    ctx.fillStyle = "#ff2e63";
    lines.forEach((line, index) => {
      const y = startY + index * lineHeight;
      const x = -line.width / 2 - shift;
      ctx.fillText(line.words.map((word) => word.text).join(" "), x, y);
    });
    ctx.fillStyle = "#31e1f7";
    lines.forEach((line, index) => {
      const y = startY + index * lineHeight;
      const x = -line.width / 2 + shift;
      ctx.fillText(line.words.map((word) => word.text).join(" "), x, y);
    });
    ctx.restore();
  }

  const padding = fontPx * 0.28;
  if (text.background) {
    ctx.save();
    ctx.fillStyle = text.background;
    lines.forEach((line, index) => {
      const y = startY + index * lineHeight;
      const boxWidth = line.width + padding * 2;
      const boxHeight = fontPx * 1.24;
      const boxX = -boxWidth / 2;
      const boxY = y - boxHeight / 2;
      const radius = Math.min(boxHeight * 0.24, 16 * (height / 1080) + 6);
      ctx.beginPath();
      ctx.moveTo(boxX + radius, boxY);
      ctx.lineTo(boxX + boxWidth - radius, boxY);
      ctx.quadraticCurveTo(boxX + boxWidth, boxY, boxX + boxWidth, boxY + radius);
      ctx.lineTo(boxX + boxWidth, boxY + boxHeight - radius);
      ctx.quadraticCurveTo(
        boxX + boxWidth,
        boxY + boxHeight,
        boxX + boxWidth - radius,
        boxY + boxHeight,
      );
      ctx.lineTo(boxX + radius, boxY + boxHeight);
      ctx.quadraticCurveTo(boxX, boxY + boxHeight, boxX, boxY + boxHeight - radius);
      ctx.lineTo(boxX, boxY + radius);
      ctx.quadraticCurveTo(boxX, boxY, boxX + radius, boxY);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  if (text.animation === "neon") {
    ctx.shadowColor = text.color;
    ctx.shadowBlur = fontPx * (0.35 + 0.2 * Math.sin(progress * Math.PI * 6));
  } else if (text.shadow) {
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = fontPx * 0.18;
    ctx.shadowOffsetY = fontPx * 0.06;
  }

  const spaceWidth = ctx.measureText(" ").width;
  const karaokeIndex =
    text.animation === "karaoke"
      ? Math.floor(clamp(progress, 0, 0.999) * content.split(/\s+/).filter(Boolean).length)
      : -1;

  let wordIndex = 0;
  lines.forEach((line, lineIndex) => {
    const y = startY + lineIndex * lineHeight;
    let x = -line.width / 2;
    for (const word of line.words) {
      const active = wordIndex === karaokeIndex;
      ctx.fillStyle = active ? "#f2a94b" : text.color;
      if (text.strokeWidth > 0 && text.stroke) {
        ctx.lineWidth = text.strokeWidth * (height / 1080);
        ctx.strokeStyle = text.stroke;
        ctx.lineJoin = "round";
        ctx.strokeText(word.text, x, y);
      }
      ctx.fillText(word.text, x, y);
      x += word.width + spaceWidth;
      wordIndex += 1;
    }
  });
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

function drawClip(
  ctx: CanvasRenderingContext2D,
  clip: Clip,
  time: number,
  width: number,
  height: number,
  media: RenderMedia,
): void {
  const progress = clamp((time - clip.start) / clip.duration, 0, 1);
  let alpha = clip.opacity;
  let extraScale = 1;
  let extraRotate = 0;
  let offsetX = 0;
  let offsetY = 0;
  let wipe = 1;
  let glitch = 0;

  if (clip.fadeIn > 0 && time < clip.start + clip.fadeIn) {
    alpha *= clamp((time - clip.start) / clip.fadeIn, 0, 1);
  }
  if (clip.fadeOut > 0) {
    const tail = clip.start + clip.duration - time;
    if (tail < clip.fadeOut) alpha *= clamp(tail / clip.fadeOut, 0, 1);
  }

  if (clip.transition !== "none" && clip.transitionDuration > 0) {
    const t = clamp((time - clip.start) / clip.transitionDuration, 0, 1);
    if (t < 1) {
      const eased = easeOut(t);
      if (clip.transition === "fade") alpha *= eased;
      if (clip.transition === "zoom") {
        extraScale *= 1 + (1 - eased) * 0.35;
        alpha *= eased;
      }
      if (clip.transition === "wipe") wipe = eased;
      if (clip.transition === "spin") {
        extraRotate += (1 - eased) * -14;
        extraScale *= 1 + (1 - eased) * 0.2;
        alpha *= eased;
      }
      if (clip.transition === "glitch") {
        glitch = 1 - eased;
        alpha *= eased;
      }
    }
  }

  if (clip.effect === "shake") {
    offsetX += Math.sin(time * 41) * width * 0.008;
    offsetY += Math.cos(time * 33) * height * 0.006;
  }
  if (clip.effect === "pulse") {
    extraScale *= 1 + Math.sin(progress * Math.PI * 2) * 0.025;
  }
  if (clip.effect === "grain" || clip.effect === "flash") {
    glitch = Math.max(glitch, clip.effect === "flash" ? 0.35 : 0);
  }

  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(
    width / 2 + (clip.transform.x / 100) * width + offsetX,
    height / 2 + (clip.transform.y / 100) * height + offsetY,
  );
  ctx.rotate(((clip.transform.rotate + extraRotate) / 180) * Math.PI);
  const scale = Math.max(0.05, clip.transform.scale) * extraScale;
  ctx.scale(scale * (clip.transform.mirror ? -1 : 1), scale);

  if (clip.rounded > 0) {
    roundedPath(ctx, width, height, (clip.rounded / 100) * Math.min(width, height) * 0.35);
    ctx.clip();
  }
  if (wipe < 1) {
    ctx.beginPath();
    ctx.rect(-width / 2, -height / 2, width * wipe, height);
    ctx.clip();
  }

  const filterCss = filterPresetCss({
    ...clip.filter,
    blur: clip.filter.blur * (height / 1080),
  });
  if (filterCss) ctx.filter = filterCss;

  if (clip.kind === "video" && clip.mediaId) {
    const video = media.getVideo(clip.id, clip.mediaId);
    if (video && video.readyState >= 2 && video.videoWidth > 0) {
      const rect = coverRect(video.videoWidth, video.videoHeight, width, height);
      ctx.drawImage(
        video,
        rect.sx,
        rect.sy,
        rect.sw,
        rect.sh,
        -width / 2,
        -height / 2,
        width,
        height,
      );
    }
  } else if (clip.kind === "image" && clip.mediaId) {
    const image = media.getImage(clip.mediaId);
    if (image && image.naturalWidth > 0) {
      const rect = coverRect(image.naturalWidth, image.naturalHeight, width, height);
      ctx.drawImage(
        image,
        rect.sx,
        rect.sy,
        rect.sw,
        rect.sh,
        -width / 2,
        -height / 2,
        width,
        height,
      );
    }
  } else if (clip.kind === "audio") {
    ctx.fillStyle = "rgba(0,0,0,0)";
    ctx.fillRect(-width / 2, -height / 2, width, height);
  } else if (clip.kind === "color") {
    ctx.fillStyle = clip.color;
    ctx.fillRect(-width / 2, -height / 2, width, height);
    const gradient = ctx.createLinearGradient(0, -height / 2, 0, height / 2);
    gradient.addColorStop(0, "rgba(0,0,0,0.05)");
    gradient.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = gradient;
    ctx.fillRect(-width / 2, -height / 2, width, height);
  } else if (clip.kind === "text" && clip.text) {
    drawTextContent(ctx, clip.text, progress, width, height);
  }

  ctx.filter = "none";
  ctx.restore();

  if (glitch > 0.02 && clip.kind !== "text") {
    ctx.save();
    ctx.globalAlpha = glitch * 0.55;
    const sliceHeight = height / 14;
    for (let index = 0; index < 4; index += 1) {
      const y = ((Math.sin(time * 13 + index * 2.2) + 1) / 2) * (height - sliceHeight);
      const shift = Math.sin(time * 47 + index) * width * 0.03 * glitch;
      ctx.drawImage(ctx.canvas, 0, y, width, sliceHeight, shift, y, width, sliceHeight);
    }
    ctx.restore();
  }
}

export function drawFrame(
  ctx: CanvasRenderingContext2D,
  project: Project,
  time: number,
  media: RenderMedia,
): void {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;
  ctx.save();
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = project.background;
  ctx.fillRect(0, 0, width, height);

  for (const track of project.tracks) {
    if (track.hidden) continue;
    for (const clip of track.clips) {
      if (time < clip.start - 1e-3 || time >= clip.start + clip.duration - 1e-3) continue;
      drawClip(ctx, clip, time, width, height, media);
    }
  }

  const vignette = Math.max(
    0,
    ...project.tracks.flatMap((track) =>
      track.hidden
        ? [0]
        : track.clips.map((clip) =>
            time >= clip.start && time < clip.start + clip.duration ? clip.filter.vignette : 0,
          ),
    ),
  );
  if (vignette > 0) {
    const gradient = ctx.createRadialGradient(
      width / 2,
      height / 2,
      Math.min(width, height) * 0.25,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.72,
    );
    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(1, `rgba(0,0,0,${clamp(vignette / 100, 0, 0.9)})`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  const grain = Math.max(
    0,
    ...project.tracks.flatMap((track) =>
      track.hidden
        ? [0]
        : track.clips.map((clip) =>
            time >= clip.start && time < clip.start + clip.duration
              ? Math.max(clip.filter.grain, clip.effect === "grain" ? 30 : 0)
              : 0,
          ),
    ),
  );
  if (grain > 0) {
    const noise = getNoise();
    if (noise) {
      ctx.save();
      ctx.globalAlpha = clamp(grain / 100, 0, 0.5);
      ctx.globalCompositeOperation = "overlay";
      for (let x = 0; x < width; x += noise.width) {
        for (let y = 0; y < height; y += noise.height) {
          ctx.drawImage(noise, x, y);
        }
      }
      ctx.restore();
    }
  }

  const flash = Math.max(
    0,
    ...project.tracks.flatMap((track) =>
      track.hidden
        ? [0]
        : track.clips.map((clip) =>
            time >= clip.start && time < clip.start + clip.duration && clip.effect === "flash"
              ? 1 - clamp((time - clip.start) / Math.min(0.4, clip.duration), 0, 1)
              : 0,
          ),
    ),
  );
  if (flash > 0) {
    ctx.save();
    ctx.globalAlpha = flash * 0.75;
    ctx.fillStyle = "#fff7ec";
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  ctx.restore();
}

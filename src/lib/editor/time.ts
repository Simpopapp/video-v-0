export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function roundTo(value: number, step: number): number {
  if (step <= 0) return value;
  return Math.round(value / step) * step;
}

/** 83.4 -> "1:23" */
export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** 83.456 -> "01:23,45" (SRT) or "01:23.45" (VTT) */
export function formatTimestamp(seconds: number, variant: "srt" | "vtt" = "srt"): string {
  const safe = Math.max(0, seconds);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = Math.floor(safe % 60);
  const ms = Math.round((safe - Math.floor(safe)) * 1000);
  const pad = (n: number, size = 2) => n.toString().padStart(size, "0");
  const sep = variant === "srt" ? "," : ".";
  return `${pad(h)}:${pad(m)}:${pad(s)}${sep}${pad(ms, 3)}`;
}

/** "01:23,450" -> 83.45 */
export function parseTimestamp(input: string): number {
  const match = input.trim().match(/(\d+):(\d{1,2}):(\d{1,2})[.,](\d{1,3})/);
  if (match) {
    const [, h, m, s, ms] = match;
    return (
      Number(h) * 3600 + Number(m) * 60 + Number(s) + Number((ms ?? "0").padEnd(3, "0")) / 1000
    );
  }
  const short = input.trim().match(/(\d{1,2}):(\d{1,2})[.,](\d{1,3})/);
  if (short) {
    const [, m, s, ms] = short;
    return Number(m) * 60 + Number(s) + Number((ms ?? "0").padEnd(3, "0")) / 1000;
  }
  return 0;
}

export function uid(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}_${random}`;
}

export function bytesLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

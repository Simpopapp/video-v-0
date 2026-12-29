import type {
  AspectRatio,
  EffectKind,
  FilterSettings,
  Template,
  TextSettings,
  TransitionKind,
} from "./types";

export const ASPECT_RATIOS: AspectRatio[] = ["9:16", "16:9", "1:1", "4:5", "4:3"];

const ASPECT_SIZES: Record<AspectRatio, { width: number; height: number }> = {
  "9:16": { width: 1080, height: 1920 },
  "16:9": { width: 1920, height: 1080 },
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 },
  "4:3": { width: 1440, height: 1080 },
};

export function aspectSize(aspect: AspectRatio, height: number): { width: number; height: number } {
  const base = ASPECT_SIZES[aspect];
  const width = Math.round((base.width / base.height) * height);
  return { width, height };
}

export function aspectRatioValue(aspect: AspectRatio): number {
  const base = ASPECT_SIZES[aspect];
  return base.width / base.height;
}

/** "1080p" significa lado curto com 1080 px, em qualquer orientação. */
export function exportSize(
  aspect: AspectRatio,
  shortSide: number,
): { width: number; height: number } {
  const ratio = aspectRatioValue(aspect);
  const width = ratio >= 1 ? Math.round(shortSide * ratio) : shortSide;
  const height = ratio >= 1 ? shortSide : Math.round(shortSide / ratio);
  return { width, height };
}

export const DEFAULT_FILTER: FilterSettings = {
  preset: "none",
  intensity: 0.6,
  brightness: 1,
  contrast: 1,
  saturation: 1,
  temperature: 0,
  grain: 0,
  vignette: 0,
  blur: 0,
};

interface FilterPreset {
  id: string;
  name: string;
  premium: boolean;
  css: (intensity: number) => string;
  swatch: [string, string];
}

export const FILTER_PRESETS: FilterPreset[] = [
  { id: "none", name: "Original", premium: false, css: () => "", swatch: ["#8a7a68", "#3a332c"] },
  {
    id: "vivid",
    name: "Vívido",
    premium: false,
    css: (i) => `saturate(${1 + 0.65 * i}) contrast(${1 + 0.12 * i})`,
    swatch: ["#f2a94b", "#7a3d2a"],
  },
  {
    id: "warm",
    name: "Tungstênio",
    premium: false,
    css: (i) => `sepia(${0.3 * i}) saturate(${1 + 0.2 * i}) hue-rotate(${-8 * i}deg)`,
    swatch: ["#ffbe6e", "#5a3418"],
  },
  {
    id: "cool",
    name: "Noturno",
    premium: false,
    css: (i) => `hue-rotate(${16 * i}deg) saturate(${1 + 0.1 * i}) brightness(${1 - 0.05 * i})`,
    swatch: ["#6f9ec4", "#1d2a38"],
  },
  {
    id: "mono",
    name: "Monocromo",
    premium: false,
    css: (i) => `grayscale(${i})`,
    swatch: ["#cfcfcf", "#2c2c2c"],
  },
  {
    id: "noir",
    name: "Noir",
    premium: false,
    css: (i) => `grayscale(${i}) contrast(${1 + 0.35 * i}) brightness(${1 - 0.08 * i})`,
    swatch: ["#9a9a9a", "#0b0b0b"],
  },
  {
    id: "sepia",
    name: "Sépia",
    premium: false,
    css: (i) => `sepia(${0.9 * i}) contrast(${1 + 0.08 * i})`,
    swatch: ["#d8b183", "#4a3421"],
  },
  {
    id: "film",
    name: "Película",
    premium: false,
    css: (i) => `sepia(${0.18 * i}) contrast(${1 + 0.1 * i}) saturate(${1 - 0.08 * i})`,
    swatch: ["#c4a37c", "#2f2a24"],
  },
  {
    id: "neon",
    name: "Neon",
    premium: true,
    css: (i) => `saturate(${1 + 0.8 * i}) hue-rotate(${-22 * i}deg) contrast(${1 + 0.18 * i})`,
    swatch: ["#ff5fa2", "#2a0f38"],
  },
  {
    id: "dream",
    name: "Sonho",
    premium: true,
    css: (i) => `brightness(${1 + 0.08 * i}) saturate(${1 + 0.25 * i}) contrast(${1 - 0.1 * i})`,
    swatch: ["#ffd9e8", "#6d4f6d"],
  },
  {
    id: "infra",
    name: "Infravermelho",
    premium: true,
    css: (i) => `hue-rotate(${160 * i}deg) saturate(${1 + 1.1 * i})`,
    swatch: ["#ff7a3d", "#1a3d2a"],
  },
  {
    id: "duotone",
    name: "Duotone",
    premium: true,
    css: (i) =>
      `grayscale(${i}) sepia(${0.6 * i}) hue-rotate(${-18 * i}deg) saturate(${1 + 1.4 * i})`,
    swatch: ["#5d8bff", "#0d1b3d"],
  },
];

export function filterPresetCss(settings: FilterSettings): string {
  const parts: string[] = [];
  const intensity = Math.max(0, Math.min(1, settings.intensity));
  if (settings.brightness !== 1) parts.push(`brightness(${settings.brightness.toFixed(3)})`);
  if (settings.contrast !== 1) parts.push(`contrast(${settings.contrast.toFixed(3)})`);
  if (settings.saturation !== 1) parts.push(`saturate(${settings.saturation.toFixed(3)})`);
  if (settings.temperature !== 0) {
    parts.push(`sepia(${(Math.abs(settings.temperature) * 0.35).toFixed(3)})`);
    parts.push(`hue-rotate(${(-settings.temperature * 14).toFixed(1)}deg)`);
  }
  if (settings.blur > 0) parts.push(`blur(${settings.blur.toFixed(2)}px)`);
  const preset = FILTER_PRESETS.find((item) => item.id === settings.preset);
  if (preset && preset.id !== "none") parts.push(preset.css(intensity));
  return parts.join(" ");
}

export function filterPresetName(id: string): string {
  return FILTER_PRESETS.find((item) => item.id === id)?.name ?? "Original";
}

export function isPremiumFilter(id: string): boolean {
  return FILTER_PRESETS.find((item) => item.id === id)?.premium ?? false;
}

export const TRANSITIONS: { id: TransitionKind; name: string; premium: boolean }[] = [
  { id: "none", name: "Nenhuma", premium: false },
  { id: "fade", name: "Fundir", premium: false },
  { id: "zoom", name: "Zoom", premium: false },
  { id: "wipe", name: "Cortina", premium: false },
  { id: "spin", name: "Giro", premium: true },
  { id: "glitch", name: "Glitch", premium: true },
];

export const EFFECTS: { id: EffectKind; name: string; premium: boolean }[] = [
  { id: "none", name: "Nenhum", premium: false },
  { id: "shake", name: "Tremor", premium: false },
  { id: "pulse", name: "Pulso", premium: false },
  { id: "flash", name: "Flash", premium: false },
  { id: "grain", name: "Grão de filme", premium: false },
];

export interface FontOption {
  id: string;
  name: string;
  stack: string;
  category: string;
}

export const FONTS: FontOption[] = [
  {
    id: "editorial",
    name: "Editorial",
    stack: "Georgia, 'Times New Roman', serif",
    category: "Serifa",
  },
  {
    id: "neutra",
    name: "Neutra",
    stack: "'Helvetica Neue', system-ui, -apple-system, 'Segoe UI', sans-serif",
    category: "Sem serifa",
  },
  {
    id: "impacto",
    name: "Impacto",
    stack: "'Arial Black', 'Helvetica Neue', system-ui, sans-serif",
    category: "Display",
  },
  {
    id: "condensada",
    name: "Condensada",
    stack: "'Arial Narrow', 'Roboto Condensed', system-ui, sans-serif",
    category: "Display",
  },
  {
    id: "mono",
    name: "Mono",
    stack: "'SFMono-Regular', ui-monospace, 'Cascadia Code', monospace",
    category: "Mono",
  },
  {
    id: "humanista",
    name: "Humanista",
    stack: "'Trebuchet MS', 'Gill Sans', 'Segoe UI', sans-serif",
    category: "Sem serifa",
  },
];

export function fontStack(id: string): string {
  return FONTS.find((item) => item.id === id)?.stack ?? FONTS[1]!.stack;
}

export const DEFAULT_TEXT: TextSettings = {
  content: "Seu texto aqui",
  font: "impacto",
  size: 7,
  weight: 800,
  color: "#fff7ec",
  stroke: "#100d0a",
  strokeWidth: 3,
  background: "",
  align: "center",
  animation: "pop",
  shadow: true,
};

export interface CaptionStyle {
  id: string;
  name: string;
  premium: boolean;
  apply: (settings: TextSettings) => TextSettings;
}

export const CAPTION_STYLES: CaptionStyle[] = [
  {
    id: "block",
    name: "Bloco alto",
    premium: false,
    apply: (s) => ({
      ...s,
      font: "impacto",
      size: 6,
      color: "#fff7ec",
      strokeWidth: 0,
      background: "#100d0a",
      animation: "pop",
    }),
  },
  {
    id: "outline",
    name: "Contorno",
    premium: false,
    apply: (s) => ({
      ...s,
      font: "neutra",
      size: 5.5,
      color: "#fff7ec",
      strokeWidth: 5,
      background: "",
      animation: "none",
    }),
  },
  {
    id: "karaoke",
    name: "Karaokê",
    premium: false,
    apply: (s) => ({
      ...s,
      font: "impacto",
      size: 6.5,
      color: "#fff7ec",
      strokeWidth: 3,
      background: "",
      animation: "karaoke",
    }),
  },
  {
    id: "neon",
    name: "Neon",
    premium: true,
    apply: (s) => ({
      ...s,
      font: "condensada",
      size: 6,
      color: "#ffe9c2",
      strokeWidth: 2,
      background: "",
      animation: "neon",
    }),
  },
  {
    id: "news",
    name: "Notícia",
    premium: false,
    apply: (s) => ({
      ...s,
      font: "neutra",
      size: 4.5,
      color: "#0f0d0b",
      strokeWidth: 0,
      background: "#f2a94b",
      animation: "typewriter",
    }),
  },
];

export interface ExportPreset {
  id: string;
  name: string;
  platform: string;
  height: number;
  fps: number;
  premium: boolean;
}

export const EXPORT_PRESETS: ExportPreset[] = [
  {
    id: "reels",
    name: "Reels / TikTok / Shorts",
    platform: "Vertical",
    height: 1080,
    fps: 30,
    premium: false,
  },
  {
    id: "reels-hd",
    name: "Vertical 720p leve",
    platform: "Vertical",
    height: 720,
    fps: 30,
    premium: false,
  },
  {
    id: "youtube",
    name: "YouTube 1080p",
    platform: "Horizontal",
    height: 1080,
    fps: 30,
    premium: false,
  },
  {
    id: "youtube-4k",
    name: "YouTube 4K",
    platform: "Horizontal",
    height: 2160,
    fps: 60,
    premium: true,
  },
  {
    id: "square",
    name: "Feed quadrado",
    platform: "Quadrado",
    height: 1080,
    fps: 30,
    premium: false,
  },
  {
    id: "status",
    name: "WhatsApp Status",
    platform: "Vertical",
    height: 720,
    fps: 30,
    premium: false,
  },
];

export const TEMPLATES: Template[] = [
  {
    id: "viagem-dourada",
    name: "Viagem dourada",
    category: "Viagem",
    tagline: "Três cortes, luz de fim de tarde",
    aspect: "9:16",
    premium: false,
    palette: ["#f0b25c", "#3a2a1c"],
    scenes: [
      { color: "#e8a552", text: "Onde o sol encontra o mar", duration: 3 },
      { color: "#b9702f", text: "Três dias, nenhum plano", duration: 2.5 },
      { color: "#5c3a1e", text: "Voltei diferente", duration: 2.5 },
    ],
  },
  {
    id: "promo-loja",
    name: "Promoção relâmpago",
    category: "Negócios",
    tagline: "Oferta com contagem e chamada",
    aspect: "9:16",
    premium: false,
    palette: ["#ff7a3d", "#1c0f0a"],
    scenes: [
      { color: "#ff8a4a", text: "24 HORAS", duration: 2 },
      { color: "#d2452a", text: "ATÉ 50% OFF", duration: 2.5 },
      { color: "#2a1108", text: "Só hoje na loja", duration: 2.5 },
    ],
  },
  {
    id: "memoria-familia",
    name: "Memórias de família",
    category: "Família",
    tagline: "Álbum em movimento com fade",
    aspect: "4:5",
    premium: false,
    palette: ["#e9c7a8", "#4a3628"],
    scenes: [
      { color: "#e9c7a8", text: "Domingo em casa", duration: 3 },
      { color: "#c79b76", text: "Todo mundo junto", duration: 3 },
      { color: "#7a5a41", text: "Para guardar", duration: 3 },
    ],
  },
  {
    id: "meme-zoom",
    name: "Meme com zoom",
    category: "Meme",
    tagline: "Zoom rápido, texto grande, batida",
    aspect: "9:16",
    premium: false,
    palette: ["#ffd54a", "#101010"],
    scenes: [
      { color: "#ffd54a", text: "quando o café acaba", duration: 1.6 },
      { color: "#101010", text: "e ainda são 9h", duration: 1.6 },
    ],
  },
  {
    id: "estudio-produto",
    name: "Estúdio de produto",
    category: "Negócios",
    tagline: "Fundo limpo, preço e selo",
    aspect: "1:1",
    premium: true,
    palette: ["#cfd6dd", "#14171b"],
    scenes: [
      { color: "#cfd6dd", text: "Novo", duration: 2 },
      { color: "#9aa6b1", text: "R$ 189", duration: 2 },
      { color: "#14171b", text: "Frete grátis", duration: 2 },
    ],
  },
  {
    id: "cinema-noturno",
    name: "Cinema noturno",
    category: "Cinema",
    tagline: "Letras largas, grão e vinheta",
    aspect: "16:9",
    premium: true,
    palette: ["#6f8bb5", "#0a0d14"],
    scenes: [
      { color: "#6f8bb5", text: "A CIDADE NÃO DORME", duration: 3.5 },
      { color: "#28374d", text: "E NEM NÓS", duration: 3 },
      { color: "#0a0d14", text: "EM BREVE", duration: 2.5 },
    ],
  },
  {
    id: "receita-rapida",
    name: "Receita rápida",
    category: "Estudos",
    tagline: "Passo a passo com números",
    aspect: "9:16",
    premium: false,
    palette: ["#8fbf7a", "#1d2a17"],
    scenes: [
      { color: "#8fbf7a", text: "1. Separe os ingredientes", duration: 2.5 },
      { color: "#5f8f4c", text: "2. Misture devagar", duration: 2.5 },
      { color: "#2a3b22", text: "3. Sirva gelado", duration: 2.5 },
    ],
  },
  {
    id: "motivacional",
    name: "Motivacional",
    category: "Meme",
    tagline: "Frase curta, corte seco",
    aspect: "9:16",
    premium: false,
    palette: ["#f2e8d5", "#1a1613"],
    scenes: [
      { color: "#f2e8d5", text: "Comece feio", duration: 2 },
      { color: "#c9b596", text: "Termine bonito", duration: 2.5 },
    ],
  },
  {
    id: "imobiliaria",
    name: "Tour do imóvel",
    category: "Negócios",
    tagline: "Ambientes em sequência",
    aspect: "16:9",
    premium: false,
    palette: ["#cbbba0", "#2b2620"],
    scenes: [
      { color: "#cbbba0", text: "Sala integrada", duration: 3 },
      { color: "#9c8a70", text: "Cozinha planejada", duration: 3 },
      { color: "#2b2620", text: "Agende a visita", duration: 3 },
    ],
  },
  {
    id: "aniversario",
    name: "Aniversário",
    category: "Família",
    tagline: "Karaokê de parabéns",
    aspect: "9:16",
    premium: false,
    palette: ["#f5a3b7", "#3a1626"],
    scenes: [
      { color: "#f5a3b7", text: "Parabéns!", duration: 2.5 },
      { color: "#d97a94", text: "Que venham mais", duration: 2.5 },
    ],
  },
];

export function templateById(id: string): Template | null {
  return TEMPLATES.find((item) => item.id === id) ?? null;
}

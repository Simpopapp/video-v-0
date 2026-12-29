export type AspectRatio = "9:16" | "16:9" | "1:1" | "4:5" | "4:3";
export type TrackKind = "video" | "text" | "audio";
export type ClipKind = "video" | "image" | "audio" | "text" | "color";
export type TransitionKind = "none" | "fade" | "zoom" | "wipe" | "spin" | "glitch";
export type EffectKind = "none" | "shake" | "pulse" | "flash" | "grain";
export type TextAnimation = "none" | "typewriter" | "pop" | "karaoke" | "neon" | "glitch";
export type TextAlign = "left" | "center" | "right";
export type PreviewQuality = "auto" | "alta" | "baixa";
export type Plan = "free" | "premium";

export interface FilterSettings {
  preset: string;
  intensity: number;
  brightness: number;
  contrast: number;
  saturation: number;
  temperature: number;
  grain: number;
  vignette: number;
  blur: number;
}

export interface Transform {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  mirror: boolean;
}

export interface TextSettings {
  content: string;
  font: string;
  size: number;
  weight: number;
  color: string;
  stroke: string;
  strokeWidth: number;
  background: string;
  align: TextAlign;
  animation: TextAnimation;
  shadow: boolean;
}

export interface Clip {
  id: string;
  kind: ClipKind;
  start: number;
  duration: number;
  inPoint: number;
  speed: number;
  reversed: boolean;
  volume: number;
  fadeIn: number;
  fadeOut: number;
  opacity: number;
  transform: Transform;
  filter: FilterSettings;
  transition: TransitionKind;
  transitionDuration: number;
  effect: EffectKind;
  rounded: number;
  mediaId: string;
  text: TextSettings | null;
  color: string;
  premium: boolean;
  label: string;
}

export interface Track {
  id: string;
  kind: TrackKind;
  name: string;
  muted: boolean;
  hidden: boolean;
  locked: boolean;
  clips: Clip[];
}

export interface Project {
  id: string;
  name: string;
  aspect: AspectRatio;
  background: string;
  createdAt: number;
  updatedAt: number;
  tracks: Track[];
  previewQuality: PreviewQuality;
  plan: Plan;
}

export interface MediaAsset {
  id: string;
  name: string;
  kind: "video" | "image" | "audio";
  duration: number;
  width: number;
  height: number;
}

export interface TemplateScene {
  color: string;
  text: string;
  duration: number;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  tagline: string;
  aspect: AspectRatio;
  premium: boolean;
  palette: [string, string];
  scenes: TemplateScene[];
}

import {
  Crown,
  FileDown,
  FileUp,
  Lock,
  Music2,
  Plus,
  Sparkles,
  Upload,
  Volume2,
  Wand2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { updateClip, updateClipFilter } from "@/lib/editor/project";
import {
  ASPECT_RATIOS,
  CAPTION_STYLES,
  EFFECTS,
  FILTER_PRESETS,
  FONTS,
  TRANSITIONS,
} from "@/lib/editor/presets";
import { formatDuration } from "@/lib/editor/time";
import type { Clip, FilterSettings, Project } from "@/lib/editor/types";
import { cn } from "@/lib/utils";

type TabId = "clip" | "cor" | "efeitos" | "texto" | "audio" | "projeto";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <Label className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
          {label}
        </Label>
        {hint ? (
          <span className="font-mono text-[0.65rem] text-muted-foreground">{hint}</span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}) {
  return (
    <Field label={label} hint={format ? format(value) : value.toFixed(2)}>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(next) => {
          const first = next[0];
          if (typeof first === "number") onChange(first);
        }}
      />
    </Field>
  );
}

export function Inspector({
  project,
  clip,
  onApply,
  onAddText,
  onAddCaption,
  onExportSubtitles,
  onImportSubtitles,
  onDetectSilence,
  onAddMusic,
  onImportMedia,
  onOpenExport,
}: {
  project: Project;
  clip: Clip | null;
  onApply: (updater: (project: Project) => Project) => void;
  onAddText: () => void;
  onAddCaption: () => void;
  onExportSubtitles: () => void;
  onImportSubtitles: (file: File) => void;
  onDetectSilence: () => void;
  onAddMusic: () => void;
  onImportMedia: (files: FileList) => void;
  onOpenExport: () => void;
}) {
  const [tab, setTab] = useState<TabId>("clip");
  const [copiedFilter, setCopiedFilter] = useState<FilterSettings | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const subtitleInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (clip?.kind === "text") setTab("texto");
  }, [clip?.id, clip?.kind]);

  const patch = (values: Partial<Clip>) => {
    if (!clip) return;
    onApply((state) => updateClip(state, clip.id, values));
  };

  return (
    <div className="flex h-full flex-col">
      <Tabs
        value={tab}
        onValueChange={(value) => setTab(value as TabId)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <TabsList className="mx-3 mt-3 grid shrink-0 grid-cols-6">
          <TabsTrigger value="clip" className="text-[0.62rem]">
            Clipe
          </TabsTrigger>
          <TabsTrigger value="cor" className="text-[0.62rem]">
            Cor
          </TabsTrigger>
          <TabsTrigger value="efeitos" className="text-[0.62rem]">
            Efeito
          </TabsTrigger>
          <TabsTrigger value="texto" className="text-[0.62rem]">
            Texto
          </TabsTrigger>
          <TabsTrigger value="audio" className="text-[0.62rem]">
            Áudio
          </TabsTrigger>
          <TabsTrigger value="projeto" className="text-[0.62rem]">
            Proj.
          </TabsTrigger>
        </TabsList>

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin px-3 py-3">
          <TabsContent value="clip" className="mt-0 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                size="sm"
                variant="secondary"
                className="gap-1"
                onClick={() => fileInput.current?.click()}
              >
                <Upload className="size-3.5" />
                Importar mídia
              </Button>
              <Button size="sm" variant="ghost" className="gap-1" onClick={onAddText}>
                <Plus className="size-3.5" />
                Texto
              </Button>
              <Button size="sm" variant="ghost" className="gap-1" onClick={onAddCaption}>
                <Sparkles className="size-3.5" />
                Legenda
              </Button>
              <input
                ref={fileInput}
                type="file"
                accept="video/*,image/*,audio/*"
                multiple
                className="hidden"
                onChange={(event) => {
                  if (event.target.files && event.target.files.length > 0) {
                    onImportMedia(event.target.files);
                    event.target.value = "";
                  }
                }}
              />
            </div>

            {clip ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{clip.label}</p>
                    <p className="font-mono text-[0.65rem] text-muted-foreground">
                      {formatDuration(clip.start)} → {formatDuration(clip.start + clip.duration)} ·{" "}
                      {clip.duration.toFixed(2)}s
                    </p>
                  </div>
                  {clip.premium ? (
                    <Badge variant="outline" className="gap-1 border-premium/60 text-premium">
                      <Crown className="size-3" /> premium
                    </Badge>
                  ) : null}
                </div>

                <SliderField
                  label="Velocidade"
                  value={clip.speed}
                  min={0.25}
                  max={4}
                  step={0.05}
                  onChange={(value) => patch({ speed: value })}
                  format={(value) => `${value.toFixed(2)}x`}
                />
                <div className="flex items-center justify-between">
                  <Label className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                    Reverter clipe
                  </Label>
                  <Switch
                    checked={clip.reversed}
                    onCheckedChange={(value) => patch({ reversed: value })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                    Espelhar
                  </Label>
                  <Switch
                    checked={clip.transform.mirror}
                    onCheckedChange={(value) =>
                      patch({ transform: { ...clip.transform, mirror: value } })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <SliderField
                    label="Escala"
                    value={clip.transform.scale}
                    min={0.2}
                    max={3}
                    step={0.02}
                    onChange={(value) => patch({ transform: { ...clip.transform, scale: value } })}
                    format={(value) => `${Math.round(value * 100)}%`}
                  />
                  <SliderField
                    label="Rotação"
                    value={clip.transform.rotate}
                    min={-180}
                    max={180}
                    step={1}
                    onChange={(value) => patch({ transform: { ...clip.transform, rotate: value } })}
                    format={(value) => `${Math.round(value)}°`}
                  />
                  <SliderField
                    label="Posição X"
                    value={clip.transform.x}
                    min={-60}
                    max={60}
                    step={1}
                    onChange={(value) => patch({ transform: { ...clip.transform, x: value } })}
                    format={(value) => `${Math.round(value)}%`}
                  />
                  <SliderField
                    label="Posição Y"
                    value={clip.transform.y}
                    min={-60}
                    max={60}
                    step={1}
                    onChange={(value) => patch({ transform: { ...clip.transform, y: value } })}
                    format={(value) => `${Math.round(value)}%`}
                  />
                  <SliderField
                    label="Opacidade"
                    value={clip.opacity}
                    min={0}
                    max={1}
                    step={0.01}
                    onChange={(value) => patch({ opacity: value })}
                    format={(value) => `${Math.round(value * 100)}%`}
                  />
                  <SliderField
                    label="Cantos"
                    value={clip.rounded}
                    min={0}
                    max={60}
                    step={1}
                    onChange={(value) => patch({ rounded: value })}
                    format={(value) => `${Math.round(value)}%`}
                  />
                </div>

                {clip.kind === "video" || clip.kind === "audio" ? (
                  <div className="space-y-3 rounded-xl border border-border/70 bg-surface/60 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Volume2 className="size-3.5" /> Áudio do clipe
                    </div>
                    <SliderField
                      label="Volume"
                      value={clip.volume}
                      min={0}
                      max={1}
                      step={0.01}
                      onChange={(value) => patch({ volume: value })}
                      format={(value) => `${Math.round(value * 100)}%`}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <SliderField
                        label="Fade in"
                        value={clip.fadeIn}
                        min={0}
                        max={3}
                        step={0.1}
                        onChange={(value) => patch({ fadeIn: value })}
                        format={(value) => `${value.toFixed(1)}s`}
                      />
                      <SliderField
                        label="Fade out"
                        value={clip.fadeOut}
                        min={0}
                        max={3}
                        step={0.1}
                        onChange={(value) => patch({ fadeOut: value })}
                        format={(value) => `${value.toFixed(1)}s`}
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-border bg-surface/50 p-4 text-sm text-muted-foreground">
                Selecione um clipe na timeline para ajustar posição, escala, velocidade e áudio. Sem
                seleção, use os botões acima para importar mídia ou criar texto.
              </p>
            )}
          </TabsContent>

          <TabsContent value="cor" className="mt-0 space-y-4">
            {clip ? (
              <>
                <div className="grid grid-cols-4 gap-1.5">
                  {FILTER_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onApply((state) =>
                          updateClipFilter(state, clip.id, {
                            preset: preset.id,
                            intensity: clip.filter.intensity || 0.6,
                          }),
                        )
                      }
                      aria-pressed={clip.filter.preset === preset.id}
                      className={cn(
                        "relative overflow-hidden rounded-lg border p-0",
                        clip.filter.preset === preset.id
                          ? "border-primary ring-2 ring-primary/40"
                          : "border-border/80",
                      )}
                    >
                      <span
                        className="block h-10 w-full"
                        style={{
                          background: `linear-gradient(140deg, ${preset.swatch[0]}, ${preset.swatch[1]})`,
                        }}
                      />
                      <span className="block truncate px-1 py-1 text-[0.55rem] text-muted-foreground">
                        {preset.name}
                      </span>
                      {preset.premium ? (
                        <Lock className="absolute right-1 top-1 size-2.5 text-premium" />
                      ) : null}
                    </button>
                  ))}
                </div>
                <SliderField
                  label="Intensidade do filtro"
                  value={clip.filter.intensity}
                  min={0}
                  max={1}
                  step={0.01}
                  onChange={(value) =>
                    onApply((state) => updateClipFilter(state, clip.id, { intensity: value }))
                  }
                  format={(value) => `${Math.round(value * 100)}%`}
                />
                <div className="grid grid-cols-2 gap-3">
                  <SliderField
                    label="Brilho"
                    value={clip.filter.brightness}
                    min={0.5}
                    max={1.6}
                    step={0.01}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { brightness: value }))
                    }
                  />
                  <SliderField
                    label="Contraste"
                    value={clip.filter.contrast}
                    min={0.5}
                    max={1.8}
                    step={0.01}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { contrast: value }))
                    }
                  />
                  <SliderField
                    label="Saturação"
                    value={clip.filter.saturation}
                    min={0}
                    max={2}
                    step={0.01}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { saturation: value }))
                    }
                  />
                  <SliderField
                    label="Temperatura"
                    value={clip.filter.temperature}
                    min={-1}
                    max={1}
                    step={0.02}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { temperature: value }))
                    }
                  />
                  <SliderField
                    label="Grão"
                    value={clip.filter.grain}
                    min={0}
                    max={100}
                    step={1}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { grain: value }))
                    }
                  />
                  <SliderField
                    label="Vinheta"
                    value={clip.filter.vignette}
                    min={0}
                    max={100}
                    step={1}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { vignette: value }))
                    }
                  />
                  <SliderField
                    label="Desfoque"
                    value={clip.filter.blur}
                    min={0}
                    max={12}
                    step={0.5}
                    onChange={(value) =>
                      onApply((state) => updateClipFilter(state, clip.id, { blur: value }))
                    }
                    format={(value) => `${value.toFixed(1)}px`}
                  />
                </div>
                <div className="flex gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => setCopiedFilter(clip.filter)}>
                    Copiar cor
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={!copiedFilter}
                    onClick={() =>
                      copiedFilter &&
                      onApply((state) => updateClipFilter(state, clip.id, copiedFilter))
                    }
                  >
                    Colar cor
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Selecione um clipe para aplicar cor.</p>
            )}
          </TabsContent>

          <TabsContent value="efeitos" className="mt-0 space-y-4">
            {clip ? (
              <>
                <Field label="Transição de entrada">
                  <Select
                    value={clip.transition}
                    onValueChange={(value) => patch({ transition: value as Clip["transition"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TRANSITIONS.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                          {item.premium ? " · premium" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <SliderField
                  label="Duração da transição"
                  value={clip.transitionDuration}
                  min={0.2}
                  max={2}
                  step={0.1}
                  onChange={(value) => patch({ transitionDuration: value })}
                  format={(value) => `${value.toFixed(1)}s`}
                />
                <Field label="Efeito">
                  <Select
                    value={clip.effect}
                    onValueChange={(value) => patch({ effect: value as Clip["effect"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EFFECTS.map((item) => (
                        <SelectItem key={item.id} value={item.id}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  A transição aparece no início do clipe e o efeito vale para toda a duração. Tudo é
                  desenhado no mesmo render da exportação.
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Selecione um clipe para aplicar efeitos.
              </p>
            )}
          </TabsContent>

          <TabsContent value="texto" className="mt-0 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              <Button size="sm" variant="secondary" className="gap-1" onClick={onAddText}>
                <Plus className="size-3.5" /> Texto
              </Button>
              <Button size="sm" variant="ghost" className="gap-1" onClick={onAddCaption}>
                <Sparkles className="size-3.5" /> Legenda
              </Button>
              <Button size="sm" variant="ghost" className="gap-1" onClick={onExportSubtitles}>
                <FileDown className="size-3.5" /> SRT
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="gap-1"
                onClick={() => subtitleInput.current?.click()}
              >
                <FileUp className="size-3.5" /> Importar
              </Button>
              <input
                ref={subtitleInput}
                type="file"
                accept=".srt,.vtt,text/plain"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) onImportSubtitles(file);
                  event.target.value = "";
                }}
              />
            </div>

            {clip?.kind === "text" && clip.text ? (
              <>
                <Field label="Conteúdo">
                  <Textarea
                    value={clip.text.content}
                    rows={3}
                    onChange={(event) =>
                      patch({
                        text: { ...clip.text!, content: event.target.value },
                        label: event.target.value.slice(0, 22),
                      })
                    }
                  />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Fonte">
                    <Select
                      value={clip.text.font}
                      onValueChange={(value) => patch({ text: { ...clip.text!, font: value } })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {FONTS.map((font) => (
                          <SelectItem key={font.id} value={font.id}>
                            {font.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Animação">
                    <Select
                      value={clip.text.animation}
                      onValueChange={(value) =>
                        patch({
                          text: {
                            ...clip.text!,
                            animation: value as NonNullable<Clip["text"]>["animation"],
                          },
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Nenhuma</SelectItem>
                        <SelectItem value="typewriter">Máquina de escrever</SelectItem>
                        <SelectItem value="pop">Pop</SelectItem>
                        <SelectItem value="karaoke">Karaokê</SelectItem>
                        <SelectItem value="neon">Neon</SelectItem>
                        <SelectItem value="glitch">Glitch</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
                <SliderField
                  label="Tamanho"
                  value={clip.text.size}
                  min={2}
                  max={16}
                  step={0.1}
                  onChange={(value) => patch({ text: { ...clip.text!, size: value } })}
                  format={(value) => `${value.toFixed(1)}%`}
                />
                <SliderField
                  label="Contorno"
                  value={clip.text.strokeWidth}
                  min={0}
                  max={10}
                  step={0.5}
                  onChange={(value) => patch({ text: { ...clip.text!, strokeWidth: value } })}
                  format={(value) => `${value.toFixed(1)}`}
                />
                <div className="grid grid-cols-3 gap-2">
                  <Field label="Cor">
                    <input
                      type="color"
                      aria-label="Cor do texto"
                      value={clip.text.color}
                      onChange={(event) =>
                        patch({ text: { ...clip.text!, color: event.target.value } })
                      }
                      className="h-9 w-full rounded-md border border-input bg-transparent"
                    />
                  </Field>
                  <Field label="Contorno">
                    <input
                      type="color"
                      aria-label="Cor do contorno"
                      value={clip.text.stroke}
                      onChange={(event) =>
                        patch({ text: { ...clip.text!, stroke: event.target.value } })
                      }
                      className="h-9 w-full rounded-md border border-input bg-transparent"
                    />
                  </Field>
                  <Field label="Fundo">
                    <input
                      type="color"
                      aria-label="Cor do fundo do texto"
                      value={clip.text.background || "#100d0a"}
                      onChange={(event) =>
                        patch({ text: { ...clip.text!, background: event.target.value } })
                      }
                      className="h-9 w-full rounded-md border border-input bg-transparent"
                    />
                  </Field>
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                    Fundo atrás do texto
                  </Label>
                  <Switch
                    checked={clip.text.background.length > 0}
                    onCheckedChange={(value) =>
                      patch({ text: { ...clip.text!, background: value ? "#100d0a" : "" } })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">
                    Estilos prontos
                  </Label>
                  <div className="flex flex-wrap gap-1.5">
                    {CAPTION_STYLES.map((style) => (
                      <Button
                        key={style.id}
                        size="sm"
                        variant="outline"
                        className="gap-1 text-[0.7rem]"
                        onClick={() =>
                          patch({
                            text: style.apply(clip.text!),
                            premium: clip.premium || style.premium,
                          })
                        }
                      >
                        {style.name}
                        {style.premium ? <Crown className="size-3 text-premium" /> : null}
                      </Button>
                    ))}
                  </div>
                </div>
                <p className="rounded-lg border border-border/70 bg-surface/60 p-2 text-[0.7rem] leading-relaxed text-muted-foreground">
                  Zona segura: mantenha textos entre 12% do topo e 18% da base para não ficarem sob
                  os botões das redes.
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Selecione um clipe de texto na timeline (ou crie um) para editar conteúdo, fonte e
                animação.
              </p>
            )}
          </TabsContent>

          <TabsContent value="audio" className="mt-0 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              <Button size="sm" variant="secondary" className="gap-1" onClick={onAddMusic}>
                <Music2 className="size-3.5" /> Trilha sintetizada
              </Button>
              <Button size="sm" variant="ghost" className="gap-1" onClick={onDetectSilence}>
                <Wand2 className="size-3.5" /> Detectar silêncio
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              A trilha sintetizada é gerada no navegador (sem download) e entra na trilha de áudio.
              A detecção de silêncio analisa a forma de onda do clipe selecionado e propõe cortes
              reversíveis.
            </p>
            <div className="space-y-2">
              {project.tracks.map((track) => (
                <div
                  key={track.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border/70 bg-surface/50 px-3 py-2"
                >
                  <span className="truncate text-xs text-foreground">{track.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.6rem] text-muted-foreground">
                      {track.clips.length} clipes
                    </span>
                    <Switch
                      checked={!track.muted}
                      aria-label={`Som da trilha ${track.name}`}
                      onCheckedChange={(value) =>
                        onApply((state) => ({
                          ...state,
                          tracks: state.tracks.map((item) =>
                            item.id === track.id ? { ...item, muted: !value } : item,
                          ),
                        }))
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="projeto" className="mt-0 space-y-4">
            <Field label="Nome do projeto">
              <Input
                value={project.name}
                onChange={(event) => onApply((state) => ({ ...state, name: event.target.value }))}
              />
            </Field>
            <Field label="Proporção">
              <div className="grid grid-cols-5 gap-1">
                {ASPECT_RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    aria-pressed={project.aspect === ratio}
                    onClick={() => onApply((state) => ({ ...state, aspect: ratio }))}
                    className={cn(
                      "rounded-md border px-1 py-1.5 font-mono text-[0.6rem]",
                      project.aspect === ratio
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Qualidade da prévia">
              <Select
                value={project.previewQuality}
                onValueChange={(value) =>
                  onApply((state) => ({
                    ...state,
                    previewQuality: value as Project["previewQuality"],
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Automática</SelectItem>
                  <SelectItem value="alta">Alta (1080p)</SelectItem>
                  <SelectItem value="baixa">Baixa (540p)</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Cor de fundo">
              <input
                type="color"
                aria-label="Cor de fundo do projeto"
                value={project.background}
                onChange={(event) =>
                  onApply((state) => ({ ...state, background: event.target.value }))
                }
                className="h-9 w-full rounded-md border border-input bg-transparent"
              />
            </Field>
            <div className="space-y-2 rounded-xl border border-border/70 bg-surface/60 p-3 text-xs text-muted-foreground">
              <p>
                Salvamento automático ativo: cada comando é gravado no navegador. Mídia fica no
                IndexedDB do dispositivo.
              </p>
              <p>Nada é enviado para servidores — o processamento é todo local.</p>
            </div>
            <Button className="w-full" onClick={onOpenExport}>
              Exportar vídeo
            </Button>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

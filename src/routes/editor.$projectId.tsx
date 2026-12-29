import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  Download,
  Pause,
  Play,
  Redo2,
  Repeat,
  SkipBack,
  Snowflake,
  Sparkles,
  Undo2,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { ExportDialog } from "@/components/editor/export-dialog";
import { Inspector } from "@/components/editor/inspector";
import { Preview } from "@/components/editor/preview";
import { Timeline } from "@/components/editor/timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { generateMusicLoop } from "@/lib/editor/audio-gen";
import { downloadBlob, exportFrameBlob } from "@/lib/editor/export";
import { ensureMediaUrl, hasUrl, importMediaFile, registerMediaBlob } from "@/lib/editor/media";
import { ASPECT_RATIOS, DEFAULT_TEXT } from "@/lib/editor/presets";
import {
  MIN_CLIP,
  addClip,
  applySilenceCuts,
  createClip,
  createTrack,
  duplicateClip,
  findClip,
  projectDuration,
  removeClip,
  replaceCaptionTrack,
  splitClip,
} from "@/lib/editor/project";
import { detectSilencesFromBlob } from "@/lib/editor/silence";
import { getMedia, putMedia } from "@/lib/editor/storage";
import { cuesFromProject, parseSubtitles, toSrt } from "@/lib/editor/subtitles";
import { formatDuration, uid } from "@/lib/editor/time";
import type { MediaAsset, Project, TrackKind } from "@/lib/editor/types";
import { useEditor } from "@/lib/editor/use-editor";
import { usePlayback } from "@/lib/editor/use-playback";

export const Route = createFileRoute("/editor/$projectId")({
  head: () => ({
    meta: [
      { title: "Editor — Fotograma" },
      {
        name: "description",
        content:
          "Timeline multitrilha com texto, cor, áudio e exportação no navegador. Salvamento automático e edição não destrutiva.",
      },
      { property: "og:title", content: "Editor — Fotograma" },
      {
        property: "og:description",
        content:
          "Corte, anime e exporte vídeos direto no navegador, com preview igual ao arquivo final.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EditorPage,
});

function EditorPage() {
  const { projectId } = Route.useParams();
  const editor = useEditor(projectId);
  const project = editor.project;
  const duration = project ? Math.max(projectDuration(project), 0.2) : 0.2;
  const { time, seek, playing, toggle, loop, setLoop } = usePlayback(project, duration);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [mediaVersion, setMediaVersion] = useState(0);
  const [exportOpen, setExportOpen] = useState(false);

  const selected =
    project && selectedClipId ? (findClip(project, selectedClipId)?.clip ?? null) : null;
  const apply = editor.apply;

  useEffect(() => {
    if (!project) return;
    let cancelled = false;
    const ids = new Set(
      project.tracks
        .flatMap((track) => track.clips.map((clip) => clip.mediaId))
        .filter((id) => id.length > 0),
    );
    const missing = [...ids].filter((id) => !hasUrl(id));
    if (missing.length === 0) return;
    void Promise.all(missing.map((id) => ensureMediaUrl(id))).then(() => {
      if (!cancelled) setMediaVersion((value) => value + 1);
    });
    return () => {
      cancelled = true;
    };
  }, [project]);

  const appendClip = (
    state: Project,
    kind: TrackKind,
    build: (start: number) => ReturnType<typeof createClip>,
  ): Project => {
    let track = state.tracks.find((item) => item.kind === kind);
    let next = state;
    if (!track) {
      track = createTrack(
        kind,
        kind === "video" ? "Principal" : kind === "text" ? "Texto" : "Áudio",
      );
      next = { ...next, tracks: [...next.tracks, track] };
    }
    const end = track.clips.reduce((max, clip) => Math.max(max, clip.start + clip.duration), 0);
    return addClip(next, track.id, build(end));
  };

  const importFiles = async (files: FileList) => {
    const assets: MediaAsset[] = [];
    for (const file of Array.from(files)) {
      const asset = await importMediaFile(file);
      if (asset) assets.push(asset);
    }
    if (assets.length === 0) {
      toast.error("Formato não suportado", { description: "Use vídeo, imagem ou áudio." });
      return;
    }
    apply((state) => {
      let next = state;
      for (const asset of assets) {
        const kind: TrackKind = asset.kind === "audio" ? "audio" : "video";
        next = appendClip(next, kind, (start) =>
          createClip({
            kind: asset.kind === "audio" ? "audio" : asset.kind === "image" ? "image" : "video",
            start,
            duration: asset.kind === "image" ? 4 : Math.max(0.6, asset.duration),
            mediaId: asset.id,
            label: asset.name,
          }),
        );
      }
      return next;
    });
    setMediaVersion((value) => value + 1);
    toast.success(`${assets.length} arquivo${assets.length === 1 ? "" : "s"} na timeline`);
  };

  const addText = () => {
    apply((state) =>
      appendClip(state, "text", (start) =>
        createClip({
          kind: "text",
          start: Math.max(start, 0),
          duration: 3,
          label: "Novo texto",
          text: { ...DEFAULT_TEXT },
        }),
      ),
    );
  };

  const addCaption = () => {
    apply((state) =>
      appendClip(state, "text", (start) =>
        createClip({
          kind: "text",
          start,
          duration: 2.5,
          label: "Nova legenda",
          text: {
            ...DEFAULT_TEXT,
            content: "Nova legenda",
            size: 5.5,
            background: "#100d0a",
            animation: "pop",
          },
        }),
      ),
    );
  };

  const splitAtPlayhead = () => {
    apply((state) => {
      if (
        selected &&
        time > selected.start + MIN_CLIP &&
        time < selected.start + selected.duration - MIN_CLIP
      ) {
        return splitClip(state, selected.id, time);
      }
      let next = state;
      for (const track of state.tracks) {
        for (const clip of track.clips) {
          if (time > clip.start + MIN_CLIP && time < clip.start + clip.duration - MIN_CLIP) {
            next = splitClip(next, clip.id, time);
          }
        }
      }
      return next;
    });
  };

  const exportSubtitles = () => {
    if (!project) return;
    const cues = cuesFromProject(project);
    if (cues.length === 0) {
      toast.error("Nenhuma legenda na trilha de texto");
      return;
    }
    downloadBlob(
      new Blob([toSrt(cues)], { type: "text/plain;charset=utf-8" }),
      `${project.name.toLowerCase().replace(/\s+/g, "-")}.srt`,
    );
    toast.success(`${cues.length} blocos exportados em SRT`);
  };

  const importSubtitles = async (file: File) => {
    const text = await file.text();
    const cues = parseSubtitles(text);
    if (cues.length === 0) {
      toast.error("Não encontrei blocos de legenda no arquivo");
      return;
    }
    apply((state) => replaceCaptionTrack(state, cues));
    toast.success(`${cues.length} legendas importadas`);
  };

  const detectSilence = async () => {
    if (!selected || !selected.mediaId) {
      toast.error("Selecione um clipe de vídeo ou áudio com mídia");
      return;
    }
    const blob = await getMedia(selected.mediaId);
    if (!blob) {
      toast.error("Mídia não encontrada no dispositivo");
      return;
    }
    const ranges = await detectSilencesFromBlob(blob);
    if (ranges.length === 0) {
      toast("Nenhum silêncio detectado acima do limiar");
      return;
    }
    apply((state) => applySilenceCuts(state, selected.id, ranges));
    toast.success(`${ranges.length} trechos silenciosos cortados`);
  };

  const addMusic = async () => {
    const blob = generateMusicLoop();
    const id = uid("med");
    await putMedia(id, blob);
    registerMediaBlob(id, blob);
    apply((state) =>
      appendClip(state, "audio", (start) =>
        createClip({
          kind: "audio",
          start,
          duration: 8,
          mediaId: id,
          label: "Trilha sintetizada",
        }),
      ),
    );
    setMediaVersion((value) => value + 1);
    toast.success("Trilha gerada no navegador");
  };

  const freezeFrame = async () => {
    if (!project) return;
    const blob = await exportFrameBlob(project, time, 1080);
    if (!blob) {
      toast.error("Não foi possível congelar o quadro");
      return;
    }
    const id = uid("med");
    await putMedia(id, blob);
    registerMediaBlob(id, blob);
    apply((state) =>
      appendClip(state, "video", () =>
        createClip({
          kind: "image",
          start: time,
          duration: 2,
          mediaId: id,
          label: "Quadro congelado",
        }),
      ),
    );
    setMediaVersion((value) => value + 1);
    toast.success("Quadro congelado por 2 s");
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      if (event.code === "Space") {
        event.preventDefault();
        toggle();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) editor.redo();
        else editor.undo();
        return;
      }
      if (event.key === "Delete" || event.key === "Backspace") {
        if (selected) {
          event.preventDefault();
          apply((state) => removeClip(state, selected.id, !event.shiftKey));
          setSelectedClipId(null);
        }
        return;
      }
      if (event.key.toLowerCase() === "s") {
        event.preventDefault();
        splitAtPlayhead();
        return;
      }
      if (event.key.toLowerCase() === "d") {
        if (selected) {
          event.preventDefault();
          apply((state) => duplicateClip(state, selected.id));
        }
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        seek(time + 1 / 30);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        seek(time - 1 / 30);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  if (editor.loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
        Carregando projeto…
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-background px-6 text-center">
        <p className="font-display text-2xl text-foreground">Projeto não encontrado</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Ele pode ter sido excluído ou este navegador não tem mais os dados salvos.
        </p>
        <Button asChild>
          <Link to="/">Voltar ao início</Link>
        </Button>
      </div>
    );
  }

  const clipCount = project.tracks.reduce((sum, track) => sum + track.clips.length, 0);

  return (
    <div className="flex min-h-dvh flex-col bg-background lg:h-dvh lg:overflow-hidden">
      <header className="flex items-center gap-2 border-b border-border bg-background/95 px-2 py-2 backdrop-blur">
        <Button size="icon" variant="ghost" aria-label="Voltar ao início" asChild>
          <Link to="/">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <Input
          value={project.name}
          aria-label="Nome do projeto"
          onChange={(event) => editor.replace({ ...project, name: event.target.value })}
          className="h-8 max-w-[190px] border-transparent bg-transparent px-2 font-medium shadow-none focus-visible:border-input"
        />
        <Badge variant="secondary" className="hidden font-mono text-[0.6rem] sm:inline-flex">
          {project.aspect}
        </Badge>
        <span className="hidden font-mono text-[0.65rem] text-muted-foreground sm:inline">
          {formatDuration(duration)} · {clipCount} {clipCount === 1 ? "clipe" : "clipes"}
        </span>
        <div className="ml-auto flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            aria-label="Desfazer"
            disabled={!editor.canUndo}
            onClick={editor.undo}
          >
            <Undo2 className="size-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label="Refazer"
            disabled={!editor.canRedo}
            onClick={editor.redo}
          >
            <Redo2 className="size-4" />
          </Button>
          <Button size="sm" className="gap-1.5" onClick={() => setExportOpen(true)}>
            <Download className="size-4" />
            <span className="hidden sm:inline">Exportar</span>
          </Button>
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:grid lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex min-h-0 flex-col">
          <div className="flex h-[38vh] min-h-[220px] flex-col lg:h-auto lg:flex-1">
            <Preview project={project} time={time} playing={playing} mediaVersion={mediaVersion} />
          </div>

          <div className="flex items-center gap-1.5 border-t border-border bg-surface px-2 py-2">
            <Button
              size="icon"
              variant="secondary"
              aria-label={playing ? "Pausar" : "Reproduzir"}
              onClick={toggle}
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Voltar ao início"
              onClick={() => seek(0)}
            >
              <SkipBack className="size-4" />
            </Button>
            <span className="font-mono text-[0.7rem] tabular-nums text-muted-foreground">
              {formatDuration(time)} / {formatDuration(duration)}
            </span>
            <Button
              size="icon"
              variant={loop ? "secondary" : "ghost"}
              aria-label="Repetir"
              aria-pressed={loop}
              onClick={() => setLoop(!loop)}
            >
              <Repeat className="size-4" />
            </Button>
            <div className="ml-auto flex items-center gap-1.5">
              <Select
                value={project.aspect}
                onValueChange={(value) =>
                  apply((state) => ({ ...state, aspect: value as Project["aspect"] }))
                }
              >
                <SelectTrigger
                  className="h-8 w-[92px] font-mono text-[0.65rem]"
                  aria-label="Proporção"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ASPECT_RATIOS.map((ratio) => (
                    <SelectItem key={ratio} value={ratio}>
                      {ratio}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="sm" variant="ghost" className="gap-1" onClick={freezeFrame}>
                <Snowflake className="size-3.5" />
                <span className="hidden sm:inline">Congelar</span>
              </Button>
            </div>
          </div>

          {clipCount === 0 ? (
            <div className="flex flex-wrap items-center gap-2 border-t border-border bg-card px-3 py-2.5">
              <Sparkles className="size-4 text-primary" />
              <p className="text-xs text-muted-foreground">
                Projeto vazio: importe um vídeo ou adicione texto para começar.
              </p>
              <label className="ml-auto">
                <span className="sr-only">Importar mídia</span>
                <input
                  type="file"
                  accept="video/*,image/*,audio/*"
                  multiple
                  className="hidden"
                  onChange={(event) => {
                    if (event.target.files && event.target.files.length > 0) {
                      void importFiles(event.target.files);
                      event.target.value = "";
                    }
                  }}
                />
                <Button size="sm" variant="secondary" className="gap-1" asChild>
                  <span>
                    <Upload className="size-3.5" /> Importar
                  </span>
                </Button>
              </label>
            </div>
          ) : null}

          <Timeline
            project={project}
            time={time}
            onSeek={seek}
            selectedClipId={selectedClipId}
            onSelectClip={setSelectedClipId}
            onApply={apply}
            onFreeze={freezeFrame}
          />
        </div>

        <aside className="min-h-0 border-t border-border bg-card lg:overflow-hidden lg:border-l lg:border-t-0">
          <Inspector
            project={project}
            clip={selected}
            onApply={apply}
            onAddText={addText}
            onAddCaption={addCaption}
            onExportSubtitles={exportSubtitles}
            onImportSubtitles={importSubtitles}
            onDetectSilence={detectSilence}
            onAddMusic={addMusic}
            onImportMedia={importFiles}
            onOpenExport={() => setExportOpen(true)}
          />
        </aside>
      </div>

      <ExportDialog open={exportOpen} onOpenChange={setExportOpen} project={project} time={time} />
    </div>
  );
}

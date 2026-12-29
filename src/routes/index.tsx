import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock3,
  Copy,
  Film,
  Layers,
  ShieldCheck,
  Sparkles,
  Trash2,
  Type,
} from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { createAndOpenProject } from "@/lib/editor/new-project";
import { TemplateCard } from "@/components/site/template-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { applyTemplate, createProject, projectDuration } from "@/lib/editor/project";
import { saveProject } from "@/lib/editor/storage";
import { formatDuration } from "@/lib/editor/time";
import type { Template } from "@/lib/editor/types";
import { useProjects } from "@/lib/editor/use-projects";
import { TEMPLATES } from "@/lib/editor/presets";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fotograma — editor de vídeo no navegador" },
      {
        name: "description",
        content:
          "Timeline multitrilha, texto com karaokê e exportação limpa, tudo rodando no seu navegador. Nenhum arquivo sai do dispositivo.",
      },
      { property: "og:title", content: "Fotograma — editor de vídeo no navegador" },
      {
        property: "og:description",
        content:
          "Corte, anime e exporte vídeos direto no navegador, com timeline multitrilha e salvamento automático.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const { projects, ready, remove, duplicate } = useProjects();

  const useTemplate = (template: Template) => {
    const project = createProject(template.name);
    const withTemplate = applyTemplate(project, template);
    saveProject(withTemplate);
    void navigate({ to: "/editor/$projectId", params: { projectId: withTemplate.id } });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b border-border/70">
          <div className="film-grain-overlay pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
            <div>
              <p className="eyebrow">Editor de vídeo · local · sem conta</p>
              <h1 className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Corte no ritmo.
                <br />
                <span className="text-primary">Exporte sem pegadinha.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                Timeline multitrilha, texto animado com karaokê, cor e transições — tudo rodando no
                navegador. Seus arquivos nunca saem do dispositivo e o primeiro vídeo sai limpo, sem
                marca d'água.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button size="lg" className="gap-2" onClick={() => createAndOpenProject(navigate)}>
                  Começar um projeto
                  <ArrowRight className="size-4" />
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/modelos">Ver modelos</Link>
                </Button>
              </div>
              <dl className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-border/70 pt-5">
                <div>
                  <dt className="eyebrow">Trilhas</dt>
                  <dd className="mt-1 text-sm text-foreground">Vídeo, texto e áudio</dd>
                </div>
                <div>
                  <dt className="eyebrow">Render</dt>
                  <dd className="mt-1 text-sm text-foreground">Prévia = arquivo final</dd>
                </div>
                <div>
                  <dt className="eyebrow">Privacidade</dt>
                  <dd className="mt-1 text-sm text-foreground">Nada sobe à nuvem</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="rounded-3xl border border-border bg-card p-3 shadow-2xl shadow-black/40">
                <div className="flex items-center gap-1.5 px-1 pb-3">
                  <span className="size-2 rounded-full bg-destructive/70" />
                  <span className="size-2 rounded-full bg-primary/70" />
                  <span className="size-2 rounded-full bg-muted-foreground/40" />
                  <span className="ml-auto font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                    9:16 · 1080p
                  </span>
                </div>
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-border">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(160deg, var(--color-primary), var(--color-accent) 55%, var(--color-background))",
                    }}
                  />
                  <div className="film-grain-overlay absolute inset-0 opacity-70" />
                  <div className="absolute inset-x-0 bottom-6 px-5 text-center">
                    <p className="font-display text-2xl leading-tight text-white drop-shadow">
                      Três dias, nenhum plano
                    </p>
                    <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-white/70">
                      cena 02 · 00:04
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 rounded-xl bg-track p-2">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="flex gap-1">
                      <span className="h-5 w-6 shrink-0 rounded bg-secondary" />
                      <span className="h-5 flex-1 rounded bg-clip" />
                      <span className="h-5 w-10 rounded bg-clip-active" />
                      <span className="h-5 flex-1 rounded bg-clip/70" />
                    </div>
                  ))}
                  <div className="relative h-3 rounded bg-secondary">
                    <span className="absolute inset-y-0 left-[42%] w-px bg-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Rascunhos</p>
              <h2 className="mt-2 font-display text-2xl tracking-tight text-foreground">
                Continue de onde parou
              </h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {ready ? `${projects.length} salvo${projects.length === 1 ? "" : "s"}` : "carregando"}
            </span>
          </div>

          {ready && projects.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
              <Film className="mx-auto size-6 text-muted-foreground" />
              <p className="mt-3 text-sm text-foreground">Nenhum projeto ainda.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Comece do zero ou abra um modelo pronto para ver a timeline funcionando.
              </p>
              <Button className="mt-4" onClick={() => createAndOpenProject(navigate)}>
                Criar primeiro projeto
              </Button>
            </div>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-foreground">
                        {project.name}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 font-mono text-[0.65rem] text-muted-foreground">
                        <Clock3 className="size-3" />
                        {formatDuration(projectDuration(project))}
                        <span>·</span>
                        {project.aspect}
                        <span>·</span>
                        {new Date(project.updatedAt).toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0 font-mono text-[0.6rem]">
                      {project.tracks.reduce((sum, track) => sum + track.clips.length, 0)} clipes
                    </Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5">
                    <Button size="sm" className="gap-1" asChild>
                      <Link to="/editor/$projectId" params={{ projectId: project.id }}>
                        Abrir
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Duplicar ${project.name}`}
                      onClick={() => duplicate(project.id)}
                    >
                      <Copy className="size-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Excluir ${project.name}`}
                      onClick={() => {
                        if (
                          window.confirm(
                            `Excluir "${project.name}"? Essa ação não pode ser desfeita.`,
                          )
                        ) {
                          remove(project.id);
                        }
                      }}
                    >
                      <Trash2 className="size-4 text-muted-foreground" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="border-y border-border/70 bg-surface/60">
          <div className="mx-auto w-full max-w-6xl px-5 py-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Modelos em alta</p>
                <h2 className="mt-2 font-display text-2xl tracking-tight text-foreground">
                  Um toque para começar com estrutura
                </h2>
              </div>
              <Button variant="ghost" size="sm" className="gap-1" asChild>
                <Link to="/modelos">
                  Ver todos
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEMPLATES.slice(0, 4).map((template) => (
                <TemplateCard key={template.id} template={template} onUse={useTemplate} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-14">
          <p className="eyebrow">O que já funciona</p>
          <h2 className="mt-2 max-w-2xl font-display text-2xl tracking-tight text-foreground">
            Nada de botão que promete e não entrega
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                title: "Timeline multitrilha",
                text: "Cortar, aparar, dividir, ripple, ímã e zoom. Undo de 100+ passos.",
              },
              {
                icon: Type,
                title: "Texto e legendas",
                text: "Karaokê, máquina de escrever, contorno e SRT de ida e volta.",
              },
              {
                icon: Sparkles,
                title: "Cor e transições",
                text: "Filtros com intensidade, grão, vinheta, fundir, zoom, cortina e glitch.",
              },
              {
                icon: ShieldCheck,
                title: "Exportação limpa",
                text: "Grava a própria prévia em MP4 ou WebM, sem marca d'água.",
              },
            ].map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-border bg-card p-5">
                <feature.icon className="size-5 text-primary" />
                <h3 className="mt-3 text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.text}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            Fotograma · edição não destrutiva. O arquivo original nunca é alterado; nada é enviado
            para servidores.
          </p>
          <Link to="/planos" className="text-foreground underline-offset-4 hover:underline">
            O que é grátis e o que é premium
          </Link>
        </div>
      </footer>
    </div>
  );
}

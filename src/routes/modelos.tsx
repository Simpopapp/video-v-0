import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { SiteHeader } from "@/components/site/site-header";
import { TemplateCard } from "@/components/site/template-card";
import { Input } from "@/components/ui/input";
import { applyTemplate, createProject } from "@/lib/editor/project";
import { saveProject } from "@/lib/editor/storage";
import { TEMPLATES } from "@/lib/editor/presets";
import type { Template } from "@/lib/editor/types";

export const Route = createFileRoute("/modelos")({
  head: () => ({
    meta: [
      { title: "Modelos — Fotograma" },
      {
        name: "description",
        content:
          "Modelos prontos para reels, negócios, família e memes: escolha um, troque o texto e exporte sem marca d'água.",
      },
      { property: "og:title", content: "Modelos — Fotograma" },
      {
        property: "og:description",
        content: "Comece com estrutura: modelos com cenas, textos e proporção já montados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TemplatesPage,
});

const CATEGORIES = ["Todos", "Viagem", "Negócios", "Família", "Meme", "Cinema", "Estudos"];

function TemplatesPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return TEMPLATES.filter((template) => {
      const matchesCategory = category === "Todos" || template.category === category;
      const matchesTerm =
        term.length === 0 ||
        template.name.toLowerCase().includes(term) ||
        template.tagline.toLowerCase().includes(term) ||
        template.category.toLowerCase().includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [category, query]);

  const useTemplate = (template: Template) => {
    const project = createProject(template.name);
    const withTemplate = applyTemplate(project, template);
    saveProject(withTemplate);
    void navigate({ to: "/editor/$projectId", params: { projectId: withTemplate.id } });
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-5 py-10">
        <p className="eyebrow">Biblioteca local</p>
        <h1 className="mt-3 max-w-2xl font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          Modelos com cenas, textos e proporção já montados
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Todo modelo abre na timeline completa: troque o texto, aplique seus clipes e ajuste o que
          quiser. Os selos aparecem antes de usar — nada de surpresa na exportação.
        </p>

        <div className="mt-8 flex flex-col gap-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome, tema ou categoria"
              aria-label="Buscar modelos"
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={
                  category === item
                    ? "rounded-full border border-primary/60 bg-primary/15 px-3 py-1.5 text-xs font-medium text-primary"
                    : "rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
            Nenhum modelo para “{query}”. Tente outra busca ou categoria.
          </p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((template) => (
              <TemplateCard key={template.id} template={template} onUse={useTemplate} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

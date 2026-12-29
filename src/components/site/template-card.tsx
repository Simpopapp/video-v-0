import { Crown, Play } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Template } from "@/lib/editor/types";

export function TemplatePoster({
  template,
  className,
}: {
  template: Template;
  className?: string;
}) {
  const [from, to] = template.palette;
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ background: `linear-gradient(150deg, ${from}, ${to})` }}
    >
      <div className="film-grain-overlay absolute inset-0 opacity-80" />
      <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-3">
        <div className="h-1.5 w-2/3 rounded-full bg-black/30" />
        <div className="h-1.5 w-2/5 rounded-full bg-black/20" />
      </div>
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/35 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/85">
        <Play className="size-2.5" />
        {template.aspect}
      </div>
      {template.premium ? (
        <Badge
          variant="outline"
          className="absolute right-3 top-3 gap-1 border-premium/60 bg-premium/15 text-premium"
        >
          <Crown className="size-3" /> Premium
        </Badge>
      ) : null}
    </div>
  );
}

export function TemplateCard({
  template,
  onUse,
}: {
  template: Template;
  onUse: (template: Template) => void;
}) {
  const total = template.scenes.reduce((sum, scene) => sum + scene.duration, 0);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40">
      <TemplatePoster template={template} className="aspect-[4/5] w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold leading-tight text-foreground">{template.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{template.tagline}</p>
          </div>
          <span className="shrink-0 font-mono text-[0.65rem] text-muted-foreground">
            {total.toFixed(1)}s
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="eyebrow">{template.category}</span>
          <Button size="sm" variant="secondary" onClick={() => onUse(template)}>
            Usar modelo
          </Button>
        </div>
      </div>
    </article>
  );
}

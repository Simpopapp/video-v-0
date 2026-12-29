import { Link, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { createAndOpenProject } from "@/lib/editor/new-project";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-5 py-3">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-mono text-[0.7rem] tracking-[0.34em] text-primary">FOTOGRAMA</span>
          <span className="hidden text-xs text-muted-foreground sm:inline">estúdio de vídeo</span>
        </Link>
        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link
            to="/"
            className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
            activeOptions={{ exact: true }}
          >
            Início
          </Link>
          <Link
            to="/modelos"
            className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            Modelos
          </Link>
          <Link
            to="/planos"
            className="rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            Planos
          </Link>
        </nav>
        <Button size="sm" onClick={() => createAndOpenProject(navigate)} className="gap-1.5">
          <Plus className="size-4" />
          <span className="hidden sm:inline">Novo projeto</span>
          <span className="sm:hidden">Novo</span>
        </Button>
      </div>
    </header>
  );
}

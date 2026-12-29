import { Link, createFileRoute } from "@tanstack/react-router";
import { Check, Crown, HardDrive, Sparkles, X } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/planos")({
  head: () => ({
    meta: [
      { title: "Planos — Fotograma" },
      {
        name: "description",
        content:
          "O que é grátis, o que é premium e o que exigiria nuvem. Sem paywall surpresa e sem marca d'água no projeto manual.",
      },
      { property: "og:title", content: "Planos — Fotograma" },
      {
        property: "og:description",
        content: "Regras claras: selo antes de aplicar, lista de itens pagos antes de exportar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlansPage,
});

const VAULTS = [
  {
    id: "free",
    title: "Grátis, para sempre",
    icon: Check,
    tone: "border-border",
    items: [
      "Timeline completa: cortar, dividir, aparar, ripple e desfazer",
      "Texto, filtros básicos e transições básicas",
      "Legendas manuais com importação e exportação SRT",
      "Exportação limpa, sem marca d'água",
      "Salvamento automático e rascunhos ilimitados",
    ],
  },
  {
    id: "premium",
    title: "Premium (demonstração local)",
    icon: Crown,
    tone: "border-premium/50",
    items: [
      "Presets de cor e transições avançadas com selo",
      "Exportação 4K/60 nos aparelhos que aguentam",
      "Biblioteca completa de estilos de legenda",
      "Sem cobrança neste remix: o selo é informativo",
    ],
  },
  {
    id: "credits",
    title: "Créditos de IA (indisponível)",
    icon: Sparkles,
    tone: "border-border",
    items: [
      "Geração por IA exige servidor e custa por uso",
      "Este app roda 100% no dispositivo, sem backend",
      "Nenhum crédito é consumido ou vendido aqui",
    ],
  },
  {
    id: "local",
    title: "Armazenamento",
    icon: HardDrive,
    tone: "border-border",
    items: [
      "Projetos ficam no navegador (localStorage)",
      "Mídia fica no IndexedDB do próprio navegador",
      "Limpar os dados do site apaga os rascunhos",
    ],
  },
];

const RULES = [
  "Selo de plano aparece na biblioteca e na timeline — nunca só na exportação.",
  "Antes de exportar, o app lista os itens com selo e permite trocar ou remover.",
  "Projeto manual com ativos livres sai limpo, sem marca d'água.",
  "Nenhum recurso que era grátis vira pago sem aviso.",
  "O arquivo original nunca é alterado: edição é sempre não destrutiva.",
];

function PlansPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-5 py-10">
        <p className="eyebrow">Transparência</p>
        <h1 className="mt-3 max-w-2xl font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          O que é grátis, o que tem selo e o que exigiria nuvem
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A regra é a do planejamento: o que roda no aparelho é barato e pode ser grátis; o que gera
          conteúdo em servidor custa por uso. Neste remix não existe servidor — então não existe
          cobrança, e o que dependeria de nuvem aparece como indisponível em vez de fingir
          funcionar.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {VAULTS.map((vault) => (
            <article key={vault.id} className={`rounded-2xl border bg-card p-5 ${vault.tone}`}>
              <div className="flex items-center gap-2">
                <vault.icon className="size-4 text-primary" />
                <h2 className="text-sm font-semibold text-foreground">{vault.title}</h2>
                {vault.id === "premium" ? (
                  <Badge variant="outline" className="ml-auto border-premium/60 text-premium">
                    selo
                  </Badge>
                ) : null}
                {vault.id === "credits" ? (
                  <Badge variant="outline" className="ml-auto text-muted-foreground">
                    fora do escopo
                  </Badge>
                ) : null}
              </div>
              <ul className="mt-3 space-y-2">
                {vault.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-border bg-surface/60 p-6">
          <h2 className="font-display text-xl tracking-tight text-foreground">
            Paywall justo, na prática
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {RULES.map((rule) => (
              <li key={rule} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {rule}
              </li>
            ))}
            <li className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
              <X className="mt-0.5 size-4 shrink-0 text-destructive" />
              Nada de bloqueio mudo no meio da exportação.
            </li>
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/">Começar um projeto</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/modelos">Ver modelos</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

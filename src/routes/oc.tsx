import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/oc")({
  head: () => ({
    meta: [{ title: "OC Web — OpenCode" }],
  }),
  component: OpenCodePage,
});

/**
 * The OpenCode web runtime runs on its own port (4096) and must be served from
 * the root of its own origin, so it is embedded here instead of proxied under
 * a subpath. On the Base44 preview the public host is `https://3000-<suffix>`,
 * whose sibling `https://4096-<suffix>` is the runtime.
 */
function openCodeUrl() {
  const { protocol, hostname } = window.location;
  const prefixed = hostname.match(/^\d+-(.+)$/);
  if (prefixed) return `${protocol}//4096-${prefixed[1]}/`;
  return `${protocol}//${hostname}:4096/`;
}

function OpenCodePage() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    setSrc(openCodeUrl());
  }, []);

  return (
    <div className="flex h-screen w-full flex-col bg-background">
      {src ? (
        <iframe
          src={src}
          title="OC Web — OpenCode"
          className="h-full w-full border-0 bg-background"
          allow="clipboard-read; clipboard-write"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          Carregando o OC…
        </div>
      )}
      <a
        href={src ?? "#"}
        target="_blank"
        rel="noreferrer"
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-4 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground"
      >
        Abrir o OC em nova aba
      </a>
    </div>
  );
}

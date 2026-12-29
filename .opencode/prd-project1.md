# PRD — Editor de vídeo no navegador (remix web do planejamento "Editor de vídeo Android")

> Documento técnico do COMO · projeto N=1 · Dezembro de 2026
> Fonte de verdade do escopo: `.opencode/project1.md` (357 recursos, 16 áreas, 13 fluxos).
> Este PRD não copia o planejamento: traduz o produto para o ambiente real em que ele vai rodar.

---

## 1. Contexto e decisão de ambiente

O planejamento descreve um aplicativo Android nativo (Kotlin + Jetpack Compose, Media3,
OpenGL ES, LiteRT, FFmpeg). O ambiente do remix é outro: um projeto **TanStack Start v1
(React 19, Vite 8, Tailwind v4)** servido por Vite em `0.0.0.0:3000`, com um único
processo, sem banco de dados, sem backend próprio e sem acesso a APIs nativas do Android.

Decisão registrada (**D-01**): **o produto é o editor de vídeo executado no navegador**,
com a mesma ambição de experiência do planejamento — timeline multitrilha, texto, cor,
áudio, exportação sem pegadinha, selos de plano — implementado com as capacidades reais
da plataforma web: `File`/`Blob`, `URL.createObjectURL`, `<video>`, Canvas 2D,
`canvas.captureStream()`, `MediaRecorder`, Web Audio API e IndexedDB.

Consequências diretas, todas registradas:

- **D-02 · Processamento 100% local.** Nada sobe para servidor. Não há conta, nuvem,
  colaboração nem geração por IA neste remix. O que o planejamento marcava como "Nuvem"
  ou "Créditos IA" é apresentado na interface como **indisponível no modo local**, com
  texto honesto — nunca simulando um resultado falso.
- **D-03 · Um único grafo de render para prévia e exportação.** O mesmo módulo
  (`render.ts`) desenha o quadro na prévia e no canvas capturado pela exportação. É a
  resposta web ao "ponto de atenção número 1" do planejamento (prévia igual ao vídeo
  final).
- **D-04 · Sem backend significa sem login.** O planejamento pedia onboarding sem login;
  aqui isso é automático. Projetos vivem no dispositivo (IndexedDB + localStorage).
- **D-05 · IA local vira recurso determinístico, não promessa.** O que o navegador faz de
  verdade entra (detecção de silêncio por envelope de RMS, batidas por energia, legendas
  manuais com SRT); o que exige modelo generativo fica fora do escopo e marcado como tal.

Meta de qualidade: **AAA de aparência** (referência Awwwards) e funcionalidade real no
núcleo — cortar, compor, animar, exportar um vídeo e baixá-lo funcionando.

---

## 2. Escopo do produto neste remix

### 2.1 O que o app é

Um editor de vídeo **mobile-first** (a tela do editor é pensada para 390–430 px de
largura, com layout de duas colunas em telas grandes) que abre na **descoberta**, cria
projetos em um toque, edita numa timeline multitrilha de verdade e exporta um arquivo de
vídeo baixável.

### 2.2 Rotas

| Rota | Papel |
|---|---|
| `/` | Início: hero, rascunhos (projetos salvos), modelos em alta, atalhos de ferramentas |
| `/modelos` | Galeria de modelos com categorias, busca e selo grátis/premium |
| `/editor/$projectId` | Editor: prévia, timeline, painel de mídia, inspector, exportação |
| `/planos` | Comparativo grátis × premium × créditos e regras de paywall justo |

### 2.3 Mapa de recursos do planejamento × entrega

| Área do planejamento | Entrega neste remix |
|---|---|
| **A. Timeline e edição básica** | Multitrilha (1 trilha principal + trilhas de sobreposição + trilhas de texto/áudio), playhead com scrubbing, ímã, zoom, seleção, dividir, aparar quadro a quadro, excluir com ripple, mover/reordenar, duplicar, desfazer/refazer amplo, congelar quadro, reverter clipe, volume por clipe, bloqueio/ocultação/silenciamento, miniaturas por clipe, exportar só a seleção |
| **B. Transformação e composição** | Posição, escala, rotação, âncora central, espelhar, opacidade, proporção do projeto (9:16, 16:9, 1:1, 4:5, 4:3), PiP, cantos arredondados, modos de mesclagem básicos, máscara linear/radial simples (via gradiente), formas de cor, texto como camada |
| **C. Velocidade e tempo** | Velocidade constante 0,1x–10x, velocidade reversa, congelar quadro com duração ajustável, loop de clipe, remapeamento simples por presets (câmera lenta, montanha-russa) |
| **D. Vídeo: qualidade e formato** | Proporção, preencher fundo (desfoque/cor), rotacionar, espelhar, proxy de prévia (resolução de prévia ajustável), cache de quadro, qualidade de prévia auto/alta/baixa |
| **E. Cor e filtros** | Ajustes básicos (brilho, contraste, saturação, exposição, temperatura, matiz, sombras, altas luzes, grão, vinheta, nitidez, desfoque), filtros prontos com intensidade, duotone, P&B, sépia, negativo, copiar/colar cor, faixa de ajuste por clipe |
| **F. Efeitos e transições** | Transições (fundir, zoom, cortina, giro, glitch) com duração, efeitos de câmera (shake, zoom pulse, flash), desfoque/censura, molduras, sobreposições de luz, favoritos e busca de efeitos |
| **G. Texto e legendas** | Texto com posição/escala/rotação, estilo completo (cor, contorno, sombra, fundo, espaçamento), biblioteca de fontes do sistema com categorias, animações (máquina de escrever, pop, karaokê, neon, glitch), keyframes de entrada/saída, legendas manuais com editor de blocos, estilos prontos, destaque karaokê, importar/exportar SRT e VTT, zona segura |
| **H. Áudio** | Volume por clipe e por trilha, fades de entrada/saída, mudo, ducking manual por curva de volume, detecção de silêncio, extração de áudio do vídeo, biblioteca de trilhas sintetizadas no navegador (Web Audio) para começar sem arquivo |
| **I. IA** | **Fora do escopo** (D-02). A tela de planos e o selo "IA" explicam que a geração por IA exige nuvem e não existe no modo local |
| **J. Modelos e descoberta** | Feed de modelos curado (categorias, selos, prévia visual animada), busca, "usar modelo" que cria projeto já estruturado com espaços reservados |
| **K. Biblioteca de ativos** | Fundos de cor/gradiente, sobreposições procedurais, formas, fontes do sistema, presets de cor; licença indicada como "uso livre local" |
| **L. Exportação** | Presets por plataforma (Reels/TikTok/Shorts/YouTube/WhatsApp), resolução, fps, codec quando o navegador suportar (MP4/H.264 ou WebM/VP9), estimativa de tamanho, exportação com progresso, exportar só a seleção, exportar quadro (PNG), download do arquivo |
| **M. Projeto e armazenamento** | Salvamento automático contínuo, histórico de versões local (snapshots), rascunhos na tela inicial, gestão de armazenamento (tamanho usado, limpar cache), religar mídia ausente, modo offline real |
| **N. Colaboração** | Fora do escopo (sem backend) |
| **O. Ferramentas** | Cortador rápido e conversor ficam fora deste remix; a aba de ferramentas aparece como atalho para "novo projeto" e "modelo" |
| **P. Desempenho e acessibilidade** | Perfil de desempenho por `hardwareConcurrency`/`deviceMemory`, modo leve automático, prévia adaptativa, foco visível, `aria-label` nos controles, redução de movimento, contraste AA, texto em pt-BR |

### 2.4 Não-metas explícitas

- Não é um app Android: nada de APK, Media3, OpenGL ES, LiteRT, Vulkan.
- Não há upload para servidor, conta, pagamento real, publicação em redes sociais.
- Não há IA generativa, transcrição automática por modelo, avatar, dublagem.
- Não há colaboração em tempo real.

---

## 3. Princípios de produto (herdados do planejamento)

1. **Simples por padrão, poderoso por trás.** A primeira dobra do editor tem prévia,
   play e timeline. Profundidade (inspector completo) fica a um toque.
2. **Sem pegadinha.** Selo de plano em tudo que é premium, lista de itens pagos antes de
   exportar, nenhuma marca d'água no projeto manual.
3. **Nunca destrutivo.** A mídia original nunca é alterada; cortes são metadados.
4. **Privacidade por padrão.** Nada sai do dispositivo; o app declara isso na tela de
   planos e no rodapé do editor.
5. **Salvar sempre.** Autosave a cada comando concluído, com restauração após recarregar.
6. **Uma única verdade de render.** Prévia e exportação desenham pelo mesmo código.

---

## 4. Arquitetura técnica

### 4.1 Camadas

| Camada | Implementação |
|---|---|
| Interface | React 19 + Tailwind v4 com tokens semânticos em `src/styles.css`; componentes shadcn já presentes (`button`, `slider`, `tabs`, `dialog`, `sheet`, `select`, `toggle-group`, `scroll-area`, `tooltip`) |
| Estado e comandos | Reducer puro em `src/lib/editor/project.ts` com pilha de desfazer/refazer (100+ passos) e aplicação imutável de comandos |
| Documento do projeto | `Project` serializável em JSON; `MediaAsset` referencia blob por `mediaId`; IndexedDB guarda os blobs; `localStorage` guarda o índice de projetos |
| Mídia | `src/lib/editor/media.ts`: importação por `File`, `probe()` com `<video>`/`<audio>`/`Image`, pool de elementos `HTMLVideoElement` reutilizáveis por clipe |
| Render | `src/lib/editor/render.ts`: `drawFrame(ctx, project, time, quality)` desenha camadas (vídeo, imagem, cor, texto, forma) com `ctx.filter`, transformação, opacidade, blend mode e cantos arredondados |
| Reprodução | `src/hooks/use-playback.ts`: relógio único via `requestAnimationFrame`, sincronização de cada `<video>` ativo, pausa/retomada, loop de trecho |
| Exportação | `src/lib/editor/export.ts`: `canvas.captureStream(fps)` + `AudioContext`/`MediaStreamDestination` + `MediaRecorder`; render em tempo real com progresso; fallback de mimeType |
| Persistência | `src/lib/editor/storage.ts`: IndexedDB (`vv-media`) para blobs, `localStorage` (`vv.projects`, `vv.versions`) para documentos e snapshots |

### 4.2 Modelo de dados (contrato congelado)

```ts
type AspectRatio = "9:16" | "16:9" | "1:1" | "4:5" | "4:3";

interface Project {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  aspect: AspectRatio;
  background: string;         // cor de fundo do quadro
  tracks: Track[];            // ordem: índice 0 desenha primeiro (fundo)
  previewQuality: "auto" | "alta" | "baixa";
  plan: "free" | "premium";   // local, apenas apresentação
}
// Nota de implementação: a duração é derivada (fim do último clipe) e o playhead,
// a seleção e o modo de reprodução vivem em estado de componente — não entram no
// documento serializado, para não poluir o histórico de desfazer nem o autosave.

interface Track {
  id: string;
  kind: "video" | "text" | "audio";
  name: string;
  locked?: boolean;
  hidden?: boolean;
  muted?: boolean;
  clips: Clip[];
}

interface ClipBase {
  id: string;
  kind: ClipKind;     // video | image | audio | text | color
  start: number;      // posição na timeline (s)
  duration: number;   // duração ocupada (s)
  mediaId: string;    // id do blob no IndexedDB ("" quando não há mídia)
  inPoint: number;    // offset dentro da mídia (s)
  speed: number;      // 0.25 – 4 na prévia, 0.1 – 10 no documento
  reversed: boolean;
  volume: number;     // 0 – 1
  fadeIn: number;
  fadeOut: number;
  opacity: number;
  transform: { x: number; y: number; scale: number; rotate: number; mirror: boolean };
  filter: FilterSettings;
  transition: TransitionKind;   // transição de entrada
  transitionDuration: number;
  effect: EffectKind;
  rounded: number;
  premium: boolean;
  label: string;
}

interface TextClip extends ClipBase {
  kind: "text";
  text: string;
  font: string;
  size: number;            // % da altura do projeto
  color: string;
  stroke?: string;
  background?: string;
  align: "left" | "center" | "right";
  animation: "none" | "typewriter" | "pop" | "karaoke" | "neon" | "glitch";
  safeZone?: boolean;
}
```

### 4.3 Regras técnicas obrigatórias

- Server functions não são necessárias; nada de `createServerFn` neste escopo.
- Nenhum acesso a `window`/`document` no topo de módulo (SSR): sempre em `useEffect`
  ou em handlers.
- Cores só por token semântico do `@theme`; nenhum `bg-white`/`text-black`/hex em
  componente.
- Fontes: pilha do sistema, carregada por `font-family` no canvas e nas classes.
- `src/routeTree.gen.ts` nunca é editado.
- Toda rota referenciada por `Link`/`navigate` existe no mesmo lote.

---

## 5. Fases, escopo e critérios de aceite

### Fase 0 — Fundação: design, dados e projeto

**Escopo.** Tokens de design no `styles.css` (tema escuro cinematográfico, um acento
quente, tipografia de sistema com tracking editorial); tipos do documento; reducer com
undo/redo; autosave; IndexedDB de mídia; helpers de tempo/formatação.

**Aceite.**
- `Project` criado, editado e recarregado sem perda de estrutura.
- Undo/redo reverte 100 comandos em ordem.
- Blob importado sobrevive a um reload (IndexedDB).
- Nenhuma cor hardcoded nos componentes novos.

### Fase 1 — Início e descoberta

**Escopo.** Hero com proposta de valor e CTA; grade de modelos em alta com categorias e
selo; rascunhos com miniatura gerada (gradiente + nome + duração), continuar/renomear/
duplicar/excluir; atalhos de ferramentas; rodapé de privacidade.

**Aceite.**
- Criar projeto pela home leva ao editor com timeline vazia e mídia importável.
- "Usar modelo" cria projeto com trilhas e clipes de espaço reservado já montados.
- Excluir rascunho remove o projeto do índice e não afeta outros.

### Fase 2 — Editor: prévia e timeline

**Escopo.** Canvas de prévia com proporção do projeto; play/pause/loop; scrubbing;
timeline com régua, zoom, trilhas, clipes com miniatura e waveform simplificada;
seleção; arrastar clipe; aparar pelas alças; ímã; dividir no playhead; excluir com e sem
ripple; duplicar; congelar quadro; reverter; bloqueio/ocultar/mudo por trilha; painel de
mídia com importação múltipla; inspector contextual.

**Aceite.**
- Um clipe importado aparece na timeline com duração correta e toca na prévia.
- Dividir cria dois clipes cujas durações somam a original; excluir com ripple fecha o
  buraco.
- Arrastar move sem sobrepor indevidamente e respeita o ímã.
- Recarregar a página restaura o projeto e a mídia.
- Playhead, seleção e inspector permanecem coerentes em 9:16 e 16:9.

### Fase 3 — Texto, legendas e tipografia

**Escopo.** Adicionar texto; estilos; animações; legendas manuais em blocos com tempo;
estilos prontos de legenda; karaokê por palavra-chave; importar/exportar SRT e VTT;
zona segura; copiar estilo.

**Aceite.**
- Texto desenhado na prévia com contorno e fundo, dentro e fora da zona segura.
- Exportar SRT gera arquivo com tempos corretos; importar cria clipes de legenda.
- Animação escolhida aparece na prévia e na exportação.

### Fase 4 — Áudio

**Escopo.** Volume por clipe e trilha, fades, mudo, detecção de silêncio (envelope RMS
via `OfflineAudioContext`) que propõe cortes, extração de áudio, trilhas sintetizadas
(loops gerados com `AudioBuffer`), batidas estimadas por energia.

**Aceite.**
- Alterar volume reflete na prévia e na exportação.
- Detecção de silêncio produz intervalos plausíveis e aplicar cria cortes reversíveis.
- Trilha sintetizada toca e pode ser exportada.

### Fase 5 — Cor, efeitos, velocidade e transições

**Escopo.** Ajustes de cor e filtros com intensidade; presets de look; copiar/colar cor;
velocidade e reverso; transições com duração; efeitos de câmera; sobreposições; formas;
modos de mesclagem; PiP; cantos arredondados.

**Aceite.**
- Cada ajuste altera a prévia de forma visível e reversível.
- Transição desenha mistura entre dois clipes no intervalo correto.
- Velocidade 2x encurta a duração efetiva e a prévia acompanha.

### Fase 6 — Exportação

**Escopo.** Diálogo com preset por plataforma, resolução, fps, qualidade, estimativa de
tamanho, escolha de codec suportado, progresso, cancelamento, download, exportar quadro
PNG e exportar só a seleção.

**Aceite.**
- Exportar um projeto com vídeo + texto + filtro produz arquivo reproduzível.
- Progresso avança e o arquivo final tem a duração do projeto (tolerância 5%).
- Cancelar interrompe a gravação sem deixar download fantasma.
- Item premium na timeline aparece listado antes de exportar.

### Fase 7 — Modelos, planos e paywall justo

**Escopo.** Galeria de modelos com busca e categorias; página de planos com os quatro
cofres, regras de paywall justo e a verdade local; selos de plano na biblioteca e na
timeline; lista de itens pagos antes de exportar; "testar 1 vez" simulado como
demonstração local (sem cobrança).

**Aceite.**
- Selo aparece antes de aplicar o item, não na exportação.
- A lista pré-exportação lista exatamente os itens com selo premium do projeto.
- A página de planos não promete nuvem/IA inexistentes.

### Fase 8 — Desempenho, acessibilidade e acabamento

**Escopo.** Perfil de aparelho, modo leve automático, prévia adaptativa, atalhos de
teclado, foco visível, `aria-label`, contraste, redução de movimento, estados vazios,
estados de erro, toasts, título/descrição por rota.

**Aceite.**
- Lint, `tsc --noEmit`, build e testes verdes.
- Nenhum erro no console do preview nos fluxos principais.
- Fluxo completo exercitado: criar → importar → cortar → texto → filtro → exportar.

---

## 6. Grátis × Premium × Créditos no modo local

- **Grátis (sempre):** timeline completa, cortes, texto, filtros básicos, transições
  básicas, exportação limpa, autosave, rascunhos ilimitados.
- **Premium (apresentado, sem cobrança):** 4K/60, biblioteca completa de presets,
  exportação em lote, curvas avançadas. O app **mostra o selo**, permite "testar 1 vez"
  em modo demonstração e registra a escolha localmente. Nenhum pagamento é processado.
- **Créditos IA:** declarados como indisponíveis no modo local (D-02).
- Regras de paywall justo do planejamento valem como critério de interface: selo desde a
  biblioteca, lista antes de exportar, nenhuma marca d'água no projeto manual.

---

## 7. Qualidade e gates

1. `bunx tsc --noEmit` limpo.
2. `bun run lint` limpo nos arquivos novos.
3. `bun run build` verde.
4. `bunx vitest run` verde (reducer, tempo, SRT, silêncio).
5. Preview em `:3000` sem erros de console e com fluxo central exercitado.
6. Nenhum arquivo gerado editado; nenhum segredo.

---

## 8. Decisões registradas

| ID | Decisão | Motivo |
|---|---|---|
| D-01 | Produto web, mobile-first, sem Android nativo | Ambiente real é TanStack Start |
| D-02 | Processamento local, sem nuvem/IA | Sem backend; honestidade com o usuário |
| D-03 | Um único render para prévia e exportação | Evitar divergência prévia × final |
| D-04 | Sem login; projetos no dispositivo | Sem backend e sem conta |
| D-05 | IA local = algoritmos determinísticos | Não prometer o que não existe |
| D-06 | Canvas 2D em vez de WebGL | Simplicidade, filtros nativos via `ctx.filter`, estabilidade |
| D-07 | `MediaRecorder` para exportar | API disponível em todos os navegadores alvo; sem WASM de codec |
| D-08 | Blobs em IndexedDB | Reload não quebra rascunhos |
| D-09 | Exportação em tempo real | `captureStream` grava o relógio real; aceitável no escopo local |
| D-10 | Modelos como dados estáticos + espaços reservados | Sem catálogo remoto |
| D-11 | Premium é apresentação local | Não há cobrança no remix |

---

## 9. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Muitos `<video>` simultâneos travam a prévia | Pool por clipe, pausar inativos, qualidade de prévia adaptativa |
| Exportação longa em tempo real | Progresso, cancelamento, aviso de duração |
| `MediaRecorder` sem MP4 no Firefox | Escolha de mimeType suportado, extensão correta |
| Blobs grandes no IndexedDB | Aviso de armazenamento, limpeza de cache, projeto sem mídia religável |
| Escopo gigantesco do catálogo | Fases com gates; o que não couber fica no roadmap com estado explícito |

---

## 10. Fora de escopo deste remix

IA generativa, nuvem, conta, colaboração, publicação social, pagamento real, app Android
nativo, HDR/10 bits, Vulkan, 8K, FFmpeg/WASM de codec, editor de foto completo,
teleprompter, gravador de tela. Cada item permanece descrito no planejamento e pode ser
retomado no próximo remix.

---

## 11. Apêndice A — Comandos do reducer

Todo comando é uma função pura `(project, payload) => project` e entra na pilha de
desfazer. Nenhum comando altera o blob de mídia.

| Comando | Payload | Efeito |
|---|---|---|
| `addClip` | `{ trackId, clip }` | Insere clipe na trilha, ordena por `start` |
| `removeClip` | `{ clipId, ripple }` | Remove; com `ripple` puxa os seguintes para a esquerda |
| `moveClip` | `{ clipId, start, trackId? }` | Move no tempo e/ou entre trilhas compatíveis |
| `trimClip` | `{ clipId, edge, time }` | Ajusta `start`/`duration`/`inPoint` |
| `splitClip` | `{ clipId, at }` | Divide em dois clipes com `inPoint` corrigido pela velocidade |
| `duplicateClip` | `{ clipId }` | Cópia deslocada para o fim do original |
| `freezeFrame` | `{ clipId }` | Cria clipe de imagem com o quadro do playhead |
| `reverseClip` | `{ clipId }` | Inverte `reversed` e recalcula `inPoint` |
| `setClip` | `{ clipId, patch }` | Aplica qualquer propriedade do clipe |
| `setTrack` | `{ trackId, patch }` | Nome, mudo, oculto, bloqueado |
| `addTrack` | `{ kind }` | Nova trilha vazia acima das existentes |
| `setPlayhead` | `{ time }` | Move o playhead (não entra no histórico) |
| `select` | `{ clipId?, trackId? }` | Seleção atual (não entra no histórico) |
| `setAspect` | `{ aspect }` | Troca a proporção preservando clipes |
| `applySilenceCuts` | `{ clipId, ranges }` | Divide o clipe nos intervalos de silêncio |
| `applyTemplate` | `{ template }` | Cria trilhas e clipes de espaço reservado |

Regras de histórico: comandos de seleção e playhead são "voláteis" (não empilham);
`undo`/`redo` movem o índice e nunca reordenam clipes fora do documento.

---

## 12. Apêndice B — Especificação da timeline

- **Escala:** `pxPerSecond` entre 8 e 160; pinça/roda com `Ctrl` faz zoom ancorado no
  playhead. Régua com marcas adaptativas (1 s / 5 s / 15 s conforme o zoom).
- **Trilhas:** altura 56 px para vídeo, 40 px para texto, 44 px para áudio; cabeçalho
  fixo à esquerda com nome, mudo, oculto, bloqueio.
- **Clipes:** bloco com miniatura (primeiro quadro ou cor de espaço reservado), rótulo,
  duração, alças de 14 px nas bordas. Seleção com contorno de acento e sombra.
- **Ímã:** ligado por padrão; encaixa em 0, no playhead, nas bordas de clipes vizinhos e
  em marcadores, com tolerância de 8 px convertida para segundos.
- **Arrastar:** pointer events com captura; move livremente entre trilhas do mesmo tipo;
  não sobrepõe clipes (empurra para o primeiro espaço livre).
- **Aparar:** alça esquerda ajusta `start` e `inPoint`; direita ajusta `duration`; limite
  mínimo de 0,1 s; nunca ultrapassa o fim da mídia.
- **Playhead:** arrastável sobre a régua; clicar na régua move para o ponto; `Space`
  alterna play/pause.
- **Marcadores:** `M` cria marcador no playhead; clique navega.
- **Atalhos:** `Space` play · `S` dividir · `Del` excluir com ripple · `Shift+Del` sem
  ripple · `Ctrl+Z`/`Ctrl+Shift+Z` undo/redo · `D` duplicar · `+`/`-` zoom · setas movem
  o playhead 1 quadro.

---

## 13. Apêndice C — Especificação de render por camada

Ordem de desenho: trilhas de baixo para cima; dentro da trilha, clipes por `start`.

1. **Fundo do projeto:** cor sólida (token `background`) ou gradiente do modelo.
2. **Vídeo/imagem:** desenha o elemento com `object-fit: cover` dentro da moldura do
   projeto, aplicando `transform` (x, y em % do quadro; escala; rotação em graus;
   espelhamento), `opacity`, cantos arredondados e `filter` (string CSS com brilho,
   contraste, saturação, exposição via `brightness`, temperatura via `sepia`+`hue-rotate`,
   grão por sobreposição de ruído, vinheta por gradiente radial).
3. **Formas:** retângulo/círculo com preenchimento e opacidade.
4. **Texto:** fonte, tamanho em % da altura, cor, contorno (`strokeText`), fundo
   arredondado, sombra, alinhamento e animação calculada pelo tempo local do clipe.
5. **Efeitos:** shake (offset senoidal), zoom pulse (escala oscilante), flash (véu
   branco com opacidade decrescente), glitch (faixas deslocadas por `drawImage`).
6. **Transição de entrada:** no intervalo `[start, start+duration]`, desenha o clipe
   anterior com a máscara/opacidade/zoom correspondente.

Animações de texto:
- `typewriter`: revela caracteres proporcionais ao progresso (10–40 ms por caractere).
- `pop`: escala com overshoot nos primeiros 250 ms.
- `karaoke`: destaca a palavra corrente (separada por espaço) em cor de acento.
- `neon`: brilho pulsante com `shadowBlur` senoidal.
- `glitch`: três cópias deslocadas com canais de cor.

---

## 14. Apêndice D — Especificação da exportação

- **MimeTypes em ordem de preferência:** `video/mp4;codecs=avc1.42E01E,mp4a.40.2`,
  `video/webm;codecs=vp9,opus`, `video/webm;codecs=vp8,opus`, `video/webm`.
  A extensão do arquivo vem do mimeType escolhido.
- **Bitrate de vídeo:** `resolução × fps × 0,12` bits, limitado entre 2 e 16 Mbps;
  áudio 128 kbps.
- **Estimativa de tamanho:** `(videoBps + audioBps) / 8 × duração`, exibida antes de
  começar com aviso de que a gravação roda em tempo real.
- **Progresso:** `tempo atual / duração total`, atualizado a cada quadro; cancelar
  interrompe o `MediaRecorder`, descarta o blob e restaura a prévia.
- **Áudio na exportação:** cada `<video>` ativo é ligado a um `MediaElementSource`
  conectado a `MediaStreamDestination` e ao destino; trilhas de áudio puras usam
  `AudioBufferSourceNode`. Criar o nó uma única vez por elemento (guardar em `WeakMap`).
- **Exportar quadro:** `canvas.toBlob("image/png")` no playhead atual.
- **Exportar só a seleção:** recorta o intervalo selecionado e desloca o tempo para 0.

---

## 15. Apêndice E — Legendas, SRT e VTT

- Bloco de legenda = clipe de texto na trilha de legendas, com `start`, `duration` e
  `text` (uma ou duas linhas).
- **Exportar SRT:** índice sequencial, `HH:MM:SS,mmm --> HH:MM:SS,mmm`, linha em branco
  entre blocos.
- **Exportar VTT:** cabeçalho `WEBVTT`, timestamps com ponto decimal.
- **Importar:** parser tolerante (aceita CRLF, índices opcionais, tags HTML simples
  removidas); cria um clipe por bloco e substitui a trilha de legendas existente.
- **Estilos prontos:** "Bloco alto" (fundo sólido), "Contorno" (sem fundo, contorno
  grosso), "Karaokê" (destaque por palavra), "Neon" (brilho), "Notícia" (barra inferior).
- **Zona segura:** margem de 12% no topo e 18% na base; aviso visual quando um texto
  cruza a margem.

---

## 16. Apêndice F — Acessibilidade e desempenho

- Todos os controles com `aria-label` em pt-BR; ícones acompanhados de texto onde há
  espaço; foco visível com `ring` de acento.
- Contraste mínimo 4,5:1 para texto pequeno e 3:1 para texto grande.
- `prefers-reduced-motion`: desativa animações de entrada da interface e reduz o
  movimento dos efeitos na prévia (não altera o projeto).
- Área de toque mínima 44×44 px nos controles da timeline.
- Perfil: `deviceMemory <= 4` ou `hardwareConcurrency <= 4` ativa modo leve (prévia em
  540p, sem sobreposições procedurais pesadas).
- Metas: primeiro quadro em < 1 s, resposta ao toque < 100 ms, prévia sem quedas visíveis
  em aparelho médio, memória de elementos de vídeo limitada a 6 simultâneos.

---

## 17. Apêndice G — Plano de testes automatizados

| Teste | Cobre |
|---|---|
| `project.test.ts` | criar projeto, adicionar/remover clipe, dividir (soma de durações), ripple, undo/redo, duração derivada |
| `time.test.ts` | formatação `mm:ss`, `mm:ss:ff`, parsing de SRT e geração de SRT/VTT |
| `silence.test.ts` | envelope RMS sintético: detecta intervalos acima/abaixo do limiar |
| `app-routing.test.ts` (existente) | `/` resolve para uma página, não para o 404 |

Os testes rodam em `jsdom`; nada de API de mídia real nos testes (funções puras apenas).

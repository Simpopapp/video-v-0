# Editor de vídeo Android — Planejamento do aplicativo

**Catálogo completo de recursos, fluxos de uso e modelo grátis × premium**

> Documento de planejamento · Dezembro de 2026
> Base: o melhor dos editores de vídeo móveis de ponta (referência: o padrão do líder de mercado, ~90%), descrito como se fosse um único aplicativo. Nenhuma marca real é citada.

> **Números do documento:** 357 recursos mapeados em 16 áreas · 227 acessíveis no plano grátis · 71 recursos de IA · 13 fluxos de uso.

---

<a id="sumario"></a>

## Sumário

- [0. Como ler](#0-como-ler)
- [1. O produto em uma página](#1-o-produto-em-uma-pagina)
- [2. Mapa de módulos](#2-mapa-de-modulos)
- [3. A jornada de uso](#3-a-jornada-de-uso)
- [4. Catálogo de recursos](#4-catalogo-de-recursos)
- [A. Linha do tempo e edição básica](#a-linha-do-tempo-e-edicao-basica)
- [B. Transformação, camadas e composição](#b-transformacao-camadas-e-composicao)
- [C. Velocidade, tempo e movimento](#c-velocidade-tempo-e-movimento)
- [D. Vídeo: qualidade, formato e desempenho](#d-video-qualidade-formato-e-desempenho)
- [E. Cor, filtros e LUTs](#e-cor-filtros-e-luts)
- [F. Efeitos visuais, transições e VFX](#f-efeitos-visuais-transicoes-e-vfx)
- [G. Texto, tipografia e legendas](#g-texto-tipografia-e-legendas)
- [H. Áudio, voz e música](#h-audio-voz-e-musica)
- [I. Inteligência artificial: estúdio de criação](#i-inteligencia-artificial-estudio-de-criacao)
- [J. Modelos, comunidade e descoberta](#j-modelos-comunidade-e-descoberta)
- [K. Biblioteca de ativos](#k-biblioteca-de-ativos)
- [L. Exportação, publicação e compartilhamento](#l-exportacao-publicacao-e-compartilhamento)
- [M. Projeto, armazenamento, conta e nuvem](#m-projeto-armazenamento-conta-e-nuvem)
- [N. Colaboração e equipe](#n-colaboracao-e-equipe)
- [O. Câmera, gravação e utilitários criativos](#o-camera-gravacao-e-utilitarios-criativos)
- [P. Android: desempenho, compatibilidade e acessibilidade](#p-android-desempenho-compatibilidade-e-acessibilidade)
- [5. Grátis × Premium × Créditos](#5-gratis-premium-creditos)
- [6. Benchmark e lacunas](#6-benchmark-e-lacunas)
- [7. Como construir](#7-como-construir)
- [8. Glossário](#8-glossario)
- [9. Método e fontes](#9-metodo-e-fontes)

---

<a id="0-como-ler"></a>

## 0. Como ler

Este documento não descreve um produto real: descreve o **editor de vídeo Android que queremos construir**, como se já existisse, reunindo o que há de mais completo no mercado. Use as tabelas como backlog de produto e as notas de mercado como referência de negócio.

Cada linha do catálogo tem **nome**, **o que faz**, **acesso** e **onde roda**. Os selos podem se combinar: um recurso pode ser “Grátis c/ limite + Premium”, por exemplo.

**Acesso**

- **Grátis** — disponível no plano gratuito, sem consumir créditos.
- **Grátis c/ limite** — grátis com restrição: cota mensal, marca d’água, anúncio, limite de trilhas ou de idiomas.
- **Premium** — exige assinatura paga.
- **Créditos IA** — consome créditos: incluídos na assinatura ou comprados à parte. Tudo que gera custo de servidor por uso.

**Onde roda**

- **No aparelho** — roda local, funciona offline, custo marginal quase zero.
- **Nuvem** — processa em servidor. Exige internet e, em geral, créditos.
- **Ambos** — versão leve local e versão avançada na nuvem.

**IA** ao lado do nome indica recurso de inteligência artificial.

> **Sem marcas.** Atendendo ao pedido, nenhum aplicativo real é nomeado. As referências de preço e comportamento do mercado foram observadas em páginas oficiais e comparativos independentes entre novembro e dezembro de 2026 e variam por país, loja e promoção.

---

<a id="1-o-produto-em-uma-pagina"></a>

## 1. O produto em uma página

O que faz alguém escolher um editor no Android não é a lista de ferramentas: é a sensação de que dá para terminar o vídeo em minutos, com cara de profissional, sem susto no final. Estes oito pilares organizam todas as decisões posteriores.

<a id="os-oito-pilares-do-editor-ideal"></a>

### Os oito pilares do editor ideal

1. **Simples por padrão, poderoso por trás.** Abrir e editar em três toques. Quem quiser, encontra timeline, keyframes, curvas e máscaras a um toque de distância — sem menu escondido.
2. **Modelos que levam ao viral.** Feed de modelos em alta, sons virais e “usar em um toque”. O ecossistema de modelos é o principal motivo de abrir o app mesmo sem ideia.
3. **IA em todos os passos.** Do corte ao roteiro: IA leve no aparelho (barata, offline) e IA generativa na nuvem (créditos). A IA não é um botão, é o fluxo inteiro.
4. **Timeline de desktop no celular.** Multitrilha, keyframes em tudo, curvas de velocidade, máscaras, chroma key e modos de mesclagem — a base “pro” que segura o usuário avançado.
5. **Biblioteca licenciada integrada.** Música, efeitos sonoros, stock, fontes, LUTs, adesivos e molduras no mesmo lugar, com licença clara para uso comercial.
6. **Rápido e estável em qualquer aparelho.** Proxy automático, perfis de desempenho por aparelho, salvamento contínuo e exportação retomável. Travar ou perder o trabalho irrita mais que a falta de um efeito.
7. **Exporta do jeito que a rede pede.** Proporções, zona segura, presets por plataforma, legendas, capa e publicação direta — sair do app e estar pronto.
8. **Sem pegadinha.** Selo de premium desde a biblioteca, custo em créditos antes de gerar e nenhuma trava surpresa na exportação. Confiança é retenção.

<a id="as-cinco-regras-de-ouro"></a>

### As cinco regras de ouro

1. O primeiro vídeo sai limpo, sem marca d’água.
2. Tudo que custa servidor por uso é crédito, com custo anunciado antes.
3. Nada de paywall surpresa: o que é premium aparece antes.
4. Edição nunca destrutiva: o arquivo original nunca é alterado.
5. Privacidade primeiro: o que é local fica local; o que vai à nuvem é explicado.

---

<a id="2-mapa-de-modulos"></a>

## 2. Mapa de módulos

Todo recurso do catálogo pertence a um destes doze módulos. É a estrutura sugerida para o menu principal, as abas e a futura tela inicial.

- **01 · Início e descoberta** — Feed personalizado, modelos em alta, sons, tutoriais, rascunhos e o botão Novo projeto.
- **02 · Criação rápida** — Modelos em um toque, corte rápido por cena/silêncio/batida, texto e música automáticos.
- **03 · Editor (timeline)** — Multitrilha visual, corte, aparo, ripple, ímã, zoom, marcadores, prévia com proxy.
- **04 · Vídeo e composição** — Transformação, máscaras, chroma, blend, rastreio, cutout, layout de tela dividida, velocidade.
- **05 · Cor e efeitos** — Filtros, LUTs, ajustes manuais, curvas, HSL, transições, VFX, efeitos de rosto e corpo, visualizador de áudio.
- **06 · Texto e legendas** — Texto animado, fontes, legendas automáticas, karaokê, bilíngue, tradução, SRT.
- **07 · Áudio e voz** — Mixer, ducking, EQ, denoise, gravação, beat sync, músicas e SFX licenciados, stems.
- **08 · Estúdio de IA** — Texto→vídeo, imagem→vídeo, roteiro→vídeo, avatares, dublagem, voz clonada, remoção de objeto, upscale.
- **09 · Biblioteca de ativos** — Stock, adesivos, fontes, LUTs, molduras, sons e licenças, com grátis e premium.
- **10 · Exportação e publicação** — Resolução, codec, presets por rede, zona segura, segundo plano, retomada, publicar e agendar.
- **11 · Nuvem, conta e equipe** — Salvamento, versões, nuvem, sincronização, colaboração, brand kit, revisão.
- **12 · Ferramentas (utilitários)** — Colagem, foto→vídeo, capa, teleprompter, conversor, compressor, editor de foto, gravador, transcrição.

---

<a id="3-a-jornada-de-uso"></a>

## 3. A jornada de uso

Cada fluxo reúne o que os melhores editores fazem de melhor no momento em que o usuário precisa. São a base para desenhar telas e medir tempo até o primeiro vídeo pronto.

<a id="31-onboarding-e-primeira-escolha"></a>

### 3.1 Onboarding e primeira escolha

_A primeira sessão decide se o app fica instalado._

1. Abrir sem exigir login: escolher interesses (viagem, negócios, memes, família, estudos) para montar o feed.
2. Tour de três telas, pulável a qualquer momento; permissões de câmera, microfone e mídia só são pedidas quando a função é usada.
3. Tela inicial com: Continuar rascunho, Novo projeto, Importar mídia, Modelos em alta, Corte rápido e a aba Ferramentas.
4. Recursos com selo mostram o plano antes; o teste de 7 dias aparece só quando o usuário toca em um recurso premium, nunca na abertura.
5. Ao usar IA de rosto ou voz, consentimento e explicação do que é enviado à nuvem.

<a id="32-importar-e-preparar-a-midia"></a>

### 3.2 Importar e preparar a mídia

_Da galeria para a timeline sem atrito._

1. Galeria em grade com seleção múltipla e filtros (vídeo, foto, áudio), além de câmera e fontes como Google Drive, OneDrive e Fotos.
2. Arquivos recebidos pelo menu Compartilhar do Android, gravação dentro do app e links permitidos.
3. Pré-visualização ao tocar, aparo já na importação, ordenação por arrastar e agrupamento em coleções.
4. Aviso de arquivo incompatível e conversão automática quando possível; o original nunca é alterado.
5. Criar projeto com proporção (9:16, 16:9, 1:1, 4:5) e nome — dá para mudar depois sem perder cortes.
6. Miniaturas, forma de onda e proxy são gerados em segundo plano enquanto o usuário começa.

<a id="33-criacao-em-um-toque-modelos-e-auto-cut"></a>

### 3.3 Criação em um toque (modelos e auto cut)

_A porta de entrada de quem não sabe editar._

1. Escolher um modelo por categoria, busca ou feed; prévia animada e selo grátis/premium antes de abrir.
2. Preencher os espaços reservados com fotos e vídeos; trocar textos e música; ver a prévia.
3. Alternativa: Corte rápido — seleciona clipes, proporção, duração e trilha; o app propõe cortes por cena e por batida.
4. O resultado abre na mesma timeline do modo manual, com todos os cortes, efeitos e textos acessíveis e editáveis.
5. A qualquer momento “Começar do zero” mantém a mídia escolhida e abre a timeline vazia com ela.

<a id="34-edicao-na-timeline"></a>

### 3.4 Edição na timeline

_O coração do app, passo a passo._

1. Adicionar clipes à trilha principal; sobrepor títulos, adesivos, imagens e efeitos nas trilhas acima.
2. Cortar e arrumar: playhead, dividir, aparar, excluir com ripple, ímã ligado por padrão.
3. Ajustar cada clipe: velocidade ou curva de velocidade, transformação, máscara, chroma, keyframes.
4. Transições entre clipes; efeitos por clipe ou na trilha de ajuste; look de cor por filtro, LUT ou ajuste manual.
5. Áudio: trilha de música, gravação de voz, volumes, fades e ducking; texto: título animado ou legenda automática.
6. Conferir: loop no trecho, tela cheia, comparar antes/depois com um toque, e ferramentas de zoom na timeline.

<a id="35-texto-e-legendas-automaticas"></a>

### 3.5 Texto e legendas automáticas

_O recurso que mais salva o criador._

1. Botão Legendas → idioma detectado (pt-BR por padrão) → transcrição em segundos, com cota grátis e opção Premium.
2. Revisar no editor de texto: tocar na palavra corrige, apagar um bloco corta no vídeo, ajustar tempos.
3. Aplicar um estilo pronto (fonte, contorno, animação, destaque karaokê) e posicionar dentro da zona segura.
4. Opcional: traduzir (bilíngue), remover “né/tipo”, exportar SRT ou queimar as legendas.

<a id="36-audio-e-narracao"></a>

### 3.6 Áudio e narração

_Da música licenciada à voz limpa._

1. Escolher música na biblioteca (filtro grátis, licença indicada) ou importar do aparelho; arrastar para o trecho desejado.
2. Marcar batidas e cortar no ritmo — manualmente ou com beat sync automático.
3. Gravar voz-over com contagem regressiva e monitoramento; ouvir junto com a música e ajustar volumes.
4. Melhorar voz, reduzir ruído, trocar a voz ou usar texto-para-fala; mixar com ducking automático.
5. Opção de gerar trilha por IA quando não há música adequada.

<a id="37-efeitos-e-retoques"></a>

### 3.7 Efeitos e retoques

_A camada que dá o acabamento._

1. Segurar um efeito para ver a prévia antes de aplicar; ao soltar, ajustar intensidade, velocidade e posição.
2. Remover fundo por IA → trocar por desfoque, cor, imagem ou vídeo; chroma key com conta-gotas para tela verde.
3. Rastrear uma pessoa ou objeto para fixar texto, adesivo ou desfoque.
4. Favoritar efeitos, salvar combos e aplicar um look a todos os clipes de uma vez.

<a id="38-estudio-de-ia"></a>

### 3.8 Estúdio de IA

_O fluxo que transforma texto e foto em vídeo._

1. Abrir a aba IA e escolher a ferramenta: roteiro→vídeo, texto→vídeo, imagem→vídeo, avatar, dublagem, remover objeto, upscale.
2. Ver o custo em créditos e a estimativa de tempo antes de confirmar; o gasto só ocorre após o aceite.
3. Acompanhar a fila (enviado → processando → pronto) com notificação; falha devolve os créditos automaticamente.
4. O resultado entra como camada ou cópia na timeline, com a mídia original preservada, e é editável como qualquer clipe.
5. Consentimento para voz e rosto de terceiros e marcação de conteúdo gerado por IA.

<a id="39-exportar"></a>

### 3.9 Exportar

_O momento em que se ganha ou se perde o usuário._

1. Prévia final em tela cheia; checagem que lista itens premium na timeline, com opções de trocar, remover ou assinar.
2. Escolher um preset de plataforma ou o modo avançado (resolução, fps, bitrate, codec, formato, áudio).
3. Ver tamanho estimado e espaço livre; se faltar espaço, liberar cache e retomar sem refazer.
4. Exportar em segundo plano com notificação e fila; pode sair do app e voltar depois.
5. Salvar na galeria, compartilhar, publicar direto nas redes ou guardar um backup do projeto.

<a id="310-recuperar-e-retomar"></a>

### 3.10 Recuperar e retomar

_O que protege o trabalho quando algo dá errado no Android._

1. App fechado em segundo plano ou queda de bateria: ao reabrir, “Continuar de onde parou” no último estado salvo.
2. Mídia original movida ou apagada: relink por busca ou impressão digital, mantendo cortes e efeitos.
3. Exportação interrompida por falta de espaço ou queda: retoma do último segmento, sem começar de novo.
4. Histórico de versões: restaurar um snapshot anterior do projeto.

<a id="311-compartilhar-e-comunidade"></a>

### 3.11 Compartilhar e comunidade

_O ciclo que traz o usuário de volta._

1. Publicar nas redes conectadas com legenda e hashtags sugeridas; ou compartilhar arquivo/link.
2. Transformar o projeto em modelo e publicar com crédito ao criador.
3. Seguir criadores, salvar modelos, participar de desafios e ver quanto um modelo foi usado.

<a id="312-trabalhar-em-equipe-premium"></a>

### 3.12 Trabalhar em equipe (Premium)

_Para quem produz a várias mãos._

1. Convidar por link ou e-mail e definir papel: visualizador, revisor ou editor.
2. Comentários presos ao tempo do vídeo; pedir alteração, aprovar ou devolver.
3. Brand kit, templates bloqueados com campos editáveis e biblioteca da equipe.
4. Exportar a versão aprovada e manter o histórico de mudanças.

<a id="313-ferramentas-do-dia-a-dia"></a>

### 3.13 Ferramentas do dia a dia

_Utilitários que funcionam sem abrir projeto._

1. Abrir a aba Ferramentas e escolher: colagem, foto→vídeo, compressor, conversor, capa, teleprompter, editor de foto, gravador de tela, transcrição.
2. O resultado pode ser salvo à parte ou enviado para a timeline sem sobrescrever a mídia original.
3. Fluxos curtos, em três ou quatro toques, pensados para tarefas pontuais.

---

<a id="4-catalogo-de-recursos"></a>

## 4. Catálogo de recursos

357 recursos em 16 áreas. Cada linha traz o que o recurso faz, o acesso e onde roda. É o backlog mestre do produto.

<a id="a-linha-do-tempo-e-edicao-basica"></a>

### A. Linha do tempo e edição básica

_O motor da sensação desktop no celular: cortar, mover, empilhar e navegar com precisão. É a base que o usuário percebe como “fluidez”._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Linha do tempo multitrilha** | Vídeo, imagem, áudio, texto, efeito e sobreposição empilhados em trilhas com ordem de camadas (z-order) ajustável. | Grátis | No aparelho |
| **Trilhas extras com limite** | Até 4 trilhas de sobreposição no grátis e ilimitadas no Premium, respeitando a memória do aparelho. | Grátis c/ limite + Premium | No aparelho |
| **Cabeça de reprodução e régua** | Arrastar, tocar e espiar (scrubbing) com prévia em tempo real do quadro sob o dedo. | Grátis | No aparelho |
| **Ímã e encaixe (snap)** | Encaixe magnético em cortes, bordas de clipe, marcadores e batidas da música; liga/desliga em um toque. | Grátis | No aparelho |
| **Zoom e visão geral** | Pinça, barra de zoom e minimapa para projetos longos; botão de enquadrar tudo. | Grátis | No aparelho |
| **Seleção múltipla e caixa de seleção** | Escolher vários clipes e mover, duplicar, excluir ou aplicar efeito em lote. | Grátis | No aparelho |
| **Aparar quadro a quadro (trim)** | Alças de corte, modo de precisão com roda e “aparar até a cabeça de reprodução”. | Grátis | No aparelho |
| **Dividir (split)** | No playhead, em todos os clipes de uma vez, ou em pontos marcados. | Grátis | No aparelho |
| **Excluir com e sem ripple** | Fechar o buraco automaticamente ou deixar o espaço em branco na trilha. | Grátis | No aparelho |
| **Mover, reordenar e trocar de trilha** | Arrastar entre trilhas e inserir/sobrepor (insert/overwrite) mantendo a sincronia. | Grátis | No aparelho |
| **Copiar, colar, duplicar e colar atributos** | Duplicar clipes e copiar efeitos, cor e keyframes de um clipe para outro. | Grátis | No aparelho |
| **Desfazer e refazer** | Histórico amplo (100+ passos) com prévia da ação antes de confirmar. | Grátis | No aparelho |
| **Detectar cenas e cortar por cena** | Divide o arquivo em planos automaticamente para acelerar a triagem. | Grátis | No aparelho |
| **Congelar quadro (freeze frame)** | Transforma um quadro em clipe com duração ajustável; aceita zoom e efeitos. | Grátis | No aparelho |
| **Reverter clipe** | Toca o trecho de trás para frente com o áudio invertido junto. | Grátis | No aparelho |
| **Auto cut por silêncio · IA** | Detecta pausas e remove sozinho; intensidade ajustável e prévia antes de aplicar (cota menor no grátis). | Grátis c/ limite + Premium | Ambos |
| **Remover palavras de preenchimento · IA** | Corta “né”, “tipo”, “éé” direto na transcrição e reflete no vídeo. | Premium | Ambos |
| **Separar áudio do vídeo (detach)** | Joga o áudio para uma trilha própria, mantendo vídeo e som independentes. | Grátis | No aparelho |
| **Sincronizar por som** | Alinha uma segunda câmera ou gravação externa pela forma de onda. | Premium | No aparelho |
| **Multicâmera** | Alterna entre ângulos sincronizados com troca de plano em um toque. | Premium | No aparelho |
| **Trilha de ajuste (adjustment layer)** | Camada acima de vários clipes para aplicar filtro, cor ou efeito global. | Grátis | No aparelho |
| **Clipe composto (ninho)** | Agrupa vários clipes e trata o conjunto como um clipe único, reutilizável. | Premium | No aparelho |
| **Agrupar e desagrupar** | Move ou duplica um conjunto de clipes mantendo o arranjo. | Premium | No aparelho |
| **Marcadores** | Pontos com cor e nota para batidas, falas e cortes planejados; navegação por eles. | Grátis | No aparelho |
| **Navegação rápida** | Pular para o corte anterior/seguinte, início/fim e reproduzir só a seleção. | Grátis | No aparelho |
| **Reprodução em loop e velocidade da prévia** | Loop de trecho e prévia de 0,25x a 2x; ouvir só o áudio. | Grátis | No aparelho |
| **Prévia fluida com proxy** | Gera versão leve em segundo plano (540p/720p) para 4K e aparelhos médios; prévia adaptativa sem perder quadros. | Grátis | No aparelho |
| **Miniaturas e forma de onda** | Miniaturas do clipe e waveform do áudio desenhadas na timeline para cortar no olho. | Grátis | No aparelho |
| **Substituir clipe mantendo efeitos** | Troca o arquivo mantendo o corte, a cor e os efeitos já aplicados. | Grátis | No aparelho |
| **Exportar só o trecho selecionado** | Define início e fim na timeline e exporta apenas aquela faixa. | Grátis | No aparelho |
| **Bloquear, ocultar e silenciar** | Trava um clipe, desliga sua visibilidade ou seu som sem excluir. | Grátis | No aparelho |

<a id="b-transformacao-camadas-e-composicao"></a>

### B. Transformação, camadas e composição

_O que permite montar cenas: posição, máscaras, chroma, recortes inteligentes e rastreamento._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Posição, escala, rotação e âncora** | Alças na tela, campos numéricos e ajuste fino por graus/percentual. | Grátis | No aparelho |
| **Espelhar e inverter** | Espelhamento horizontal/vertical do clipe ou da cena inteira. | Grátis | No aparelho |
| **Recortar (crop) livre e por proporção** | Moldura com grade, bordas arrastáveis e trava de proporção. | Grátis | No aparelho |
| **Proporção do projeto** | 9:16, 16:9, 1:1, 4:5, 4:3, 21:9 e personalizada; trocar a qualquer momento sem perder cortes. | Grátis | No aparelho |
| **Transformação 3D e perspectiva** | Rotação em X/Y/Z e perspectiva para giros e cartões 3D. | Premium | No aparelho |
| **Máscaras básicas** | Linear, espelhada, radial, retângulo e círculo, com prévia imediata. | Grátis | No aparelho |
| **Máscara poligonal e de traçado livre** | Desenho com caneta e pontos editáveis. | Premium | No aparelho |
| **Suavização, inversão e expansão de máscara** | Feather para bordas suaves, inverter e expandir/contrair. | Premium | No aparelho |
| **Máscara animada (keyframes)** | Move, gira e redimensiona a máscara ao longo do tempo; presets de transição por máscara. | Premium | No aparelho |
| **Máscara que segue pessoa ou objeto · IA** | Segmentação por IA que acompanha o sujeito sem tela verde. | Créditos IA | Ambos |
| **Chroma key (tela verde)** | Conta-gotas, tolerância, suavização e remoção de vazamento de cor (spill). | Grátis | No aparelho |
| **Chave de luminância (luma key)** | Remove fundos claros/escuros ou usa luminância como máscara. | Premium | No aparelho |
| **Modos de mesclagem (blend)** | Mais de 20 modos (multiplicar, tela, sobrepor, luz suave, aditivo, diferença…) com opacidade. | Grátis | No aparelho |
| **Curva de opacidade** | Keyframes de opacidade com curvas de aceleração para fade e pulso. | Grátis | No aparelho |
| **Remover fundo por IA (cutout) · IA** | Isola pessoa, cabelo, produto ou objeto em um toque, sem tela verde. | Grátis + Créditos IA | Ambos |
| **Substituir fundo** | Desfoque, cor sólida, gradiente, imagem ou vídeo atrás do sujeito recortado. | Grátis | No aparelho |
| **Aplicar recorte em lote · IA** | Repete o cutout em vários clipes de uma vez. | Premium | Ambos |
| **Picture-in-picture com moldura** | Borda, sombra, cantos arredondados e formato do quadro sobreposto. | Grátis | No aparelho |
| **Layouts de tela dividida** | Grades 2x2, 3x3, colagem, dueto e antes/depois prontos. | Grátis | No aparelho |
| **Colagem de vídeos e fotos** | Arrastar, redimensionar, ordenar e animar células livremente. | Grátis | No aparelho |
| **Dueto e tela dividida sincronizada** | Dois clipes lado a lado com reprodução sincronizada. | Grátis | No aparelho |
| **Rastreio de movimento 2D** | Fixa texto, adesivo ou desfoque a um ponto/objeto que se move na cena. | Premium | No aparelho |
| **Rastreamento de câmera 3D · IA** | Reconstrói o movimento da câmera para inserir texto e objetos em 3D. | Premium | Ambos |
| **Remover objeto (borracha de IA) · IA** | Apaga pessoas, letreiros ou objetos e preenche o fundo automaticamente. | Créditos IA | Nuvem |
| **Formas e camadas de cor** | Retângulo, círculo, linha, seta e polígono com preenchimento, contorno e animação. | Grátis | No aparelho |
| **Texto como máscara (vídeo dentro do texto)** | Preenche a letra com um vídeo ou imagem em movimento. | Premium | No aparelho |
| **Cantos e bordas arredondadas** | Arredondamento de cantos e bordas estilizadas em qualquer clipe ou camada. | Grátis | No aparelho |
| **Gestos diretos na tela** | Pinça para escalar, dois dedos para girar, encaixe no centro e guias de alinhamento. | Grátis | No aparelho |

<a id="c-velocidade-tempo-e-movimento"></a>

### C. Velocidade, tempo e movimento

_Do slow motion cinematográfico ao corte no ritmo da música._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Velocidade constante** | De 0,1x a 10x em qualquer clipe, com ajuste fino por controle deslizante. | Grátis | No aparelho |
| **Curva de velocidade (speed ramp)** | Gráfico com pontos de controle e presets (câmera lenta no toque, montanha-russa, aceleração). | Premium | No aparelho |
| **Remapeamento de tempo por curva** | Curva totalmente personalizada, incluindo pausas e acelerações no mesmo clipe. | Premium | No aparelho |
| **Interpolação de quadros (slow motion fluido) · IA** | Simula quadros intermediários com fluxo óptico/IA para câmera lenta suave. | Premium + Créditos IA | Ambos |
| **Velocidade reversa** | Câmera lenta ao contrário e reversão de trecho. | Grátis | No aparelho |
| **Congelar quadro com zoom** | Freeze com efeito de aproximação e som opcional. | Grátis | No aparelho |
| **Encaixar à música (fit to beat)** | Ajusta a duração do clipe para caber na batida ou no compasso. | Premium | No aparelho |
| **Auto slow motion · IA** | Encontra o momento de ação e aplica câmera lenta automaticamente. | Créditos IA | Ambos |
| **Time-lapse e hiperlapse** | Acelera vídeos longos com suavização de movimento. | Grátis | No aparelho |
| **Remover quadros parados/duplicados** | Detecta repetição e elimina o excesso para um movimento mais natural. | Premium | No aparelho |
| **Loop de trecho** | Repete um clipe ou a seleção pelo número de vezes escolhido. | Grátis | No aparelho |
| **Efeito de trilha (frame echo)** | Deixa um rastro fantasma nos movimentos, ajustável em intensidade e quantidade. | Premium | No aparelho |

<a id="d-video-qualidade-formato-e-desempenho"></a>

### D. Vídeo: qualidade, formato e desempenho

_Correções que salvam a gravação crua e garantem que o arquivo saia certo em qualquer aparelho._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Estabilização** | Básica grátis; avançada com nivelamento de horizonte e recorte controlado no Premium. | Grátis + Premium | No aparelho |
| **Redução de ruído de vídeo** | Suaviza grão e baixa luz preservando detalhes. | Premium | No aparelho |
| **Melhorar qualidade / upscale · IA** | Aumenta resolução (HD → 4K), nitidez e contraste com IA. | Créditos IA | Nuvem |
| **Corrigir cintilação e banding** | Remove piscadas de lâmpada e faixas de cor em cenas escuras. | Premium | No aparelho |
| **Reiluminar cena (relight) · IA** | Muda direção e intensidade da luz no rosto e no ambiente. | Créditos IA | Nuvem |
| **Correção de lente e olho de peixe** | Corrige distorção e vinheta da câmera original. | Premium | No aparelho |
| **Conversão LOG → Rec.709** | Aplica LUT de câmera para vídeo em perfil plano. | Premium | No aparelho |
| **HDR → SDR automático** | Converte vídeo HDR para exibição correta em telas comuns. | Grátis | No aparelho |
| **Auto reframe · IA** | Reposiciona o assunto ao trocar para 9:16, 1:1 ou 16:9, seguindo o rosto ou o objeto. | Grátis | No aparelho |
| **Preencher fundo** | Fundo desfocado, cor sólida, gradiente, imagem ou moldura para encaixar a proporção. | Grátis | No aparelho |
| **Guias de zona segura** | Mostra onde botões e legendas das redes cobrem a tela e ajusta o enquadramento. | Grátis | No aparelho |
| **Rotacionar e corrigir orientação** | Gira 90° e corrige metadados de orientação do celular. | Grátis | No aparelho |
| **Entrada 4K, 8K e 120 fps** | Importa arquivos grandes e de alta taxa, quando o aparelho suportar. | Grátis | No aparelho |
| **Saída 4K, 8K e 120 fps** | Exportação em alta resolução e taxa de quadros (conforme aparelho e plano). | Premium | No aparelho |
| **Aceleração por hardware** | GPU, HEVC e AV1 quando disponíveis, com queda automática para software. | Grátis | No aparelho |
| **Cache de prévia e render de efeitos** | Pré-renderiza efeitos pesados em cache local para tocar liso. | Grátis | No aparelho |
| **Qualidade de prévia ajustável** | Automática, alta ou baixa para ganhar velocidade em aparelhos simples. | Grátis | No aparelho |

<a id="e-cor-filtros-e-luts"></a>

### E. Cor, filtros e LUTs

_Do “deixar mais bonito” em um toque até o ajuste de cor de nível profissional._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Ajustes básicos** | Brilho, contraste, saturação, vibrance, exposição, temperatura, matiz, sombras, altas luzes, brancos e pretos. | Grátis | No aparelho |
| **Nitidez, desfoque, vinheta, grão e claridade** | Ajustes finos de imagem em qualquer clipe ou na trilha de ajuste. | Grátis | No aparelho |
| **HSL por cor (8 canais)** | Ajusta cada cor isoladamente (matiz, saturação e luminosidade). | Premium | No aparelho |
| **Curvas RGB e por canal** | Curvas de tons com pontos e ajuste por canal de cor. | Premium | No aparelho |
| **Roda de cores e equilíbrio de branco** | Rodas de 3 vias (sombras, médios, luzes), ponto de branco e cartão cinza. | Premium | No aparelho |
| **Color match · IA** | Igualar a cor de um clipe à de outro com um toque. | Premium + Créditos IA | Ambos |
| **Filtros prontos** | Centenas de filtros por categoria, com intensidade ajustável; parte grátis e parte premium. | Grátis + Premium | No aparelho |
| **LUTs (.cube)** | Importar LUTs próprios e usar os da biblioteca com controle de intensidade. | Premium | No aparelho |
| **Looks e presets de cor** | Combinações salvas de ajustes; aplicar a todos os clipes com um toque. | Grátis | No aparelho |
| **Escopos e medidores** | Waveform, vectorscope e histograma para avaliar luz e cor. | Premium | No aparelho |
| **Qualificadores de cor e máscaras de cor** | Seleciona uma cor/objeto e ajusta só aquela área ao longo do tempo. | Premium | No aparelho |
| **Copiar e colar cor** | Replica a correção de um clipe em outros. | Grátis | No aparelho |
| **Faixa de ajuste de cor** | Aplica o mesmo look em cima de vários clipes. | Grátis | No aparelho |
| **Duotone, sépia, P&B e negativo** | Efeitos de cor clássicos com mistura ajustável. | Grátis | No aparelho |
| **Gradiente de cor e mapa de gradiente** | Coloriza o vídeo em duas ou mais cores conforme a luz. | Premium | No aparelho |
| **Remoção de ruído cromático** | Corrige manchas de cor em sombras e cenas gravadas com pouca luz. | Premium | No aparelho |
| **Equilíbrio automático por cena · IA** | Corrige cor e exposição automaticamente, cena a cena. | Premium | No aparelho |
| **Tilt-shift (desfoque seletivo)** | Desfoca regiões criando miniatura ou foco dramático. | Premium | No aparelho |
| **Cor por máscara** | Aplica filtro ou ajuste só dentro de uma máscara. | Premium | No aparelho |
| **Filtros animados** | Filtros que mudam ao longo do tempo, com keyframes. | Premium | No aparelho |

<a id="f-efeitos-visuais-transicoes-e-vfx"></a>

### F. Efeitos visuais, transições e VFX

_O recheio criativo: centenas de transições, efeitos de câmera, correções de rosto e corpo, distorções e sobreposições._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Transições** | Biblioteca com centenas de opções por categoria (fundir, zoom, cortina, giro, glitch), com duração e som próprios. | Grátis + Premium | No aparelho |
| **Transição por máscara e luma wipe** | Transições personalizadas desenhando a máscara ou usando luminância. | Premium | No aparelho |
| **Transição com som** | Efeito sonoro combinado ao corte ou à transição. | Premium | No aparelho |
| **Transições 3D e de câmera** | Zoom 3D, push, spin e viagens de câmera. | Grátis + Premium | No aparelho |
| **Efeitos visuais (VFX)** | Partículas, faíscas, luz, fogo, fumaça, chuva, neve, bokeh e poeira, com intensidade e posição ajustáveis. | Grátis + Premium | No aparelho |
| **Light leaks e lens flare** | Vazamentos de luz e reflexos de lente sobre a imagem. | Grátis | No aparelho |
| **Efeitos analógicos e retrô** | VHS, CRT, glitch, film grain, super 8 e falhas de fita. | Premium | No aparelho |
| **Efeitos de câmera** | Handheld shake, zoom pulse, heartbeat, wiggle, echo, motion blur e flash. | Grátis + Premium | No aparelho |
| **Distorções** | Liquify, ripple, wave, fisheye, bulge, twirl e glitch geométrico. | Premium | No aparelho |
| **Efeitos de rosto** | Beleza, maquiagem virtual, aumento de olhos, afinamento de rosto, clareamento e pele, com rastreio facial. | Grátis + Premium | No aparelho |
| **Efeitos de corpo** | Cabeça grande/pequena, pernas longas, afinamento e alargamento com rastreio de corpo. | Premium | No aparelho |
| **Rastreio de mãos e gestos** | Ativa efeitos e adesivos com gestos das mãos. | Premium | No aparelho |
| **Filtros AR e máscaras faciais** | Máscaras animadas que acompanham o rosto em tempo real. | Grátis + Premium | No aparelho |
| **Efeitos de estilo por IA · IA** | Anime, cartoon, 3D, pintura a óleo, pixel art, claymation e outras transformações. | Créditos IA | Nuvem |
| **Efeitos de meme** | Zoom rápido, tremor, flash e invertido com padrões prontos. | Grátis | No aparelho |
| **Desfoque e censura** | Desfoque direcional, zoom blur, mosaico/pixelizado e censura que pode seguir o objeto. | Grátis + Premium | No aparelho |
| **Molduras e bordas animadas** | Molduras estáticas e animadas, retrô, festivas e de marca. | Grátis + Premium | No aparelho |
| **Adesivos animados e emojis em movimento** | Milhares de adesivos, GIFs e emojis com animação e tamanho ajustáveis. | Grátis + Premium | No aparelho |
| **Efeitos de texto 3D, neon e luz** | Acabamentos de texto com profundidade, brilho e luz pulsante. | Premium | No aparelho |
| **Parallax 2.5D** | Cria profundidade e movimento a partir de foto ou vídeo (efeito Ken Burns avançado). | Premium | No aparelho |
| **Pincel de luz e escrita luminosa** | Desenha traços de luz e escreve por cima do vídeo com animação. | Premium | No aparelho |
| **Visualizador de áudio (waveform)** | Barras, ondas e partículas que reagem à música. | Grátis + Premium | No aparelho |
| **Combos de efeitos** | Presets que empilham vários efeitos e transições em um toque. | Premium | No aparelho |
| **Ajuste fino do efeito** | Intensidade, velocidade, cor, posição, ângulo e modo de mistura em cada efeito. | Grátis | No aparelho |
| **Prévia ao segurar** | Ver o efeito aplicado enquanto o dedo segura o selo, sem inserir na timeline. | Grátis | No aparelho |
| **Favoritos, categorias e busca** | Filtrar efeitos por categoria, uso e selo grátis/premium. | Grátis | No aparelho |

<a id="g-texto-tipografia-e-legendas"></a>

### G. Texto, tipografia e legendas

_Do título animado à legenda karaokê traduzida em dois idiomas._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Adicionar texto** | Caixas com alças, posição, escala, rotação e camadas. | Grátis | No aparelho |
| **Estilo de texto** | Cor, degradê, contorno, sombra, brilho, fundo, borda, opacidade, espaçamento e entrelinha. | Grátis | No aparelho |
| **Biblioteca de fontes** | Centenas de fontes por categoria e idioma; parte grátis, parte premium. | Grátis + Premium | No aparelho |
| **Importar fonte própria** | Carregar arquivos TTF/OTF da pasta do aparelho. | Premium | No aparelho |
| **Modelos de texto animado** | Máquina de escrever, pop, karaokê, neon, 3D, manuscrito, glitch e elástico. | Grátis + Premium | No aparelho |
| **Animações de entrada, saída e loop** | Direção, duração e curva de aceleração em cada animação. | Grátis | No aparelho |
| **Keyframes em texto** | Animar posição, escala, rotação, opacidade e cor. | Grátis | No aparelho |
| **Texto curvado e em caminho** | Escrita em arco ou acompanhando um traçado. | Premium | No aparelho |
| **Texto 3D com extrusão** | Profundidade, chanfro e materiais no texto. | Premium | No aparelho |
| **Texto atrás do assunto · IA** | O sujeito passa por cima das letras usando recorte por IA. | Créditos IA | Ambos |
| **Texto que segue objeto** | Rastreio para fixar o texto a uma pessoa ou coisa em movimento. | Premium | No aparelho |
| **Texto com vídeo dentro** | Usa o texto como máscara de um vídeo ou imagem. | Premium | No aparelho |
| **Legendas automáticas (auto captions) · IA** | Transcrição em um toque, detecção de idioma, edição palavra a palavra, timestamps ajustáveis; cota grátis e ilimitado no Premium. | Grátis c/ limite + Premium | Ambos |
| **Estilos de legenda prontos** | Combinações de fonte, contorno, animação e destaque prontas para redes. | Grátis + Premium | No aparelho |
| **Destaque palavra por palavra (karaokê)** | A palavra falada acende junto com o áudio. | Grátis | No aparelho |
| **Legendas bilíngues** | Dois idiomas na tela ao mesmo tempo, formatados como tradução simultânea. | Premium | No aparelho |
| **Tradução automática de legendas · IA** | Traduz o texto para dezenas de idiomas mantendo o tempo. | Grátis c/ limite + Créditos IA | Nuvem |
| **Edição por transcrição (text-based editing) · IA** | Apaga ou reordena palavras no texto e o vídeo acompanha. | Premium | Ambos |
| **Remover palavras de preenchimento · IA** | Limpa “né”, “tipo” e “éé” com revisão antes de aplicar. | Premium | Ambos |
| **Importar e exportar legendas** | SRT, VTT e TXT de ida e volta, com estilos preservados. | Grátis | No aparelho |
| **Quebra de linha automática** | Ajusta linhas e caixas ao tamanho da tela e à área segura. | Grátis | No aparelho |
| **Transcrição de arquivo externo · IA** | Gera legendas até para vídeos que não estão no projeto (cota grátis). | Grátis c/ limite + Premium | Ambos |
| **Ditado por fala · IA** | Fala e o texto entra na timeline com tempo aproximado. | Grátis c/ limite | Ambos |
| **Marcações e formas** | Setas, círculos, sublinhados, números e carimbos de data sobre o vídeo. | Grátis | No aparelho |
| **Créditos e rolamento final** | Texto de créditos rolando com velocidade ajustável. | Grátis | No aparelho |
| **Título de capa** | Texto grande com estilos prontos para capa/thumbnail. | Grátis | No aparelho |
| **Idiomas com escrita da direita para a esquerda** | Suporte a árabe, hebraico e outros alfabetos. | Grátis | No aparelho |
| **Emojis e adesivos em texto** | Inserção e animação de emojis e adesivos junto ao texto. | Grátis | No aparelho |
| **Copiar estilo de texto** | Pega a formatação de um texto e aplica em outro. | Grátis | No aparelho |
| **Estilos salvos pelo usuário** | Salva combinações de estilo e animação para reutilizar. | Grátis | No aparelho |
| **Sugestão de título e legenda do post · IA** | Propõe título, descrição e hashtags a partir do vídeo. | Créditos IA | Nuvem |
| **Audiodescrição automática · IA** | Gera faixa de descrição em voz para acessibilidade. | Créditos IA | Nuvem |

<a id="h-audio-voz-e-musica"></a>

### H. Áudio, voz e música

_Mixagem, limpeza, narração, música licenciada e batida sincronizada com os cortes._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Mixer por clipe, trilha e master** | Volume independente em cada nível, com medidor visual. | Grátis | No aparelho |
| **Fade in/out e curvas de volume** | Fades por clipe e keyframes de volume com curvas. | Grátis | No aparelho |
| **Ducking automático** | Baixa a música quando a voz fala e sobe quando ela para. | Premium | No aparelho |
| **Normalização, compressor e limitador** | Nivela a faixa (LUFS), controla picos e evita distorção. | Premium | No aparelho |
| **Equalizador com presets** | 5 a 10 bandas; presets para voz, música, graves e agudos. | Premium | No aparelho |
| **Redução de ruído (denoise)** | Remove ar-condicionado, vento e chiado da gravação. | Grátis + Premium | No aparelho |
| **Isolamento de voz · IA** | Separa a fala do fundo, salvando áudio gravado em ambiente com barulho. | Créditos IA | Nuvem |
| **Melhorar voz · IA** | Clareza, remoção de eco e som de estúdio por IA. | Créditos IA | Nuvem |
| **Voice changer e efeitos de voz** | Robô, grave, agudo, eco, coro, desenho, monstro e presets por categoria. | Grátis | No aparelho |
| **Gravador de voz-over** | Grava narração dentro do app com contagem regressiva, monitor e pausa. | Grátis | No aparelho |
| **Extrair áudio do vídeo** | Converte para MP3, M4A ou WAV e usa como trilha. | Grátis | No aparelho |
| **Biblioteca de músicas** | Por gênero, humor, duração e popularidade, com filtro grátis/premium e licença indicada. | Grátis + Premium | No aparelho |
| **Biblioteca de efeitos sonoros** | Milhares de SFX para transições, memes e ambientação. | Grátis + Premium | No aparelho |
| **Sons em alta** | Trilhas virais com botão “usar este som”. | Grátis + Premium | No aparelho |
| **Detecção de batida** | Marca as batidas da música na timeline automaticamente. | Grátis | No aparelho |
| **Beat sync de cortes** | Corta e encaixa os clipes nos tempos da música. | Premium | No aparelho |
| **Separar voz e música (stems) · IA** | Separa voz, bateria, baixo e outros instrumentos. | Créditos IA | Nuvem |
| **Pitch e velocidade independentes** | Muda o tom sem mudar a duração, e vice-versa. | Grátis | No aparelho |
| **Áudio reverso e loop** | Inverte a faixa ou repete um trecho. | Grátis | No aparelho |
| **Efeito 8D e espacial** | Move o som ao redor da cabeça (fone de ouvido). | Premium | No aparelho |
| **Corte automático por silêncio no áudio · IA** | Remove trechos vazios da faixa. | Grátis | No aparelho |
| **Importar música do dispositivo** | Arquivos locais e busca em pastas; aceita links de fontes permitidas. | Grátis | No aparelho |
| **Mixagem com medidor de loudness** | PEAK/LUFS em tempo real para exportar no padrão das plataformas. | Premium | No aparelho |
| **Loop automático de trilha** | Repete ou remixa a música para preencher a duração do vídeo. | Grátis | No aparelho |
| **Ajustar trilha ao vídeo** | Corta ou estica a música para o tamanho exato do projeto. | Grátis | No aparelho |
| **Narração automática do roteiro · IA** | Gera a locução a partir do texto e distribui na timeline. | Créditos IA | Nuvem |

<a id="i-inteligencia-artificial-estudio-de-criacao"></a>

### I. Inteligência artificial: estúdio de criação

_A camada que separa o editor comum do estúdio completo. Quase tudo que gera conteúdo custa servidor e por isso usa créditos._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Copiloto de edição (chat) · IA** | Pede em texto “corte os silêncios, legende e coloque uma trilha animada” e ele executa com prévia. | Grátis c/ limite + Créditos IA | Ambos |
| **Edição por prompt · IA** | Seleciona um trecho e descreve a mudança desejada (“deixe noturno”, “tire o fundo”). | Créditos IA | Ambos |
| **Texto para vídeo · IA** | Gera clipes a partir de descrição, com estilo, câmera, duração e áudio opcional. | Créditos IA | Nuvem |
| **Imagem para vídeo · IA** | Anima uma foto com movimento de câmera e duração definidos. | Créditos IA | Nuvem |
| **Texto para imagem · IA** | Gera imagens, fundos e capas a partir de descrição. | Créditos IA | Nuvem |
| **Roteiro para vídeo (story maker) · IA** | Tema → roteiro → cenas → narração → legendas → trilha em um fluxo guiado. | Créditos IA | Nuvem |
| **Avatares de IA · IA** | Apresentador virtual que fala o roteiro; biblioteca realista, 3D e cartoon. | Créditos IA | Nuvem |
| **Avatar personalizado · IA** | Cria um avatar a partir de foto ou vídeo próprio, com consentimento. | Créditos IA | Nuvem |
| **Foto que fala (talking photo) · IA** | Anima uma foto com a sua voz ou um áudio, com sincronia labial. | Créditos IA | Nuvem |
| **Dublagem e tradução com a mesma voz · IA** | Traduz a fala para outro idioma mantendo o timbre e ajustando os lábios. | Créditos IA | Nuvem |
| **Clonagem de voz · IA** | Clona a própria voz a partir de 15–30 s de amostra, com consentimento explícito. | Créditos IA | Nuvem |
| **Texto para fala (TTS) · IA** | Centenas de vozes em 40+ idiomas; estilos, emoção e velocidade ajustáveis; vozes básicas grátis. | Grátis + Créditos IA | Ambos |
| **Sincronia labial (lip sync) · IA** | Faz os lábios acompanharem um áudio novo, inclusive música. | Créditos IA | Nuvem |
| **Gerar trilha sonora · IA** | Música original a partir de descrição, estilo, humor e duração. | Créditos IA | Nuvem |
| **Gerar efeitos sonoros por descrição · IA** | Cria SFX sob medida (ex.: “porta rangendo ao longe”). | Créditos IA | Nuvem |
| **Resumir vídeo longo em cortes · IA** | Encontra os melhores trechos e monta Shorts/Reels prontos. | Créditos IA | Nuvem |
| **Auto highlights · IA** | Escolhe sozinho os melhores momentos de um vídeo longo. | Créditos IA | Nuvem |
| **Clonar movimento · IA** | Transfere o movimento de um vídeo de referência para uma foto ou personagem. | Créditos IA | Nuvem |
| **Rotoscopia e segmentação · IA** | Acompanha pessoa ou objeto quadro a quadro sem tela verde. | Créditos IA | Ambos |
| **Aumento de resolução e melhoria · IA** | Upscale de vídeo, nitidez e recuperação de detalhes. | Créditos IA | Nuvem |
| **Interpolação de quadros · IA** | Slow motion suave por IA em qualquer taxa de quadros. | Premium + Créditos IA | Ambos |
| **Reiluminar (relight) · IA** | Recoloca a luz da cena digitalmente. | Créditos IA | Nuvem |
| **Remoção de objeto · IA** | Apaga elementos indesejados e reconstrói o fundo. | Créditos IA | Nuvem |
| **Remover fundo · IA** | Recorte de alta precisão em cabelo e objetos complexos. | Créditos IA | Nuvem |
| **Estender vídeo e preencher bordas · IA** | Prolonga a cena e preenche o que falta ao mudar a proporção. | Créditos IA | Nuvem |
| **Expandir imagem (outpainting) · IA** | Amplia o enquadramento de uma foto ou clipe gerando o entorno. | Créditos IA | Nuvem |
| **Transferência de estilo · IA** | Transforma o vídeo em anime, cartoon, pintura ou outro visual. | Créditos IA | Nuvem |
| **Sugestão de trilha e corte por cena · IA** | Combina música com o ritmo das cenas automaticamente. | Créditos IA | Nuvem |
| **Gerar capa/thumbnail · IA** | Propõe capas com o rosto, texto e composição ideais. | Créditos IA | Nuvem |
| **Texto do post e hashtags · IA** | Título, descrição e hashtags sugeridos para cada rede. | Créditos IA | Nuvem |
| **Banco de ideias e roteiro · IA** | Brainstorm de temas, ganchos e storyboard a partir de um assunto. | Créditos IA | Nuvem |
| **Vídeo a partir de link · IA** | Resume um artigo ou página e monta um vídeo com narração. | Créditos IA | Nuvem |
| **Moderação, consentimento e avisos · IA** | Checagem de conteúdo, consentimento para rosto/voz e marcação de mídia gerada por IA. | Grátis | Ambos |

<a id="j-modelos-comunidade-e-descoberta"></a>

### J. Modelos, comunidade e descoberta

_O ecossistema que faz o usuário abrir o app mesmo sem ter ideia: modelos virais, sons, desafios e tutoriais._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Feed inicial personalizado** | Para você, em alta, novidades, sons em alta, desafios e tutoriais. | Grátis | No aparelho |
| **Modelos prontos (templates)** | Centenas de estilos: reels, aniversário, casamento, viagem, negócios, promoção, meme, infantil, motivacional. | Grátis + Premium | No aparelho |
| **Usar modelo com troca de mídia** | Espaços reservados para fotos/vídeos, texto e música editáveis, com prévia animada. | Grátis | No aparelho |
| **Modelo em um toque** | Escolhe clipes/fotos e o app monta tudo com música e transições. | Grátis | No aparelho |
| **Selo claro de modelo premium** | Selo visível antes de usar e antes de exportar; nunca trava surpresa. | Grátis | No aparelho |
| **Busca e filtros de modelos** | Por categoria, formato, duração e popularidade. | Grátis | No aparelho |
| **Busca por descrição (IA) · IA** | Descreve o vídeo desejado (“viagem com música calma e tom dourado”). | Grátis c/ limite | Ambos |
| **Sons em alta** | Lista de músicas virais com botão de usar e duração do corte sugerida. | Grátis | No aparelho |
| **Publicar modelo próprio** | Cria e compartilha modelo como link público, com crédito ao autor. | Grátis | Nuvem |
| **Remixar modelo de outro criador** | Usar como base mantendo crédito e vendo quantas vezes foi usado. | Grátis | Nuvem |
| **Tutoriais e tarefas guiadas** | Passo a passo na tela, dicas do dia e mini-tarefas com recompensa. | Grátis | No aparelho |
| **Perfil do criador** | Seguidores, curtidas, salvos e seus modelos. | Grátis | Nuvem |
| **Gamificação** | Conquistas, sequência de uso, moedas e recompensas em créditos por convidar amigos. | Grátis | Nuvem |
| **Desafios e concursos** | Campanhas com modelos e sons próprios. | Grátis | Nuvem |
| **Feed de inspiração** | “Fazer meu vídeo neste estilo” a partir de vídeos populares. | Grátis | Nuvem |
| **Modelos da marca e Brand kit** | Modelos bloqueados com campos editáveis e identidade da marca. | Premium | Nuvem |
| **Central de novidades** | Changelog do app e estreia de efeitos/modelos. | Grátis | No aparelho |
| **Notificações de tendências** | Avisa quando um som ou modelo começa a viralizar. | Grátis | Nuvem |

<a id="k-biblioteca-de-ativos"></a>

### K. Biblioteca de ativos

_O catálogo que alimenta o editor: música, stock, adesivos, fontes, LUTs, efeitos e molduras, com licença clara._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Vídeos e fotos stock** | Biblioteca em 4K com filtro grátis/premium e indicação de licença comercial. | Grátis + Premium | No aparelho |
| **Sobreposições (overlays)** | Luz, fumaça, partículas, película e formas em movimento. | Grátis + Premium | No aparelho |
| **Fundos e telas verdes** | Fundos animados e materiais para chroma key. | Grátis + Premium | No aparelho |
| **Adesivos, emojis e GIFs** | Estáticos e animados, com busca e favoritos. | Grátis + Premium | No aparelho |
| **Molduras e bordas** | Coleções temáticas e sazonais. | Grátis + Premium | No aparelho |
| **Fontes, LUTs, filtros, transições e presets** | Tudo no mesmo catálogo com selo grátis/premium e prévia. | Grátis + Premium | No aparelho |
| **Músicas e efeitos sonoros** | Ver seção de áudio; mesmo catálogo com licença por item. | Grátis + Premium | No aparelho |
| **Licença de uso comercial** | Selo de direitos: o que pode ser usado com segurança em cada plataforma e o que exige atribuição. | Grátis | No aparelho |
| **Downloads offline e histórico** | Baixa ativos para usar sem internet e reencontra o que já usou. | Grátis | No aparelho |
| **Busca com IA e filtros · IA** | Filtros por tipo, cor, orientação, duração e grátis/premium. | Grátis | No aparelho |
| **Coleções sazonais** | Natal, Halloween, Carnaval, festa junina e outras datas. | Grátis + Premium | No aparelho |
| **Licença comercial ampliada** | Uso comercial garantido nos ativos premium e crédito de autor quando necessário. | Premium | No aparelho |

<a id="l-exportacao-publicacao-e-compartilhamento"></a>

### L. Exportação, publicação e compartilhamento

_O momento da verdade: sair do app sem susto, no formato certo, com todas as opções que o usuário espera._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Resolução** | 480p, 720p, 1080p, 2K, 4K e 8K conforme aparelho e plano; grátis até 1080p. | Grátis + Premium | No aparelho |
| **Taxa de quadros** | 24 a 120 fps; 30 fps no grátis, 60/120 no Premium. | Grátis + Premium | No aparelho |
| **Bitrate automático ou manual** | Perfis que mostram o tamanho estimado; manual em Mbps no modo avançado. | Grátis + Premium | No aparelho |
| **Codec** | H.264, H.265/HEVC e AV1 quando disponíveis, com aceleração por hardware. | Grátis | No aparelho |
| **Formato e transparência** | MP4, MOV, WebM e exportação com canal alfa (WebM) para composições. | Grátis + Premium | No aparelho |
| **Áudio da exportação** | AAC 48 kHz, estéreo, 128–320 kbps; exportar só áudio em MP3, WAV ou M4A. | Grátis + Premium | No aparelho |
| **Exportar quadro ou capa** | Salva um quadro em PNG/JPG e exporta a capa do projeto. | Grátis | No aparelho |
| **Legenda embutida ou arquivo** | Legendas queimadas ou exportadas em SRT/VTT. | Grátis | No aparelho |
| **Exportar transcrição** | Texto da transcrição em TXT, DOC ou PDF. | Grátis | No aparelho |
| **Exportar projeto e backup** | Pacote .zip com mídia e projeto para abrir em outro aparelho. | Grátis | No aparelho |
| **Exportar como modelo** | Transforma o projeto em modelo com espaços substituíveis. | Premium | Nuvem |
| **Exportação rápida e em lote** | Reexportar com a última configuração; gerar várias versões de uma vez. | Premium | No aparelho |
| **Exportação em segundo plano** | Continua com o app fechado, com notificação, fila e cancelamento. | Grátis | No aparelho |
| **Exportar só a seleção** | Define o trecho de início e fim e exporta apenas ele. | Grátis | No aparelho |
| **Presets de plataforma** | TikTok, Reels, Shorts, YouTube, WhatsApp/Status, X, LinkedIn, com ajustes prontos. | Grátis | No aparelho |
| **Prévia de zona segura** | Mostra como o vídeo aparece com botões e legendas das redes. | Grátis | No aparelho |
| **Tamanho e tempo estimados** | Mostra tamanho do arquivo e tempo restante antes de começar. | Grátis | No aparelho |
| **Checagem de espaço e retomada** | Avisa antes de faltar espaço, libera e retoma a exportação sem refazer. | Grátis | No aparelho |
| **Aviso de itens pagos na timeline** | Antes de exportar, lista o que é premium e permite trocar, remover ou localizar. | Grátis | No aparelho |
| **Marca d’água** | Saída grátis com marca discreta; remoção total no Premium (projeto manual sem itens pagos sai limpo). | Grátis + Premium | No aparelho |
| **Validação de direitos** | Alerta sobre música ou ativo protegido antes de publicar. | Grátis | No aparelho |
| **HDR, 10 bits e 4K 60** | Exportação avançada em aparelhos compatíveis. | Premium | No aparelho |
| **Publicar direto nas redes** | Conecta contas, escolhe legenda e hashtags e publica sem sair do app. | Grátis | Nuvem |
| **Agendar publicação** | Programa o post para o melhor horário. | Premium | Nuvem |
| **Salvar na galeria ou álbum** | Salva em álbum próprio e também compartilha pelo menu do Android. | Grátis | No aparelho |
| **Salvar na nuvem** | Google Drive, OneDrive ou nuvem do app. | Grátis | Nuvem |
| **Link de visualização ou projeto** | Compartilha por link, com permissão de ver ou editar. | Premium | Nuvem |
| **Transferir projeto por QR code** | Leva o projeto para outro aparelho sem cabo. | Grátis | No aparelho |
| **Exportar GIF e live photo** | GIF curto e imagem em movimento a partir do trecho. | Grátis | No aparelho |
| **Resumo de exportação** | Duração, resolução, tamanho e formato antes de confirmar. | Grátis | No aparelho |

<a id="m-projeto-armazenamento-conta-e-nuvem"></a>

### M. Projeto, armazenamento, conta e nuvem

_O que garante que nada se perde: salvamento automático, versões, espaço e sincronização._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Salvamento automático contínuo** | Salva a cada comando concluído; recupera após crash, fechamento em segundo plano ou bateria. | Grátis | No aparelho |
| **Histórico de versões e snapshots** | Volta a uma versão anterior; 7 dias no grátis e 30 dias no Premium. | Grátis c/ limite + Premium | Nuvem |
| **Rascunhos na tela inicial** | Continua de onde parou, renomeia, duplica e organiza em pastas. | Grátis | No aparelho |
| **Proteção do projeto** | PIN ou biometria para esconder projetos. | Grátis | No aparelho |
| **Gestão de armazenamento** | Mostra tamanho do projeto, cache e proxies e libera espaço em um toque sem apagar projetos. | Grátis | No aparelho |
| **Religar mídia ausente** | Localiza o arquivo movido pela impressão digital e religa sem perder cortes. | Grátis | No aparelho |
| **Importar de várias fontes** | Galeria, câmera, Google Drive/OneDrive/Fotos, link e menu Compartilhar do Android. | Grátis | No aparelho |
| **Coleções e pastas de mídia** | Agrupa cenas por projeto ou evento. | Grátis | No aparelho |
| **Nuvem e sincronização** | Projetos entre Android, web e desktop; espaço grátis pequeno e 100 GB–1 TB nos planos. | Grátis c/ limite + Premium | Nuvem |
| **Backup automático** | Envia projetos e mídias para a nuvem com criptografia. | Premium | Nuvem |
| **Abrir no navegador** | Edita o mesmo projeto no computador pelo navegador. | Premium | Nuvem |
| **Compartilhar projeto na nuvem** | Link com permissão de ver, comentar ou editar. | Premium | Nuvem |
| **Conta e login** | Google, e-mail ou telefone; recupera senha e migra de aparelho. | Grátis | Nuvem |
| **Assinatura e compras** | Planos, restauração de compras, código promocional e histórico de pagamento. | Grátis | Nuvem |
| **Configurações do app** | Idioma, tema claro/escuro, tamanho do texto, qualidade de prévia e uso de dados. | Grátis | No aparelho |
| **Modo offline** | Edita sem internet; biblioteca baixada continua disponível. | Grátis | No aparelho |
| **Modo leve** | Desliga efeitos pesados e reduz animações para aparelhos simples. | Grátis | No aparelho |
| **Acessibilidade** | TalkBack, alto contraste, fonte maior, legendas e redução de movimento. | Grátis | No aparelho |
| **Atendimento e ajuda** | Central de ajuda, chat de suporte, feedback e denúncia de abuso. | Grátis | Nuvem |
| **Privacidade e consentimento** | Exclui conta e dados; consentimento para IA de rosto e voz; aviso do que vai à nuvem. | Grátis | Nuvem |
| **Controle de dados móveis** | Baixar biblioteca e sincronizar só no Wi-Fi. | Grátis | No aparelho |
| **Perfil e créditos** | Conquistas, projetos, modelos salvos e saldo de créditos. | Grátis | Nuvem |
| **Central de direitos autorais** | Política, contestação e remoção de conteúdo. | Grátis | Nuvem |

<a id="n-colaboracao-e-equipe"></a>

### N. Colaboração e equipe

_Para criadores, agências e pequenas empresas que precisam produzir a quatro mãos._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Compartilhar projeto com permissões** | Link com papel de visualizador, revisor ou editor. | Premium | Nuvem |
| **Convidar por e-mail ou contato** | Convite direto com explicação de acesso. | Premium | Nuvem |
| **Edição em tempo real** | Presença de quem está editando, cursor e alterações ao vivo. | Premium | Nuvem |
| **Comentários com tempo e @menções** | Comentários presos a um instante do vídeo, com respostas. | Premium | Nuvem |
| **Revisão e aprovação** | Pedir alterações, marcar aprovado e checklist de correções. | Premium | Nuvem |
| **Histórico de versões da equipe** | Quem mudou o quê e quando; restaurar versões. | Premium | Nuvem |
| **Brand kit** | Logo, cores, fontes, assinatura e templates da marca. | Premium | Nuvem |
| **Biblioteca da equipe** | Assets compartilhados e permissões por pasta. | Premium | Nuvem |
| **Templates bloqueados** | Campos editáveis fixos para manter o padrão visual. | Premium | Nuvem |
| **Notificações da equipe** | Avisa sobre comentários, entregas e aprovações. | Premium | Nuvem |
| **Transferir propriedade do projeto** | Muda o dono mantendo o histórico. | Grátis | Nuvem |
| **Espaço de equipe em nuvem** | Pastas compartilhadas, cota única e faturamento por assento. | Premium | Nuvem |

<a id="o-camera-gravacao-e-utilitarios-criativos"></a>

### O. Câmera, gravação e utilitários criativos

_A aba de ferramentas que funciona sem projeto: o canivete suíço que aumenta o tempo dentro do app._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Câmera integrada com filtros ao vivo** | Grava já com cor, beleza, efeitos, modos lento e time-lapse. | Grátis | No aparelho |
| **Auxílios de gravação** | Grade de composição, nível de horizonte, contagem regressiva e modo espelho. | Grátis | No aparelho |
| **Gravador de tela** | Grava a tela com áudio interno e câmera frontal (gameplay/reaction). | Grátis | No aparelho |
| **Teleprompter** | Roteiro rolando na tela, com velocidade, tamanho e modo espelhado, dentro do app. | Grátis | No aparelho |
| **Roteiro e storyboard com IA · IA** | Gera script, cenas e plano de gravação. | Créditos IA | Nuvem |
| **Colagem de fotos e vídeos** | Grade ou layout livre com margens, bordas e animação. | Grátis | No aparelho |
| **Foto para vídeo** | Slideshow com duração por foto, zoom/pan, transições, texto e trilha. | Grátis | No aparelho |
| **Conversor de formatos** | Vídeo↔áudio, MP4/MOV/WebM, MP3/WAV e GIF. | Grátis | No aparelho |
| **Compressor de vídeo** | Reduz o tamanho com prévia, qualidade escolhida e tamanho-alvo em MB. | Grátis | No aparelho |
| **Cortador rápido** | Apara um vídeo sem abrir projeto. | Grátis | No aparelho |
| **Remover áudio de vídeo** | Deixa mudo em um toque. | Grátis | No aparelho |
| **Redimensionar para redes** | Corta e ajusta a proporção com enquadramento manual. | Grátis | No aparelho |
| **Velocidade rápida de arquivo** | Acelera ou desacelera o vídeo inteiro. | Grátis | No aparelho |
| **Transcritor de arquivo externo · IA** | Gera legenda para vídeo que não está no editor. | Grátis c/ limite + Premium | Ambos |
| **Reaproveitar vídeo longo em cortes · IA** | Separa os melhores trechos e monta versões curtas. | Créditos IA | Nuvem |
| **Editor de foto** | Recorte, filtros, ajustes, retoque, texto, moldura, desfoque e colagem. | Grátis | No aparelho |
| **Remoção de objeto e fundo em foto · IA** | Apaga elementos, troca o fundo e retoca. | Créditos IA | Nuvem |
| **Gerador de capa e thumbnail · IA** | Extrai quadro, aplica modelo de capa e sugere com IA. | Grátis + Créditos IA | Ambos |
| **Gerador de imagem por IA · IA** | Cria imagens, artes e fundos para usar no vídeo. | Créditos IA | Nuvem |
| **GIF maker** | Vídeo curto para GIF com qualidade ajustável. | Grátis | No aparelho |
| **Vídeos de negócio e produto** | Modelos com fotos de produto, preço e chamada para venda. | Grátis + Premium | No aparelho |
| **Vídeo de memórias com fotos** | Monta apresentação com música e transições a partir de álbuns. | Grátis | No aparelho |
| **Contagem de caracteres e tempo de fala** | Ajuda a medir o texto para narração ou legenda. | Grátis | No aparelho |
| **Gravador de áudio e transcrição · IA** | Grava voz/ata e transcreve em texto. | Grátis c/ limite + Créditos IA | Ambos |
| **Anotações e ideias** | Bloco de notas com roteiros e ganchos salvos no projeto. | Grátis | No aparelho |

<a id="p-android-desempenho-compatibilidade-e-acessibilidade"></a>

### P. Android: desempenho, compatibilidade e acessibilidade

_O que faz o editor funcionar de verdade em celulares de todo tipo de preço._

| Recurso | O que faz / como funciona | Acesso | Onde roda |
|---|---|---|---|
| **Perfis de desempenho** | Prévia, camadas e exportação se adaptam à RAM, ao chip e à classe de desempenho de mídia do aparelho. | Grátis | No aparelho |
| **Modo leve automático** | Reduz resolução de prévia e efeitos em aparelhos de entrada sem avisar o usuário. | Grátis | No aparelho |
| **Aproveitamento de NPU/NNAPI** | IA local acelerada por GPU/NPU quando disponível, com CPU como reserva. | Grátis | No aparelho |
| **Suporte a aparelhos variados** | Android 10+ (mínimo sugerido), celulares, tablets, dobráveis e Chromebooks em retrato e paisagem. | Grátis | No aparelho |
| **Orientação e armazenamento** | Lida com armazenamento escopado e permissões por arquivo. | Grátis | No aparelho |
| **Formatos do dispositivo** | HEVC/AV1/10 bits/HDR do aparelho e listas remotas de exceção por modelo. | Grátis | No aparelho |
| **Compartilhamento do Android** | Recebe mídia pelo menu Compartilhar e envia pelo Quick Share. | Grátis | No aparelho |
| **Serviços em segundo plano** | Exportação e sincronização com notificação e respeito aos limites do sistema. | Grátis | No aparelho |
| **Localização e idioma** | Português do Brasil nativo, com revisão de termos; suporte a vários idiomas. | Grátis | No aparelho |
| **Privacidade por padrão** | Processamento local; envio à nuvem só com escolha explícita e aviso do que sai do aparelho. | Grátis | No aparelho |
| **Testes em aparelhos reais** | Laboratório com 10–15 aparelhos de chips diferentes, comparação de prévia vs. exportação e testes de calor. | Grátis | No aparelho |
| **Compatibilidade de página de memória** | Bibliotecas nativas compiladas para páginas de 16 KB (exigência para Android 15+). | Grátis | No aparelho |

---

<a id="5-gratis-premium-creditos"></a>

## 5. Grátis × Premium × Créditos

A divisão não é arbitrária: **o que roda no aparelho é barato e pode ser grátis ou virar assinatura; o que gera conteúdo na nuvem custa dinheiro a cada uso e precisa de créditos.** É essa a lógica do mercado e a que recomendamos repetir — com mais generosidade no grátis.

<a id="os-quatro-cofres"></a>

### Os quatro cofres

**Grátis (para sempre)**

Edição completa na timeline (cortar, dividir, aparar, ripple, desfazer), texto simples, filtros/transições/efeitos básicos, músicas e sons grátis, legendas manuais com importação/exportação SRT, 720p e 1080p a 30 fps (1080p 60 se o aparelho suportar), exportação limpa em projeto manual sem itens pagos, salvamento automático, rascunhos ilimitados, modelos grátis e **uma cota mensal de créditos** para o usuário experimentar IA.

**Grátis c/ limite (conversão)**

Efeitos, modelos e fontes com selo (testar uma vez assistindo a um anúncio ou exportar com marca d’água), legendas automáticas com cota mensal e idiomas limitados, corte automático por silêncio com limite, biblioteca grátis parcial, armazenamento na nuvem pequeno, limitação de trilhas extras, marca d’água quando o projeto usa item premium, anúncios e teste do Premium por 7 dias.

**Premium (assinatura)**

Sem anúncios e sem marca d’água (incluindo modelos premium), 2K/4K/60 fps/8K/HDR/10 bits, biblioteca completa (música, stock, efeitos, fontes, LUTs), legendas automáticas ilimitadas com tradução, bilíngue e falantes identificados, trilhas ilimitadas, exportação em lote e em alta qualidade, nuvem de 100 GB a 1 TB com backup e sincronização, colaboração e brand kit, vozes mais naturais de texto-para-fala, todos os modelos e efeitos.

**Créditos IA (por uso)**

Geração de vídeo, imagem e música; avatares e foto que fala; dublagem e clonagem de voz; remoção de objeto e fundo de alta qualidade; upscale, interpolação de quadros, reiluminar, estender vídeo, expandir imagem; clonar movimento; resumir vídeo longo em cortes. Custo em créditos mostrado **antes** de gerar, com estorno automático em caso de falha.

<a id="planos-e-precos-de-referencia-observado-em-novdez2026"></a>

### Planos e preços de referência (observado em nov–dez/2026)

Faixas observadas no mercado internacional e no Brasil; variam por loja, país, câmbio e promoção. A estrutura de níveis (gratuito → móvel → pro → ultra → times) é a recomendação.

| Plano | Para quem | O que inclui (referência) | Preço de referência |
|---|---|---|---|
| **Gratuito** | Iniciantes e curiosos | Edição completa, assets grátis, export limpo 1080p em projeto manual, cota de IA (~100 créditos/mês) | US$ 0 |
| **Plus / móvel** | Quem edita só no celular | Mais templates e efeitos, IA essencial, ~100 GB nuvem, sem anúncios | ≈ US$ 9,99/mês (referência do mercado) |
| **Pro** | Criador sério e social media | 4K/60, biblioteca completa, legendas ilimitadas, ~1.200 créditos/mês, ~1 TB nuvem, colaboração, multi-dispositivo | ≈ US$ 19,99/mês ou ≈ US$ 179,99/ano (≈ R$ 44–66/mês e R$ 350+/ano no Brasil, conforme loja) |
| **Ultra** | Produção em volume | Tudo do Pro + créditos em massa (~8.645/mês) e recursos de IA exclusivos | ≈ US$ 79/mês |
| **Times** | Agências e empresas | Assentos, brand kit, permissões, armazenamento de equipe | ≈ US$ 12,49–24,99 por assento/mês |

O mercado mostra três formatos de pagamento: assinatura (dominante), **compra única** (ex.: ≈ US$ 29,99, sem assinatura — nicho de editores avançados) e **créditos avulsos** (1 crédito ≈ US$ 0,01; vídeo generativo cobrado por segundo, ex.: ≈ US$ 0,12/s em promoções). Vale oferecer assinatura + pacotes avulsos de créditos sem obrigar upgrade de plano.

<a id="regras-de-paywall-justo-ux"></a>

### Regras de paywall justo (UX)

- **Selo de plano desde a biblioteca e na timeline.** Nada de descobrir o custo só no fim.
- **Três paywalls separados:** qualidade (4K), ferramenta premium e créditos de IA; nunca misturados na mesma mensagem.
- **Antes de exportar, uma lista** dos itens pagos na timeline com “trocar”, “remover” ou “assinar”. Nunca bloqueio mudo.
- **Marca d’água só com aviso prévio** e opção de sair com ela visível no preview; projeto manual com ativos grátis sai limpo.
- **Créditos: custo, tempo estimado e teto diário** mostrados antes de gerar; falha devolve crédito automaticamente.
- **“Testar 1 vez”** (anúncio curto) para efeitos e modelos com selo — o usuário experimenta antes de comprar.
- **Preço em moeda local**, anual com desconto, plano família/estudante, teste de 7 dias; cancelar em dois toques e restaurar compra.
- **Não piorar o que era grátis sem aviso.** A dor número 1 dos usuários é ver recursos antes livres virarem pagos.
- **O primeiro vídeo do usuário sai limpo** — nenhum limite que trave a primeira experiência.
- **Transparência total:** o que é grátis, com limite, premium e crédito fica explicado numa tela de “planos” comparável em 10 segundos.

<a id="onde-vamos-ganhar-do-mercado"></a>

### Onde vamos ganhar do mercado

- **Grátis mais generoso que o líder:** 1080p a 60 fps sem marca d’água em projeto manual, IA local básica gratuita, mais trilhas.
- **Monetizar só onde custa dinheiro:** nuvem, IA generativa, biblioteca premium e colaboração.
- **Créditos honestos:** custo antes, estorno em falha, pacote avulso sem forçar upgrade.
- **Preço regional** e opção de compra única ou vitalícia para quem odeia assinatura.

---

<a id="6-benchmark-e-lacunas"></a>

## 6. Benchmark e lacunas

A referência de 90% é o líder de vídeos curtos: ecossistema de modelos (12 milhões+), suíte completa de IA, fluxo rápido para publicar e planos em vários níveis com créditos. O espaço está nas dores que ele mesmo cria.

<a id="sete-arquetipos-que-dividem-o-android"></a>

### Sete arquétipos que dividem o Android

| Arquétipo | Diferencial central | Modelo de preço |
|---|---|---|
| **Líder de mercado (referência 90%)** | Fluxo veloz, 12M+ modelos, legendas automáticas, suíte de IA | Assinatura em níveis + créditos de IA |
| **Profissional multitrilha** | Edição não-linear séria no celular/tablet, 6+6 trilhas | Compra única (~US$ 29,99) |
| **Gratuito sem marca d’água** | Timeline limpa, LUTs, curvas, 4K limpo no grátis | Assinatura acessível + anúncios |
| **Rápido para redes** | Curva mínima, cortes e proporções prontos, app leve | Assinatura de entrada ou vitalício |
| **IA e efeitos de consumo** | Muitos efeitos prontos, remoção de objeto, geração por prompt | Assinatura + créditos |
| **Ecossistema pro móvel** | Extensão de suíte desktop, cor e áudio confiáveis | Grátis no móvel; suíte paga |
| **Estúdio com loja de assets** | Camadas e chroma maduros, loja interna de transições e adesivos | Assinatura intermediária |

<a id="as-dores-que-viram-oportunidade"></a>

### As dores que viram oportunidade

| Dor do usuário | Frequência | Nossa resposta |
|---|---|---|
| **Paywall agressivo e trava surpresa na exportação** | Muito alta | Selo na timeline, lista de itens pagos antes de exportar, 1080p limpo no projeto manual |
| **Aumento abrupto de preço e fadiga de assinatura** | Alta | Planos transparentes, créditos avulsos, opção vitalícia/família, preço regional |
| **Marca d’água intrusiva no grátis** | Alta | Sem marca d’água em projeto manual; marca opcional e discreta só quando há item premium |
| **Travamento em 4K e fechamento em segundo plano** | Alta | Proxy automático, perfis de desempenho, salvamento contínuo e exportação retomável |
| **Consumo excessivo de armazenamento e cache oculto** | Média-alta | Gestor de armazenamento visível, limpeza em um toque sem apagar projetos |
| **Privacidade e disponibilidade regional** | Média | Processamento local por padrão, aviso claro do que sobe, modo offline real |
| **Créditos de IA confusos** | Média | Custo e tempo antes de gerar, estorno automático, teto diário |

<a id="onde-ganhar-de-vez"></a>

### Onde ganhar de vez

- **Confiança:** grátis honesto, sem pegadinha, sem recurso que “vira pago” sem aviso. É o principal motivo de desinstalação do mercado.
- **Desempenho em celular médio:** proxy, priorização de resposta ao toque, IA local — o Android tem muito aparelho de entrada.
- **Português do Brasil nativo:** legendas, voz sintética e suporte em PT-BR de qualidade, com preço regional.
- **IA local gratuita** para o que é leve (recorte, rastreio, legendas, silêncio, batidas) e créditos só para o que custa servidor.
- **Portabilidade e nuvem:** projeto que abre no celular e no navegador, backup e colaboração reais.
- **Acessibilidade e licenças claras:** audiodescrição, contraste, legenda em tudo e selos de direito autoral na biblioteca.

---

<a id="7-como-construir"></a>

## 7. Como construir

Resumo da arquitetura recomendada para viabilizar tudo isto no Android. Os números marcados como **meta** são alvos propostos para validar em aparelhos reais — não são garantias.

<a id="decisao-central"></a>

### Decisão central

**Motor de timeline próprio, com um único grafo de render usado na prévia e na exportação.** Decodificação e codificação no hardware do aparelho; composição em OpenGL ES; FFmpeg apenas como apoio; IA leve no aparelho e IA generativa na nuvem.

<a id="arquitetura-em-camadas"></a>

### Arquitetura em camadas

| Camada | Responsabilidade | Tecnologia recomendada |
|---|---|---|
| **Interface** | Telas, painéis, gestos, timeline | Kotlin + Jetpack Compose; timeline em Canvas próprio |
| **Estado e comandos** | Desfazer/refazer, seleção, regras de plano | Fluxo unidirecional; cada edição é um comando reversível |
| **Projeto** | Documento da timeline, versões, salvamento | Documento versionado, Room para índice, edição não destrutiva, tempo em inteiros |
| **Decodificação e codificação** | Abrir, decodificar, codificar, empacotar | Media3 (ExoPlayer, Transformer) e MediaCodec por hardware |
| **Composição e render** | Camadas, efeitos, cor, texto, máscaras | OpenGL ES 3.x atrás de interface própria (Vulkan só numa fase posterior) |
| **FFmpeg** | Formatos raros, extração de áudio, conversor | Compilado sem GPL/nonfree; nunca o caminho principal de decodificação/exportação |
| **IA local** | Segmentação, rastreio, voz, batidas, legendas | LiteRT com GPU quando houver e CPU de reserva |
| **Nuvem** | Conta, planos, créditos, modelos, IA na nuvem, sincronização | API própria, fila assíncrona, armazenamento de objetos, CDN e camada de adaptação de fornecedores |

> **Ponto de atenção número 1.** O player de composição do Media3 ainda descreve picture-in-picture, lado a lado e grade como “em desenvolvimento”, e a documentação lista transições cruzadas como não suportadas no compositor. Como PiP e transições são básicos no nosso catálogo, o motor deve ficar escondido atrás de interfaces próprias e ser provado numa **fase 0** de 6–8 semanas antes de investir no restante. Avaliar com testes se o Media3 atende nas demais situações ou se será necessário o compositor próprio desde o MVP.

<a id="perfis-de-aparelho-metas"></a>

### Perfis de aparelho (metas)

| Perfil | Referência | Prévia | Camadas de vídeo | Exportação máxima |
|---|---|---|---|---|
| **Entrada** | 4 GB de RAM | 540p com proxy | 2 | 1080p 30 |
| **Médio (alvo)** | 6–8 GB | 720p; proxy para 4K | 3 | 1080p 60; 4K 30 se testado |
| **Alto** | 8 GB+, boa classe de desempenho | 1080p | 6 | 4K 60 se testado |

Requisito mínimo sugerido: Android 10 (API 29), 64 bits, 4 GB de RAM e OpenGL ES 3.0. O perfil não sai só da RAM: usa classe de desempenho de mídia, consulta de codecs e um teste curto no primeiro uso.

| Meta no aparelho médio | Objetivo |
|---|---|
| Abertura a frio | até 2 s |
| Abrir projeto de 3 min | até 1,5 s |
| Resposta ao toque na timeline | até 100 ms |
| Prévia 1080p30, 2 vídeos + texto + 1 filtro | menos de 2% de quadros perdidos |
| Busca do quadro exato com proxy | até 200 ms (p95) |
| Exportar 60 s em 1080p30 (edição simples) | até 60 s |
| Diferença entre áudio e vídeo | até 40 ms |
| Memória total do app | até 700 MB |
| Sessões sem travamento / exportações concluídas | 99,5% ou mais / 98% ou mais |
| Download inicial | até 80 MB |

<a id="presets-de-exportacao-propostos-metas-a-calibrar"></a>

### Presets de exportação propostos (metas a calibrar)

| Saída | H.264 | H.265 | Tamanho aprox./min (H.264 / H.265) | Plano |
|---|---|---|---|---|
| 720p 30 | 5 Mbps | 3,5 Mbps | 38 / 26 MB | Grátis |
| 1080p 30 | 10 Mbps | 7 Mbps | 75 / 53 MB | Grátis |
| 1080p 60 | 15 Mbps | 10 Mbps | 113 / 75 MB | Grátis, se o aparelho suportar |
| 1440p 30 | 20 Mbps | 14 Mbps | 150 / 105 MB | Premium |
| 4K 30 | 45 Mbps | 28 Mbps | 338 / 210 MB | Premium |
| 4K 60 | 65 Mbps | 42 Mbps | 488 / 315 MB | Premium, em aparelhos aprovados |

Padrão: H.264 1080p30 pela compatibilidade; H.265 como “arquivo menor” quando houver codificador de hardware. Áudio AAC-LC 48 kHz, 192 kbps. Taxa variável por padrão.

<a id="roadmap-do-mvp-ao-completo"></a>

### Roadmap do MVP ao completo

Prazos são hipóteses de planejamento para um time de 8 a 10 pessoas (3–4 Android, 2 de motor gráfico/mídia, 1 backend, 1 IA, 1 design, 1 qualidade).

| Fase | Prazo | Entrega | Só avança se |
|---|---|---|---|
| **0. Prova técnica** | 6–8 semanas | Dois vídeos + texto + transição, com prévia e exportação pelo mesmo motor, em 5 aparelhos | Prévia igual à exportação; 30 fps no aparelho médio |
| **1. MVP** | 4–5 meses | Importar, cortar, dividir, ordenar, velocidade simples, texto, música, voz, filtros, transições básicas, 1 sobreposição, proporções, salvamento automático, desfazer, 1080p em segundo plano | 98% das exportações concluídas; 99,5% sem travamento |
| **2. Edição completa** | 3–4 meses | Mais camadas, keyframes, curvas de velocidade, máscaras, chroma, mistura, ajuste de cor e LUT, efeitos, proxy automático, assinatura, 4K e H.265 | Metas do perfil médio cumpridas |
| **3. IA útil** | 3–4 meses | Legendas, remoção de fundo, batidas, silêncio, reenquadramento, redução de ruído, estabilização, rastreio; primeiros recursos na nuvem e créditos | Custo por usuário dentro do teto; estorno automático funcionando |
| **4. Conteúdo e crescimento** | 3–4 meses | Modelos, biblioteca licenciada, colagem, capa, teleprompter, conversor, sincronização e comunidade com moderação | Licenças fechadas; retenção melhor com modelos |
| **5. Completo avançado** | 4–6 meses | IA generativa, dublagem, avatares, remoção de objeto, HDR, Vulkan seletivo, colaboração, tablet e dobrável | Demanda comprovada e margem positiva por recurso |

Total em sequência: cerca de 18 a 25 meses; o MVP chega em 5 a 7 meses após o início. Fora do MVP: IA generativa, comunidade, colaboração, HDR, Vulkan e 4K 60.

<a id="riscos-principais-e-resposta"></a>

### Riscos principais e resposta

| Risco | Resposta |
|---|---|
| Codecs variam por aparelho | Teste real, lista remota de exceções, codec alternativo |
| Prévia diferente do vídeo final | Grafo único de render e comparação automática de imagens |
| Limites do player de composição em várias camadas | Interface própria + compositor OpenGL; provar na fase 0 |
| Custo da IA sai do controle | Créditos, tetos, cache e estimativa prévia |
| Licenças de código, codecs, músicas e fontes | Revisão jurídica e inventário antes da fase 1 |
| Escopo de “tudo ao mesmo tempo” | Portões de qualidade entre fases |

> **Primeiro passo recomendado:** executar a fase 0 (prova técnica) em aparelhos médios. Ela responde à maior incerteza do projeto — compor várias camadas em tempo real com o mesmo resultado na prévia e na exportação — antes de investir nas dezenas de recursos que dependem disso.

---

<a id="8-glossario"></a>

## 8. Glossário

- **Keyframe (quadro-chave)** — Ponto no tempo que guarda um valor (posição, escala, opacidade, volume). Entre dois keyframes o app interpola e anima.
- **Ripple** — Excluir um clipe “fechando o buraco”: os seguintes deslizam para ocupar o espaço, mantendo o ritmo do vídeo.
- **Proxy** — Versão leve e de baixa resolução do vídeo, usada só na prévia para não travar; a exportação sempre usa o original.
- **LUT** — Arquivo de tabela de cor (.cube) que aplica um “look” ou converte perfis de câmera (ex.: LOG para Rec.709).
- **Chroma key** — Remoção de uma cor de fundo (tela verde/azul) por conta-gotas, tolerância e suavização.
- **Blend mode** — Forma como uma camada se mistura com a de baixo: multiplicar, tela, sobrepor, luz suave, diferença etc.
- **Speed ramp** — Curva de velocidade: o clipe acelera e desacelera ao longo do tempo, com presets e pontos de controle.
- **Interpolação de quadros** — IA que cria quadros intermediários para transformar 30 fps em câmera lenta suave de 60/120 fps.
- **Motion tracking** — Rastreio de um ponto ou objeto para fixar texto, adesivo ou efeito a ele ao longo do vídeo.
- **Cutout** — Recorte automático do sujeito (por IA) para trocar o fundo sem tela verde.
- **Codec** — Formato de compressão do vídeo (H.264, H.265/HEVC, AV1) e do áudio (AAC). Influencia tamanho, qualidade e compatibilidade.
- **Bitrate** — Taxa de dados por segundo (Mbps). Maior bitrate, mais qualidade e arquivo maior.
- **FPS** — Quadros por segundo. 30 fps é o padrão; 60 e 120 geram movimento mais fluido e arquivos maiores.
- **LUFS** — Unidade de volume percebido usada para normalizar o áudio no padrão das plataformas.
- **Stems** — Separação de uma música em partes (voz, bateria, baixo, outros) para remixar ou isolar a voz.
- **Créditos de IA** — Moeda de consumo para recursos que geram conteúdo na nuvem. Incluídos no plano ou comprados à parte.
- **Zona segura** — Área da tela onde títulos e legendas não são cobertos por botões e textos das redes sociais.
- **Z-order** — Ordem de empilhamento das camadas: quem fica por cima de quem na composição.

---

<a id="9-metodo-e-fontes"></a>

## 9. Método e fontes

Pesquisa de mercado com páginas oficiais de preços, comparativos independentes e análises de avaliações de usuários (nov–dez/2026); levantamento de recursos por categoria; verificação de viabilidade técnica e de desempenho no Android; e consolidação em um único catálogo. Nenhuma marca real é citada, conforme pedido — os nomes e links completos estão no relatório de pesquisa anexado ao thread.

- **Preços e limites** do líder de mercado (grátis × Standard × Pro × Ultra × Times; créditos mensais; nuvem; marca d’água) e de cinco concorrentes de nicho.
- **Compatibilidade e desempenho:** documentação do Media3 (CompositionPlayer/Transformer), MediaCodec, OpenGL ES/Vulkan, LiteRT, limites de tarefas em segundo plano do Android 15 e páginas de 16 KB.
- **Dores de usuários:** avaliações de loja, fóruns e reviews de 2025–2026 compilados em sete padrões de reclamação.

_Documento vivo: revise os preços e limites antes de qualquer decisão comercial, pois variam por país, loja, câmbio e promoção. Metas de desempenho, prazos e bitrates marcados como “meta” são hipóteses de planejamento a validar em aparelhos reais._
# PRD — project1: editor de vídeo móvel completo

Fonte: `project1.md`. Este PRD exige **todos** os recursos do catálogo, um a um. Nenhum está fora do escopo.

## 0. Contrato com o agente de criação
- Este documento diz **o que** precisa existir e como deve se comportar. **Como** implementar é decisão do agente de criação.
- Presume-se que o agente dispõe de ferramentas nativas de IA, nuvem, banco de dados e outras. Ele escolhe quais usar.
- Tecnologias citadas no planejamento (seção 7 e descrições) são referência, não obrigação.
- A base atual do repositório é web. O planejamento pede Android; a forma de entrega é do agente, sem cortar recurso.
- Recurso só conta como feito se funcionar de verdade. Botão sem efeito, dado fixo ou resultado simulado não contam.
- O que não puder ser entregue fica registrado como pendente, com o motivo. Nunca é removido em silêncio.
- A fase define a ordem, não o que é opcional.

## 1. Produto
Editor de vídeo para terminar um vídeo com cara profissional em minutos, sem susto no final.

### Oito pilares
1. Simples por padrão, poderoso por trás: editar em três toques, ferramentas avançadas a um toque.
2. Modelos que levam ao viral: feed, sons virais e usar em um toque.
3. IA em todos os passos, do roteiro ao corte.
4. Timeline de desktop no celular.
5. Biblioteca licenciada integrada, com uso comercial claro.
6. Rápido e estável em qualquer aparelho.
7. Exporta do jeito que cada rede pede.
8. Sem pegadinha: plano e custo sempre visíveis antes.

### Cinco regras de ouro
1. O primeiro vídeo sai limpo, sem marca d’água.
2. O que custa servidor por uso é crédito, com custo anunciado antes.
3. Sem paywall surpresa.
4. Edição não destrutiva: o original nunca muda.
5. Privacidade primeiro: o local fica local; o que sobe é explicado.

## 2. Mapa de módulos (menu, abas e tela inicial)
01 Início e descoberta · 02 Criação rápida · 03 Timeline · 04 Vídeo e composição · 05 Cor e efeitos · 06 Texto e legendas
07 Áudio e voz · 08 Estúdio de IA · 09 Biblioteca · 10 Exportação · 11 Nuvem, conta e equipe · 12 Ferramentas

## 3. Jornadas obrigatórias (cada uma precisa funcionar de ponta a ponta)
- **U01 Onboarding:** sem login; interesses (viagem, negócios, memes, família, estudos); tour de 3 telas pulável; permissões só no uso; teste de 7 dias só ao tocar em recurso premium; consentimento antes de IA de rosto ou voz.
- **U02 Importar:** galeria com seleção múltipla e filtros, câmera, nuvens, compartilhar e links; aparo na importação; aviso e conversão de incompatível; proporção e nome; miniaturas em segundo plano.
- **U03 Criação em um toque:** modelo ou corte rápido por cena e batida; resultado abre na timeline manual; "começar do zero" mantém a mídia.
- **U04 Timeline:** montar trilhas; cortar com ímã e ripple; ajustar clipe; transições e cor; áudio e texto; conferir em loop, tela cheia e antes/depois.
- **U05 Legendas:** transcrever, revisar (apagar bloco corta o vídeo), estilizar na zona segura, traduzir, limpar vícios, exportar ou queimar.
- **U06 Áudio:** música com licença indicada, batidas, voz-over, limpeza, ducking e trilha por IA.
- **U07 Efeitos:** segurar para prever, ajustar, remover fundo, chroma, rastrear, favoritar e aplicar a todos.
- **U08 Estúdio de IA:** escolher ferramenta, ver custo e tempo, confirmar, fila (enviado, processando, pronto) com notificação, estorno em falha, resultado editável.
- **U09 Exportar:** prévia final, itens pagos, preset ou avançado, tamanho e espaço, segundo plano, salvar, compartilhar, publicar ou backup.
- **U10 Recuperar:** continuar de onde parou, religar mídia, retomar exportação e restaurar versão.
- **U11 Comunidade:** publicar, transformar em modelo, seguir, salvar, desafios e estatística de uso.
- **U12 Equipe:** convite e papéis, comentários no tempo, aprovação, brand kit, versão aprovada e histórico.
- **U13 Ferramentas:** utilitários sem abrir projeto, em 3 ou 4 toques, salvando à parte ou enviando à timeline.

## 4. Planos, créditos e paywall
- **Grátis:** timeline completa, texto, filtros e efeitos básicos, sons grátis, legendas manuais e SRT, 1080p, export limpo, autosave, rascunhos ilimitados, modelos grátis e cota mensal de créditos (~100).
- **Grátis com limite:** testar item selado com anúncio ou marca d’água, legendas e silêncio com cota, biblioteca parcial, nuvem pequena, trilhas limitadas, anúncios, teste de 7 dias.
- **Premium:** sem anúncios, 2K a 8K, HDR, biblioteca completa, legendas ilimitadas, trilhas ilimitadas, lote, 100 GB a 1 TB, colaboração e vozes naturais.
- **Créditos:** geração de vídeo, imagem e música, avatares, dublagem, clonagem, remoção, upscale, interpolação, relight, extensão e cortes de vídeo longo.
- Níveis: Gratuito, Plus (≈ US$ 9,99/mês), Pro (≈ US$ 19,99/mês, ~1.200 créditos, ~1 TB), Ultra (≈ US$ 79/mês, ~8.645 créditos), Times (≈ US$ 12,49–24,99 por assento). Preços são referência a revisar.
- Formas de pagamento: assinatura, compra única ou vitalícia e pacotes de créditos avulsos sem exigir upgrade.
- Selo de plano na biblioteca e na timeline. Paywalls separados para qualidade, ferramenta e créditos.
- Custo, tempo e teto diário antes de gerar. Falha devolve o crédito automaticamente.
- Preço em moeda local, anual com desconto, família e estudante, cancelar em dois toques, restaurar compra.
- Nada que era grátis vira pago sem aviso. O primeiro vídeo nunca é travado.
- Uma tela de planos comparável em 10 segundos.

## 5. Como ler o catálogo e quando um item está pronto
- Formato: `Acesso · Onde · Fase`. Acesso: G grátis, L grátis com limite, P premium, C créditos. Onde: A aparelho, N nuvem, AN ambos.
- **Plano:** o que o planejamento descreve. **Regra:** comportamento exigido neste produto.
- Pronto só quando, além da regra: funciona com mídia real; respeita acesso e selo; edições entram no desfazer e no salvamento; prévia igual à exportação; trata erro e falta de internet; é acessível e está em pt-BR.
- Itens N ou C também exigem fila, progresso, cancelamento, estorno e aviso do que sai do aparelho.
- Pisos para quantidades abertas (decisão deste PRD): "centenas" ≥ 200, "milhares" ≥ 2.000, "dezenas de idiomas" ≥ 30. Todo ativo precisa de licença válida.

## 6. Conflitos do planejamento, resolvidos
- **C1.** A área L reserva 60 fps ao Premium; a seção 5 promete 1080p60 grátis. Vale: 1080p60 grátis onde o aparelho suportar.
- **C2.** Marca d’água: só quando o projeto usa item pago e o usuário decide exportar assim.
- **C3.** A seção 6 promete IA local leve grátis, mas o catálogo marca rastreio 2D como Premium. Vale o catálogo; rever antes do lançamento.
- **C4.** Capacidades repetidas em duas áreas são construídas uma vez e aparecem nos dois lugares.

## 7. Catálogo obrigatório

### A. Linha do tempo e edição básica (31)
- **A01 Linha do tempo multitrilha** `G · A · F1` — Plano: Vídeo, imagem, áudio, texto, efeito e sobreposição empilhados em trilhas com ordem de camadas (z-order) ajustável. Regra: Trilhas de vídeo, imagem, áudio, texto, efeito e sobreposição; o usuário muda a ordem das camadas e a prévia reflete na hora.
- **A02 Trilhas extras com limite** `L + P · A · F2` — Plano: Até 4 trilhas de sobreposição no grátis e ilimitadas no Premium, respeitando a memória do aparelho. Regra: Ao passar de 4 sobreposições no grátis, avisar e oferecer o Premium sem apagar nada; no Premium, avisar quando o limite for o aparelho.
- **A03 Cabeça de reprodução e régua** `G · A · F1` — Plano: Arrastar, tocar e espiar (scrubbing) com prévia em tempo real do quadro sob o dedo. Regra: Régua com tempo legível em qualquer zoom; arrastar mostra o quadro sob o dedo.
- **A04 Ímã e encaixe (snap)** `G · A · F1` — Plano: Encaixe magnético em cortes, bordas de clipe, marcadores e batidas da música; liga/desliga em um toque. Regra: Ligado por padrão, com retorno visual ao encaixar; o estado escolhido é lembrado.
- **A05 Zoom e visão geral** `G · A · F1` — Plano: Pinça, barra de zoom e minimapa para projetos longos; botão de enquadrar tudo. Regra: Pinça centrada no ponto tocado; minimapa em projetos longos; enquadrar tudo em um toque.
- **A06 Seleção múltipla e caixa de seleção** `G · A · F2` — Plano: Escolher vários clipes e mover, duplicar, excluir ou aplicar efeito em lote. Regra: Ação em lote conta como um único passo de desfazer.
- **A07 Aparar quadro a quadro (trim)** `G · A · F1` — Plano: Alças de corte, modo de precisão com roda e “aparar até a cabeça de reprodução”. Regra: Alças, roda de precisão de um quadro e aparar até a cabeça; nunca além da mídia.
- **A08 Dividir (split)** `G · A · F1` — Plano: No playhead, em todos os clipes de uma vez, ou em pontos marcados. Regra: Três modos: clipe no playhead, todas as trilhas e pontos marcados.
- **A09 Excluir com e sem ripple** `G · A · F1` — Plano: Fechar o buraco automaticamente ou deixar o espaço em branco na trilha. Regra: O usuário escolhe fechar o buraco ou deixar o espaço; ripple preserva a sincronia de áudio e texto.
- **A10 Mover, reordenar e trocar de trilha** `G · A · F1` — Plano: Arrastar entre trilhas e inserir/sobrepor (insert/overwrite) mantendo a sincronia. Regra: Arrastar entre trilhas com inserir ou sobrepor, mostrando o destino antes de soltar.
- **A11 Copiar, colar, duplicar e colar atributos** `G · A · F1` — Plano: Duplicar clipes e copiar efeitos, cor e keyframes de um clipe para outro. Regra: Copiar clipe e colar atributos escolhidos (efeitos, cor, keyframes) como ações separadas.
- **A12 Desfazer e refazer** `G · A · F1` — Plano: Histórico amplo (100+ passos) com prévia da ação antes de confirmar. Regra: Pelo menos 100 passos, com nome da ação antes de confirmar; sobrevive a troca de tela.
- **A13 Detectar cenas e cortar por cena** `G · A · F3` — Plano: Divide o arquivo em planos automaticamente para acelerar a triagem. Regra: Propõe os cortes, o usuário revisa e aplica; aplicar é um passo de desfazer.
- **A14 Congelar quadro (freeze frame)** `G · A · F2` — Plano: Transforma um quadro em clipe com duração ajustável; aceita zoom e efeitos. Regra: Cria clipe do quadro atual com duração editável que aceita zoom e efeitos.
- **A15 Reverter clipe** `G · A · F2` — Plano: Toca o trecho de trás para frente com o áudio invertido junto. Regra: Inverte vídeo e áudio juntos, com progresso; reverter de novo volta ao original.
- **A16 Auto cut por silêncio · IA** `L + P · AN · F3` — Plano: Detecta pausas e remove sozinho; intensidade ajustável e prévia antes de aplicar (cota menor no grátis). Regra: Intensidade ajustável e prévia dos trechos a remover; cota menor no grátis, visível antes.
- **A17 Remover palavras de preenchimento · IA** `P · AN · F3` — Plano: Corta “né”, “tipo”, “éé” direto na transcrição e reflete no vídeo. Regra: Atalho do editor de clipes para a mesma capacidade de legendas (área G): revisar antes de cortar.
- **A18 Separar áudio do vídeo (detach)** `G · A · F1` — Plano: Joga o áudio para uma trilha própria, mantendo vídeo e som independentes. Regra: Áudio vira trilha própria, inicialmente sincronizado e depois independente.
- **A19 Sincronizar por som** `P · A · F3` — Plano: Alinha uma segunda câmera ou gravação externa pela forma de onda. Regra: Alinha duas gravações e informa quando não há correspondência confiável.
- **A20 Multicâmera** `P · A · F5` — Plano: Alterna entre ângulos sincronizados com troca de plano em um toque. Regra: Ângulos sincronizados em grade; um toque troca o plano e gera cortes editáveis.
- **A21 Trilha de ajuste (adjustment layer)** `G · A · F2` — Plano: Camada acima de vários clipes para aplicar filtro, cor ou efeito global. Regra: Filtro, cor ou efeito vale para tudo abaixo, somente na duração da camada.
- **A22 Clipe composto (ninho)** `P · A · F2` — Plano: Agrupa vários clipes e trata o conjunto como um clipe único, reutilizável. Regra: Agrupar vira um clipe reutilizável; abrir para editar e desfazer o ninho sem perda.
- **A23 Agrupar e desagrupar** `P · A · F2` — Plano: Move ou duplica um conjunto de clipes mantendo o arranjo. Regra: Mover e duplicar o conjunto mantendo posições relativas.
- **A24 Marcadores** `G · A · F2` — Plano: Pontos com cor e nota para batidas, falas e cortes planejados; navegação por eles. Regra: Cor e nota; ir ao anterior ou próximo; o ímã encaixa neles.
- **A25 Navegação rápida** `G · A · F1` — Plano: Pular para o corte anterior/seguinte, início/fim e reproduzir só a seleção. Regra: Corte anterior e seguinte, início, fim e tocar só a seleção.
- **A26 Reprodução em loop e velocidade da prévia** `G · A · F1` — Plano: Loop de trecho e prévia de 0,25x a 2x; ouvir só o áudio. Regra: Loop de trecho, prévia de 0,25x a 2x e modo só áudio; não altera a exportação.
- **A27 Prévia fluida com proxy** `G · A · F2` — Plano: Gera versão leve em segundo plano (540p/720p) para 4K e aparelhos médios; prévia adaptativa sem perder quadros. Regra: Gerada em segundo plano; a exportação usa sempre o original.
- **A28 Miniaturas e forma de onda** `G · A · F1` — Plano: Miniaturas do clipe e waveform do áudio desenhadas na timeline para cortar no olho. Regra: Aparecem progressivamente sem bloquear a edição.
- **A29 Substituir clipe mantendo efeitos** `G · A · F2` — Plano: Troca o arquivo mantendo o corte, a cor e os efeitos já aplicados. Regra: Mantém corte, cor e efeitos; se a mídia nova for mais curta, pedir ajuste.
- **A30 Exportar só o trecho selecionado** `G · A · F2` — Plano: Define início e fim na timeline e exporta apenas aquela faixa. Regra: Entrada e saída marcadas na timeline; mesma capacidade do item de seleção na área L.
- **A31 Bloquear, ocultar e silenciar** `G · A · F1` — Plano: Trava um clipe, desliga sua visibilidade ou seu som sem excluir. Regra: Três estados independentes e visíveis no clipe.

### B. Transformação, camadas e composição (28)
- **B01 Posição, escala, rotação e âncora** `G · A · F1` — Plano: Alças na tela, campos numéricos e ajuste fino por graus/percentual. Regra: Alças na tela e campos numéricos sincronizados; botão de redefinir.
- **B02 Espelhar e inverter** `G · A · F1` — Plano: Espelhamento horizontal/vertical do clipe ou da cena inteira. Regra: Por clipe ou cena inteira; textos da cena não ficam invertidos sem escolha explícita.
- **B03 Recortar (crop) livre e por proporção** `G · A · F1` — Plano: Moldura com grade, bordas arrastáveis e trava de proporção. Regra: Grade, bordas arrastáveis e trava de proporção; reversível.
- **B04 Proporção do projeto** `G · A · F1` — Plano: 9:16, 16:9, 1:1, 4:5, 4:3, 21:9 e personalizada; trocar a qualquer momento sem perder cortes. Regra: 9:16, 16:9, 1:1, 4:5, 4:3, 21:9 e personalizada; trocar preserva cortes e reenquadra.
- **B05 Transformação 3D e perspectiva** `P · A · F5` — Plano: Rotação em X/Y/Z e perspectiva para giros e cartões 3D. Regra: Rotação X, Y e Z com perspectiva, animável.
- **B06 Máscaras básicas** `G · A · F2` — Plano: Linear, espelhada, radial, retângulo e círculo, com prévia imediata. Regra: Linear, espelhada, radial, retângulo e círculo editáveis direto na prévia.
- **B07 Máscara poligonal e de traçado livre** `P · A · F2` — Plano: Desenho com caneta e pontos editáveis. Regra: Pontos adicionáveis, removíveis e curváveis.
- **B08 Suavização, inversão e expansão de máscara** `P · A · F2` — Plano: Feather para bordas suaves, inverter e expandir/contrair. Regra: Três controles separados: feather, inverter e expandir ou contrair.
- **B09 Máscara animada (keyframes)** `P · A · F2` — Plano: Move, gira e redimensiona a máscara ao longo do tempo; presets de transição por máscara. Regra: Keyframes de posição, rotação e tamanho; presets de transição por máscara.
- **B10 Máscara que segue pessoa ou objeto · IA** `C · AN · F3` — Plano: Segmentação por IA que acompanha o sujeito sem tela verde. Regra: Acompanha o sujeito, mostra onde perdeu e permite corrigir; custo exibido antes.
- **B11 Chroma key (tela verde)** `G · A · F2` — Plano: Conta-gotas, tolerância, suavização e remoção de vazamento de cor (spill). Regra: Conta-gotas, tolerância, suavização e spill, com visualização da máscara.
- **B12 Chave de luminância (luma key)** `P · A · F2` — Plano: Remove fundos claros/escuros ou usa luminância como máscara. Regra: Remove claros ou escuros, ou usa a luminância como máscara.
- **B13 Modos de mesclagem (blend)** `G · A · F2` — Plano: Mais de 20 modos (multiplicar, tela, sobrepor, luz suave, aditivo, diferença…) com opacidade. Regra: No mínimo 20 modos com opacidade e prévia imediata.
- **B14 Curva de opacidade** `G · A · F2` — Plano: Keyframes de opacidade com curvas de aceleração para fade e pulso. Regra: Keyframes com curvas de aceleração.
- **B15 Remover fundo por IA (cutout) · IA** `G + C · AN · F3` — Plano: Isola pessoa, cabelo, produto ou objeto em um toque, sem tela verde. Regra: Versão local grátis e versão de alta precisão por créditos, com a diferença explicada; alternar antes e depois.
- **B16 Substituir fundo** `G · A · F3` — Plano: Desfoque, cor sólida, gradiente, imagem ou vídeo atrás do sujeito recortado. Regra: Desfoque, cor, gradiente, imagem ou vídeo sobre o recorte.
- **B17 Aplicar recorte em lote · IA** `P · AN · F3` — Plano: Repete o cutout em vários clipes de uma vez. Regra: Vários clipes numa fila, com falha individual sem perder os demais.
- **B18 Picture-in-picture com moldura** `G · A · F1` — Plano: Borda, sombra, cantos arredondados e formato do quadro sobreposto. Regra: Uma sobreposição no MVP; borda, sombra, cantos e formato.
- **B19 Layouts de tela dividida** `G · A · F2` — Plano: Grades 2x2, 3x3, colagem, dueto e antes/depois prontos. Regra: 2x2, 3x3, colagem, dueto e antes e depois; cada célula ajustável.
- **B20 Colagem de vídeos e fotos** `G · A · F4` — Plano: Arrastar, redimensionar, ordenar e animar células livremente. Regra: Células livres: arrastar, redimensionar, ordenar e animar.
- **B21 Dueto e tela dividida sincronizada** `G · A · F4` — Plano: Dois clipes lado a lado com reprodução sincronizada. Regra: Dois clipes lado a lado com início e áudio configuráveis.
- **B22 Rastreio de movimento 2D** `P · A · F3` — Plano: Fixa texto, adesivo ou desfoque a um ponto/objeto que se move na cena. Regra: Escolher o ponto, fixar texto, adesivo ou desfoque e corrigir manualmente.
- **B23 Rastreamento de câmera 3D · IA** `P · AN · F5` — Plano: Reconstrói o movimento da câmera para inserir texto e objetos em 3D. Regra: Objetos e textos permanecem presos à cena; informar quando o vídeo não permite.
- **B24 Remover objeto (borracha de IA) · IA** `C · N · F5` — Plano: Apaga pessoas, letreiros ou objetos e preenche o fundo automaticamente. Regra: Pintar o objeto; o resultado é cópia nova, com original preservado.
- **B25 Formas e camadas de cor** `G · A · F2` — Plano: Retângulo, círculo, linha, seta e polígono com preenchimento, contorno e animação. Regra: Retângulo, círculo, linha, seta e polígono com preenchimento, contorno e animação.
- **B26 Texto como máscara (vídeo dentro do texto)** `P · A · F2` — Plano: Preenche a letra com um vídeo ou imagem em movimento. Regra: Mesma capacidade de "Texto com vídeo dentro" (área G), acessível pelas camadas.
- **B27 Cantos e bordas arredondadas** `G · A · F2` — Plano: Arredondamento de cantos e bordas estilizadas em qualquer clipe ou camada. Regra: Raio e estilo de borda em qualquer clipe ou camada.
- **B28 Gestos diretos na tela** `G · A · F1` — Plano: Pinça para escalar, dois dedos para girar, encaixe no centro e guias de alinhamento. Regra: Pinça, rotação com dois dedos, encaixe no centro e guias.

### C. Velocidade, tempo e movimento (12)
- **C01 Velocidade constante** `G · A · F1` — Plano: De 0,1x a 10x em qualquer clipe, com ajuste fino por controle deslizante. Regra: 0,1x a 10x com ajuste fino; a duração na timeline se atualiza e o áudio acompanha.
- **C02 Curva de velocidade (speed ramp)** `P · A · F2` — Plano: Gráfico com pontos de controle e presets (câmera lenta no toque, montanha-russa, aceleração). Regra: Pontos de controle e presets: câmera lenta no toque, montanha-russa e aceleração.
- **C03 Remapeamento de tempo por curva** `P · A · F2` — Plano: Curva totalmente personalizada, incluindo pausas e acelerações no mesmo clipe. Regra: Curva livre com pausas e acelerações no mesmo clipe.
- **C04 Interpolação de quadros (slow motion fluido) · IA** `P + C · AN · F3` — Plano: Simula quadros intermediários com fluxo óptico/IA para câmera lenta suave. Regra: Simular quadros para câmera lenta suave; custo antes quando for em nuvem.
- **C05 Velocidade reversa** `G · A · F2` — Plano: Câmera lenta ao contrário e reversão de trecho. Regra: Combina reversão e velocidade sem renderização manual pelo usuário.
- **C06 Congelar quadro com zoom** `G · A · F2` — Plano: Freeze com efeito de aproximação e som opcional. Regra: Freeze com aproximação e som opcional.
- **C07 Encaixar à música (fit to beat)** `P · A · F3` — Plano: Ajusta a duração do clipe para caber na batida ou no compasso. Regra: Ajusta a duração à batida ou compasso, com prévia.
- **C08 Auto slow motion · IA** `C · AN · F3` — Plano: Encontra o momento de ação e aplica câmera lenta automaticamente. Regra: Sugere o momento de ação; o usuário confirma o trecho.
- **C09 Time-lapse e hiperlapse** `G · A · F2` — Plano: Acelera vídeos longos com suavização de movimento. Regra: Fator de aceleração e suavização de movimento.
- **C10 Remover quadros parados/duplicados** `P · A · F3` — Plano: Detecta repetição e elimina o excesso para um movimento mais natural. Regra: Mostra o que será removido antes de aplicar.
- **C11 Loop de trecho** `G · A · F1` — Plano: Repete um clipe ou a seleção pelo número de vezes escolhido. Regra: Repetir N vezes como clipes editáveis.
- **C12 Efeito de trilha (frame echo)** `P · A · F2` — Plano: Deixa um rastro fantasma nos movimentos, ajustável em intensidade e quantidade. Regra: Intensidade e quantidade do rastro.

### D. Vídeo: qualidade, formato e desempenho (17)
- **D01 Estabilização** `G + P · A · F3` — Plano: Básica grátis; avançada com nivelamento de horizonte e recorte controlado no Premium. Regra: Básica grátis; avançada com horizonte e controle do recorte no Premium.
- **D02 Redução de ruído de vídeo** `P · A · F3` — Plano: Suaviza grão e baixa luz preservando detalhes. Regra: Intensidade com comparação antes e depois.
- **D03 Melhorar qualidade / upscale · IA** `C · N · F3` — Plano: Aumenta resolução (HD → 4K), nitidez e contraste com IA. Regra: HD para 4K, nitidez e contraste; gera cópia e informa custo antes.
- **D04 Corrigir cintilação e banding** `P · A · F3` — Plano: Remove piscadas de lâmpada e faixas de cor em cenas escuras. Regra: Correção de flicker e banding com prévia no trecho.
- **D05 Reiluminar cena (relight) · IA** `C · N · F5` — Plano: Muda direção e intensidade da luz no rosto e no ambiente. Regra: Direção e intensidade da luz; mesma capacidade de "Reiluminar" (área I).
- **D06 Correção de lente e olho de peixe** `P · A · F2` — Plano: Corrige distorção e vinheta da câmera original. Regra: Distorção e vinheta, com controle manual.
- **D07 Conversão LOG → Rec.709** `P · A · F2` — Plano: Aplica LUT de câmera para vídeo em perfil plano. Regra: Presets por câmera e LUT própria.
- **D08 HDR → SDR automático** `G · A · F2` — Plano: Converte vídeo HDR para exibição correta em telas comuns. Regra: Detectar HDR na importação e converter sem lavar as cores.
- **D09 Auto reframe · IA** `G · A · F3` — Plano: Reposiciona o assunto ao trocar para 9:16, 1:1 ou 16:9, seguindo o rosto ou o objeto. Regra: Segue rosto ou objeto ao mudar a proporção; permite corrigir o enquadramento.
- **D10 Preencher fundo** `G · A · F1` — Plano: Fundo desfocado, cor sólida, gradiente, imagem ou moldura para encaixar a proporção. Regra: Desfoque, cor, gradiente, imagem ou moldura.
- **D11 Guias de zona segura** `G · A · F1` — Plano: Mostra onde botões e legendas das redes cobrem a tela e ajusta o enquadramento. Regra: Por rede social, ligáveis, nunca gravadas no vídeo.
- **D12 Rotacionar e corrigir orientação** `G · A · F1` — Plano: Gira 90° e corrige metadados de orientação do celular. Regra: Ler a orientação do arquivo e permitir giro de 90°.
- **D13 Entrada 4K, 8K e 120 fps** `G · A · F2` — Plano: Importa arquivos grandes e de alta taxa, quando o aparelho suportar. Regra: Importar 4K, 8K e 120 fps quando o aparelho suportar; senão explicar o motivo.
- **D14 Saída 4K, 8K e 120 fps** `P · A · F2` — Plano: Exportação em alta resolução e taxa de quadros (conforme aparelho e plano). Regra: Oferecer só o que o aparelho aguenta e o plano permite.
- **D15 Aceleração por hardware** `G · A · F1` — Plano: GPU, HEVC e AV1 quando disponíveis, com queda automática para software. Regra: Usar quando houver, com queda automática e silenciosa para alternativa.
- **D16 Cache de prévia e render de efeitos** `G · A · F2` — Plano: Pré-renderiza efeitos pesados em cache local para tocar liso. Regra: Invalidar ao editar; limpável pelo gestor de armazenamento.
- **D17 Qualidade de prévia ajustável** `G · A · F1` — Plano: Automática, alta ou baixa para ganhar velocidade em aparelhos simples. Regra: Automática, alta ou baixa; não afeta a exportação.

### E. Cor, filtros e LUTs (20)
- **E01 Ajustes básicos** `G · A · F1` — Plano: Brilho, contraste, saturação, vibrance, exposição, temperatura, matiz, sombras, altas luzes, brancos e pretos. Regra: Os 11 controles: brilho, contraste, saturação, vibrance, exposição, temperatura, matiz, sombras, altas luzes, brancos e pretos.
- **E02 Nitidez, desfoque, vinheta, grão e claridade** `G · A · F1` — Plano: Ajustes finos de imagem em qualquer clipe ou na trilha de ajuste. Regra: Cinco controles independentes, em clipe ou trilha de ajuste.
- **E03 HSL por cor (8 canais)** `P · A · F2` — Plano: Ajusta cada cor isoladamente (matiz, saturação e luminosidade). Regra: Oito canais, cada um com matiz, saturação e luminosidade.
- **E04 Curvas RGB e por canal** `P · A · F2` — Plano: Curvas de tons com pontos e ajuste por canal de cor. Regra: Curva mestre e por canal, com redefinir.
- **E05 Roda de cores e equilíbrio de branco** `P · A · F2` — Plano: Rodas de 3 vias (sombras, médios, luzes), ponto de branco e cartão cinza. Regra: Três rodas, ponto de branco e cartão cinza.
- **E06 Color match · IA** `P + C · AN · F3` — Plano: Igualar a cor de um clipe à de outro com um toque. Regra: Escolher o clipe de referência; resultado permanece ajustável.
- **E07 Filtros prontos** `G + P · A · F1` — Plano: Centenas de filtros por categoria, com intensidade ajustável; parte grátis e parte premium. Regra: Categorias, intensidade de 0 a 100 e selo de plano em cada filtro.
- **E08 LUTs (.cube)** `P · A · F2` — Plano: Importar LUTs próprios e usar os da biblioteca com controle de intensidade. Regra: Importar .cube do usuário e usar a biblioteca, com intensidade.
- **E09 Looks e presets de cor** `G · A · F2` — Plano: Combinações salvas de ajustes; aplicar a todos os clipes com um toque. Regra: Salvar combinação própria e aplicar a todos os clipes.
- **E10 Escopos e medidores** `P · A · F2` — Plano: Waveform, vectorscope e histograma para avaliar luz e cor. Regra: Waveform, vectorscope e histograma atualizados com a prévia.
- **E11 Qualificadores de cor e máscaras de cor** `P · A · F5` — Plano: Seleciona uma cor/objeto e ajusta só aquela área ao longo do tempo. Regra: Selecionar cor ou objeto e ajustar só aquela área ao longo do tempo.
- **E12 Copiar e colar cor** `G · A · F2` — Plano: Replica a correção de um clipe em outros. Regra: Leva apenas a correção de cor.
- **E13 Faixa de ajuste de cor** `G · A · F2` — Plano: Aplica o mesmo look em cima de vários clipes. Regra: Mesma capacidade da trilha de ajuste (área A), com atalho na aba de cor.
- **E14 Duotone, sépia, P&B e negativo** `G · A · F1` — Plano: Efeitos de cor clássicos com mistura ajustável. Regra: Duotone, sépia, P&B e negativo, todos com mistura ajustável.
- **E15 Gradiente de cor e mapa de gradiente** `P · A · F2` — Plano: Coloriza o vídeo em duas ou mais cores conforme a luz. Regra: Duas ou mais cores mapeadas pela luz.
- **E16 Remoção de ruído cromático** `P · A · F3` — Plano: Corrige manchas de cor em sombras e cenas gravadas com pouca luz. Regra: Atua em sombras preservando detalhe.
- **E17 Equilíbrio automático por cena · IA** `P · A · F3` — Plano: Corrige cor e exposição automaticamente, cena a cena. Regra: Corrige cena a cena e permite desfazer ou ajustar cada uma.
- **E18 Tilt-shift (desfoque seletivo)** `P · A · F2` — Plano: Desfoca regiões criando miniatura ou foco dramático. Regra: Região de foco móvel com intensidade.
- **E19 Cor por máscara** `P · A · F2` — Plano: Aplica filtro ou ajuste só dentro de uma máscara. Regra: Qualquer filtro ou ajuste restrito à máscara.
- **E20 Filtros animados** `P · A · F2` — Plano: Filtros que mudam ao longo do tempo, com keyframes. Regra: Intensidade e parâmetros com keyframes.

### F. Efeitos visuais, transições e VFX (26)
- **F01 Transições** `G + P · A · F1` — Plano: Biblioteca com centenas de opções por categoria (fundir, zoom, cortina, giro, glitch), com duração e som próprios. Regra: Básicas no MVP, depois centenas por categoria (fundir, zoom, cortina, giro, glitch) com duração e som.
- **F02 Transição por máscara e luma wipe** `P · A · F2` — Plano: Transições personalizadas desenhando a máscara ou usando luminância. Regra: Desenhar a máscara ou usar luminância.
- **F03 Transição com som** `P · A · F2` — Plano: Efeito sonoro combinado ao corte ou à transição. Regra: Som vinculado ao corte, removível e com volume próprio.
- **F04 Transições 3D e de câmera** `G + P · A · F2` — Plano: Zoom 3D, push, spin e viagens de câmera. Regra: Zoom 3D, push, spin e viagem de câmera.
- **F05 Efeitos visuais (VFX)** `G + P · A · F2` — Plano: Partículas, faíscas, luz, fogo, fumaça, chuva, neve, bokeh e poeira, com intensidade e posição ajustáveis. Regra: Partículas, faíscas, luz, fogo, fumaça, chuva, neve, bokeh e poeira; intensidade e posição.
- **F06 Light leaks e lens flare** `G · A · F2` — Plano: Vazamentos de luz e reflexos de lente sobre a imagem. Regra: Sobreposições de luz com intensidade e cor.
- **F07 Efeitos analógicos e retrô** `P · A · F2` — Plano: VHS, CRT, glitch, film grain, super 8 e falhas de fita. Regra: VHS, CRT, glitch, grão, super 8 e falha de fita.
- **F08 Efeitos de câmera** `G + P · A · F2` — Plano: Handheld shake, zoom pulse, heartbeat, wiggle, echo, motion blur e flash. Regra: Shake, zoom pulse, heartbeat, wiggle, echo, motion blur e flash.
- **F09 Distorções** `P · A · F2` — Plano: Liquify, ripple, wave, fisheye, bulge, twirl e glitch geométrico. Regra: Liquify, ripple, wave, fisheye, bulge, twirl e glitch geométrico.
- **F10 Efeitos de rosto** `G + P · A · F3` — Plano: Beleza, maquiagem virtual, aumento de olhos, afinamento de rosto, clareamento e pele, com rastreio facial. Regra: Cada ajuste com intensidade, rastreio facial e desligado por padrão.
- **F11 Efeitos de corpo** `P · A · F5` — Plano: Cabeça grande/pequena, pernas longas, afinamento e alargamento com rastreio de corpo. Regra: Proporções corporais com rastreio; nunca aplicados automaticamente.
- **F12 Rastreio de mãos e gestos** `P · A · F5` — Plano: Ativa efeitos e adesivos com gestos das mãos. Regra: Gesto escolhido dispara o efeito ou adesivo.
- **F13 Filtros AR e máscaras faciais** `G + P · A · F3` — Plano: Máscaras animadas que acompanham o rosto em tempo real. Regra: Máscaras acompanham o rosto na câmera e no editor.
- **F14 Efeitos de estilo por IA · IA** `C · N · F5` — Plano: Anime, cartoon, 3D, pintura a óleo, pixel art, claymation e outras transformações. Regra: Anime, cartoon, 3D, óleo, pixel art e claymation como cópia nova.
- **F15 Efeitos de meme** `G · A · F2` — Plano: Zoom rápido, tremor, flash e invertido com padrões prontos. Regra: Zoom rápido, tremor, flash e invertido em um toque.
- **F16 Desfoque e censura** `G + P · A · F2` — Plano: Desfoque direcional, zoom blur, mosaico/pixelizado e censura que pode seguir o objeto. Regra: Direcional, zoom, mosaico e censura que segue o objeto.
- **F17 Molduras e bordas animadas** `G + P · A · F4` — Plano: Molduras estáticas e animadas, retrô, festivas e de marca. Regra: Estáticas, animadas, retrô, festivas e de marca.
- **F18 Adesivos animados e emojis em movimento** `G + P · A · F4` — Plano: Milhares de adesivos, GIFs e emojis com animação e tamanho ajustáveis. Regra: Adesivos, GIFs e emojis com tamanho, duração e animação.
- **F19 Efeitos de texto 3D, neon e luz** `P · A · F2` — Plano: Acabamentos de texto com profundidade, brilho e luz pulsante. Regra: Profundidade, brilho e luz pulsante sobre texto editável.
- **F20 Parallax 2.5D** `P · A · F5` — Plano: Cria profundidade e movimento a partir de foto ou vídeo (efeito Ken Burns avançado). Regra: Profundidade a partir de foto ou vídeo com intensidade.
- **F21 Pincel de luz e escrita luminosa** `P · A · F5` — Plano: Desenha traços de luz e escreve por cima do vídeo com animação. Regra: Desenhar traços e escrita animados no tempo.
- **F22 Visualizador de áudio (waveform)** `G + P · A · F2` — Plano: Barras, ondas e partículas que reagem à música. Regra: Barras, ondas e partículas reagindo à faixa escolhida.
- **F23 Combos de efeitos** `P · A · F2` — Plano: Presets que empilham vários efeitos e transições em um toque. Regra: Pilha aplicada de uma vez e depois editável item a item.
- **F24 Ajuste fino do efeito** `G · A · F1` — Plano: Intensidade, velocidade, cor, posição, ângulo e modo de mistura em cada efeito. Regra: Intensidade, velocidade, cor, posição, ângulo e mistura quando o efeito permitir.
- **F25 Prévia ao segurar** `G · A · F2` — Plano: Ver o efeito aplicado enquanto o dedo segura o selo, sem inserir na timeline. Regra: Segurar mostra, soltar remove; nada entra no histórico.
- **F26 Favoritos, categorias e busca** `G · A · F2` — Plano: Filtrar efeitos por categoria, uso e selo grátis/premium. Regra: Favoritos persistentes, filtro por categoria, uso e selo.

### G. Texto, tipografia e legendas (32)
- **G01 Adicionar texto** `G · A · F1` — Plano: Caixas com alças, posição, escala, rotação e camadas. Regra: Caixa com alças, posição, escala, rotação e camada.
- **G02 Estilo de texto** `G · A · F1` — Plano: Cor, degradê, contorno, sombra, brilho, fundo, borda, opacidade, espaçamento e entrelinha. Regra: Cor, degradê, contorno, sombra, brilho, fundo, borda, opacidade, espaçamento e entrelinha.
- **G03 Biblioteca de fontes** `G + P · A · F2` — Plano: Centenas de fontes por categoria e idioma; parte grátis, parte premium. Regra: Centenas de fontes com categoria, idioma, prévia e licença.
- **G04 Importar fonte própria** `P · A · F2` — Plano: Carregar arquivos TTF/OTF da pasta do aparelho. Regra: TTF e OTF; a fonte acompanha o projeto no backup.
- **G05 Modelos de texto animado** `G + P · A · F2` — Plano: Máquina de escrever, pop, karaokê, neon, 3D, manuscrito, glitch e elástico. Regra: Máquina de escrever, pop, karaokê, neon, 3D, manuscrito, glitch e elástico.
- **G06 Animações de entrada, saída e loop** `G · A · F2` — Plano: Direção, duração e curva de aceleração em cada animação. Regra: Entrada, saída e loop com direção, duração e curva.
- **G07 Keyframes em texto** `G · A · F2` — Plano: Animar posição, escala, rotação, opacidade e cor. Regra: Posição, escala, rotação, opacidade e cor.
- **G08 Texto curvado e em caminho** `P · A · F2` — Plano: Escrita em arco ou acompanhando um traçado. Regra: Arco ou traçado livre.
- **G09 Texto 3D com extrusão** `P · A · F5` — Plano: Profundidade, chanfro e materiais no texto. Regra: Extrusão, chanfro e material.
- **G10 Texto atrás do assunto · IA** `C · AN · F3` — Plano: O sujeito passa por cima das letras usando recorte por IA. Regra: Usa o recorte; o texto continua editável.
- **G11 Texto que segue objeto** `P · A · F3` — Plano: Rastreio para fixar o texto a uma pessoa ou coisa em movimento. Regra: Usa o rastreio 2D.
- **G12 Texto com vídeo dentro** `P · A · F2` — Plano: Usa o texto como máscara de um vídeo ou imagem. Regra: Letras preenchidas por imagem ou vídeo.
- **G13 Legendas automáticas (auto captions) · IA** `L + P · AN · F3` — Plano: Transcrição em um toque, detecção de idioma, edição palavra a palavra, timestamps ajustáveis; cota grátis e ilimitado no Premium. Regra: pt-BR por padrão, detecção de idioma, edição por palavra e tempos ajustáveis; saldo da cota visível.
- **G14 Estilos de legenda prontos** `G + P · A · F3` — Plano: Combinações de fonte, contorno, animação e destaque prontas para redes. Regra: Aplicar a todas ou a uma; respeitar zona segura.
- **G15 Destaque palavra por palavra (karaokê)** `G · A · F3` — Plano: A palavra falada acende junto com o áudio. Regra: Palavra falada destacada em sincronia; editar texto mantém o tempo.
- **G16 Legendas bilíngues** `P · A · F3` — Plano: Dois idiomas na tela ao mesmo tempo, formatados como tradução simultânea. Regra: Duas linhas de idiomas com estilos independentes.
- **G17 Tradução automática de legendas · IA** `L + C · N · F3` — Plano: Traduz o texto para dezenas de idiomas mantendo o tempo. Regra: Dezenas de idiomas mantendo tempos; o original não se perde.
- **G18 Edição por transcrição (text-based editing) · IA** `P · AN · F3` — Plano: Apaga ou reordena palavras no texto e o vídeo acompanha. Regra: Apagar ou reordenar palavras altera o vídeo, com desfazer.
- **G19 Remover palavras de preenchimento · IA** `P · AN · F3` — Plano: Limpa “né”, “tipo” e “éé” com revisão antes de aplicar. Regra: Lista os vícios detectados; o usuário aprova cada um ou todos.
- **G20 Importar e exportar legendas** `G · A · F1` — Plano: SRT, VTT e TXT de ida e volta, com estilos preservados. Regra: SRT, VTT e TXT nos dois sentidos; preservar estilos quando o formato permitir.
- **G21 Quebra de linha automática** `G · A · F1` — Plano: Ajusta linhas e caixas ao tamanho da tela e à área segura. Regra: Recalcular ao mudar proporção, fonte ou tamanho.
- **G22 Transcrição de arquivo externo · IA** `L + P · AN · F3` — Plano: Gera legendas até para vídeos que não estão no projeto (cota grátis). Regra: Sem criar projeto; mesma capacidade do transcritor (área O).
- **G23 Ditado por fala · IA** `L · AN · F3` — Plano: Fala e o texto entra na timeline com tempo aproximado. Regra: Fala vira camada de texto no ponto atual.
- **G24 Marcações e formas** `G · A · F2` — Plano: Setas, círculos, sublinhados, números e carimbos de data sobre o vídeo. Regra: Setas, círculos, sublinhados, números e carimbo de data.
- **G25 Créditos e rolamento final** `G · A · F2` — Plano: Texto de créditos rolando com velocidade ajustável. Regra: Velocidade ajustável e duração calculada.
- **G26 Título de capa** `G · A · F2` — Plano: Texto grande com estilos prontos para capa/thumbnail. Regra: Estilos prontos aplicados à capa sem alterar o vídeo.
- **G27 Idiomas com escrita da direita para a esquerda** `G · A · F2` — Plano: Suporte a árabe, hebraico e outros alfabetos. Regra: Árabe, hebraico e mistura com latino, com ordem correta.
- **G28 Emojis e adesivos em texto** `G · A · F2` — Plano: Inserção e animação de emojis e adesivos junto ao texto. Regra: Inserir no meio da frase e animar junto.
- **G29 Copiar estilo de texto** `G · A · F2` — Plano: Pega a formatação de um texto e aplica em outro. Regra: Copia formatação sem o conteúdo.
- **G30 Estilos salvos pelo usuário** `G · A · F2` — Plano: Salva combinações de estilo e animação para reutilizar. Regra: Salvar, renomear e excluir estilos próprios.
- **G31 Sugestão de título e legenda do post · IA** `C · N · F3` — Plano: Propõe título, descrição e hashtags a partir do vídeo. Regra: Título, descrição e hashtags editáveis antes de publicar.
- **G32 Audiodescrição automática · IA** `C · N · F5` — Plano: Gera faixa de descrição em voz para acessibilidade. Regra: Faixa separada, com roteiro revisável.

### H. Áudio, voz e música (26)
- **H01 Mixer por clipe, trilha e master** `G · A · F1` — Plano: Volume independente em cada nível, com medidor visual. Regra: Volume por clipe, trilha e master com medidor.
- **H02 Fade in/out e curvas de volume** `G · A · F1` — Plano: Fades por clipe e keyframes de volume com curvas. Regra: Fade sonoro por clipe e keyframes de volume com curvas, além do fade de imagem.
- **H03 Ducking automático** `P · A · F2` — Plano: Baixa a música quando a voz fala e sobe quando ela para. Regra: Música baixa quando há voz; intensidade e tempos ajustáveis.
- **H04 Normalização, compressor e limitador** `P · A · F2` — Plano: Nivela a faixa (LUFS), controla picos e evita distorção. Regra: Alvo em LUFS por plataforma, controle de picos.
- **H05 Equalizador com presets** `P · A · F2` — Plano: 5 a 10 bandas; presets para voz, música, graves e agudos. Regra: 5 a 10 bandas e presets de voz, música, graves e agudos.
- **H06 Redução de ruído (denoise)** `G + P · A · F3` — Plano: Remove ar-condicionado, vento e chiado da gravação. Regra: Básica grátis e avançada Premium, com comparação.
- **H07 Isolamento de voz · IA** `C · N · F3` — Plano: Separa a fala do fundo, salvando áudio gravado em ambiente com barulho. Regra: Separa fala do fundo gerando faixa nova.
- **H08 Melhorar voz · IA** `C · N · F3` — Plano: Clareza, remoção de eco e som de estúdio por IA. Regra: Clareza e redução de eco com original preservado.
- **H09 Voice changer e efeitos de voz** `G · A · F2` — Plano: Robô, grave, agudo, eco, coro, desenho, monstro e presets por categoria. Regra: Robô, grave, agudo, eco, coro, desenho e monstro.
- **H10 Gravador de voz-over** `G · A · F1` — Plano: Grava narração dentro do app com contagem regressiva, monitor e pausa. Regra: Contagem, monitor, pausa e inserção no ponto escolhido.
- **H11 Extrair áudio do vídeo** `G · A · F1` — Plano: Converte para MP3, M4A ou WAV e usa como trilha. Regra: MP3, M4A ou WAV, como arquivo ou trilha.
- **H12 Biblioteca de músicas** `G + P · A · F4` — Plano: Por gênero, humor, duração e popularidade, com filtro grátis/premium e licença indicada. Regra: Gênero, humor, duração, popularidade, plano e licença por faixa.
- **H13 Biblioteca de efeitos sonoros** `G + P · A · F4` — Plano: Milhares de SFX para transições, memes e ambientação. Regra: Milhares de sons buscáveis para transição, meme e ambiente.
- **H14 Sons em alta** `G + P · A · F4` — Plano: Trilhas virais com botão “usar este som”. Regra: "Usar este som" abre o projeto com a faixa; mesma fonte do feed (área J).
- **H15 Detecção de batida** `G · A · F3` — Plano: Marca as batidas da música na timeline automaticamente. Regra: Marcadores editáveis na timeline.
- **H16 Beat sync de cortes** `P · A · F3` — Plano: Corta e encaixa os clipes nos tempos da música. Regra: Propõe cortes nas batidas, com prévia antes de aplicar.
- **H17 Separar voz e música (stems) · IA** `C · N · F3` — Plano: Separa voz, bateria, baixo e outros instrumentos. Regra: Stems de voz, bateria, baixo e outros em trilhas próprias.
- **H18 Pitch e velocidade independentes** `G · A · F2` — Plano: Muda o tom sem mudar a duração, e vice-versa. Regra: Controles independentes.
- **H19 Áudio reverso e loop** `G · A · F2` — Plano: Inverte a faixa ou repete um trecho. Regra: Inverter faixa e repetir trecho.
- **H20 Efeito 8D e espacial** `P · A · F2` — Plano: Move o som ao redor da cabeça (fone de ouvido). Regra: Aviso de que o efeito é percebido com fones.
- **H21 Corte automático por silêncio no áudio · IA** `G · A · F3` — Plano: Remove trechos vazios da faixa. Regra: Atua só na faixa de áudio, grátis; o corte de vídeo com cota é o da área A.
- **H22 Importar música do dispositivo** `G · A · F1` — Plano: Arquivos locais e busca em pastas; aceita links de fontes permitidas. Regra: Arquivos, pastas e links permitidos; avisar sobre direitos.
- **H23 Mixagem com medidor de loudness** `P · A · F2` — Plano: PEAK/LUFS em tempo real para exportar no padrão das plataformas. Regra: PEAK e LUFS em tempo real.
- **H24 Loop automático de trilha** `G · A · F2` — Plano: Repete ou remixa a música para preencher a duração do vídeo. Regra: Preencher a duração sem emenda audível.
- **H25 Ajustar trilha ao vídeo** `G · A · F2` — Plano: Corta ou estica a música para o tamanho exato do projeto. Regra: Terminar junto com o vídeo, com fade.
- **H26 Narração automática do roteiro · IA** `C · N · F3` — Plano: Gera a locução a partir do texto e distribui na timeline. Regra: Roteiro vira locução dividida nos trechos, com voz escolhida.

### I. Inteligência artificial: estúdio de criação (33)
- **I01 Copiloto de edição (chat) · IA** `L + C · AN · F5` — Plano: Pede em texto “corte os silêncios, legende e coloque uma trilha animada” e ele executa com prévia. Regra: Entende o pedido, mostra o plano e a prévia, só aplica com aceite; desfazível.
- **I02 Edição por prompt · IA** `C · AN · F5` — Plano: Seleciona um trecho e descreve a mudança desejada (“deixe noturno”, “tire o fundo”). Regra: Trecho selecionado e descrição; resultado como versão alternativa.
- **I03 Texto para vídeo · IA** `C · N · F5` — Plano: Gera clipes a partir de descrição, com estilo, câmera, duração e áudio opcional. Regra: Estilo, câmera, duração e áudio opcional.
- **I04 Imagem para vídeo · IA** `C · N · F5` — Plano: Anima uma foto com movimento de câmera e duração definidos. Regra: Movimento de câmera e duração definidos.
- **I05 Texto para imagem · IA** `C · N · F5` — Plano: Gera imagens, fundos e capas a partir de descrição. Regra: Imagens, fundos e capas que entram na biblioteca do projeto.
- **I06 Roteiro para vídeo (story maker) · IA** `C · N · F5` — Plano: Tema → roteiro → cenas → narração → legendas → trilha em um fluxo guiado. Regra: Tema, roteiro, cenas, narração, legendas e trilha com revisão em cada etapa.
- **I07 Avatares de IA · IA** `C · N · F5` — Plano: Apresentador virtual que fala o roteiro; biblioteca realista, 3D e cartoon. Regra: Biblioteca realista, 3D e cartoon falando o roteiro; marcado como gerado por IA.
- **I08 Avatar personalizado · IA** `C · N · F5` — Plano: Cria um avatar a partir de foto ou vídeo próprio, com consentimento. Regra: Só com consentimento verificável do dono do rosto; excluível.
- **I09 Foto que fala (talking photo) · IA** `C · N · F5` — Plano: Anima uma foto com a sua voz ou um áudio, com sincronia labial. Regra: Voz ou áudio com sincronia labial; consentimento quando houver pessoa real.
- **I10 Dublagem e tradução com a mesma voz · IA** `C · N · F5` — Plano: Traduz a fala para outro idioma mantendo o timbre e ajustando os lábios. Regra: Traduz mantendo timbre e lábios; roteiro traduzido revisável.
- **I11 Clonagem de voz · IA** `C · N · F5` — Plano: Clona a própria voz a partir de 15–30 s de amostra, com consentimento explícito. Regra: Amostra de 15 a 30 s, apenas da própria voz, com consentimento explícito e exclusão.
- **I12 Texto para fala (TTS) · IA** `G + C · AN · F3` — Plano: Centenas de vozes em 40+ idiomas; estilos, emoção e velocidade ajustáveis; vozes básicas grátis. Regra: 40+ idiomas, estilo, emoção e velocidade; vozes básicas grátis.
- **I13 Sincronia labial (lip sync) · IA** `C · N · F5` — Plano: Faz os lábios acompanharem um áudio novo, inclusive música. Regra: Lábios acompanham novo áudio, inclusive música.
- **I14 Gerar trilha sonora · IA** `C · N · F5` — Plano: Música original a partir de descrição, estilo, humor e duração. Regra: Descrição, estilo, humor e duração, com licença informada.
- **I15 Gerar efeitos sonoros por descrição · IA** `C · N · F5` — Plano: Cria SFX sob medida (ex.: “porta rangendo ao longe”). Regra: SFX por descrição, com variações para escolher.
- **I16 Resumir vídeo longo em cortes · IA** `C · N · F5` — Plano: Encontra os melhores trechos e monta Shorts/Reels prontos. Regra: Cortes curtos como projetos editáveis.
- **I17 Auto highlights · IA** `C · N · F5` — Plano: Escolhe sozinho os melhores momentos de um vídeo longo. Regra: Momentos sugeridos com justificativa curta; o usuário escolhe.
- **I18 Clonar movimento · IA** `C · N · F5` — Plano: Transfere o movimento de um vídeo de referência para uma foto ou personagem. Regra: Vídeo de referência anima foto ou personagem, com consentimento.
- **I19 Rotoscopia e segmentação · IA** `C · AN · F3` — Plano: Acompanha pessoa ou objeto quadro a quadro sem tela verde. Regra: Segmentação quadro a quadro com correção manual.
- **I20 Aumento de resolução e melhoria · IA** `C · N · F3` — Plano: Upscale de vídeo, nitidez e recuperação de detalhes. Regra: Mesma capacidade do upscale (área D), pelo estúdio.
- **I21 Interpolação de quadros · IA** `P + C · AN · F3` — Plano: Slow motion suave por IA em qualquer taxa de quadros. Regra: Mesma capacidade da área C, pelo estúdio.
- **I22 Reiluminar (relight) · IA** `C · N · F5` — Plano: Recoloca a luz da cena digitalmente. Regra: Mesma capacidade da área D, pelo estúdio.
- **I23 Remoção de objeto · IA** `C · N · F5` — Plano: Apaga elementos indesejados e reconstrói o fundo. Regra: Mesma capacidade da borracha (área B), pelo estúdio.
- **I24 Remover fundo · IA** `C · N · F3` — Plano: Recorte de alta precisão em cabelo e objetos complexos. Regra: Alta precisão em cabelo e objetos; complementa o recorte da área B.
- **I25 Estender vídeo e preencher bordas · IA** `C · N · F5` — Plano: Prolonga a cena e preenche o que falta ao mudar a proporção. Regra: Prolonga a cena ou completa bordas, identificando o trecho gerado.
- **I26 Expandir imagem (outpainting) · IA** `C · N · F5` — Plano: Amplia o enquadramento de uma foto ou clipe gerando o entorno. Regra: Outpainting de foto ou clipe com prévia.
- **I27 Transferência de estilo · IA** `C · N · F5` — Plano: Transforma o vídeo em anime, cartoon, pintura ou outro visual. Regra: Visual aplicado ao vídeo inteiro ou trecho.
- **I28 Sugestão de trilha e corte por cena · IA** `C · N · F3` — Plano: Combina música com o ritmo das cenas automaticamente. Regra: Sugere música e cortes pelo ritmo das cenas.
- **I29 Gerar capa/thumbnail · IA** `C · N · F3` — Plano: Propõe capas com o rosto, texto e composição ideais. Regra: Várias opções com rosto, texto e composição editáveis.
- **I30 Texto do post e hashtags · IA** `C · N · F3` — Plano: Título, descrição e hashtags sugeridos para cada rede. Regra: Variações por rede; mesma capacidade da sugestão de título (área G).
- **I31 Banco de ideias e roteiro · IA** `C · N · F5` — Plano: Brainstorm de temas, ganchos e storyboard a partir de um assunto. Regra: Temas, ganchos e storyboard salvos como anotações.
- **I32 Vídeo a partir de link · IA** `C · N · F5` — Plano: Resume um artigo ou página e monta um vídeo com narração. Regra: Resume a página, mostra o roteiro e a fonte antes de montar.
- **I33 Moderação, consentimento e avisos · IA** `G · AN · F3` — Plano: Checagem de conteúdo, consentimento para rosto/voz e marcação de mídia gerada por IA. Regra: Obrigatória antes de qualquer geração com rosto ou voz; marcar mídia gerada; canal de contestação.

### J. Modelos, comunidade e descoberta (18)
- **J01 Feed inicial personalizado** `G · A · F4` — Plano: Para você, em alta, novidades, sons em alta, desafios e tutoriais. Regra: Para você, em alta, novidades, sons, desafios e tutoriais, guiado pelos interesses do onboarding.
- **J02 Modelos prontos (templates)** `G + P · A · F4` — Plano: Centenas de estilos: reels, aniversário, casamento, viagem, negócios, promoção, meme, infantil, motivacional. Regra: Centenas, cobrindo reels, aniversário, casamento, viagem, negócios, promoção, meme, infantil e motivacional.
- **J03 Usar modelo com troca de mídia** `G · A · F4` — Plano: Espaços reservados para fotos/vídeos, texto e música editáveis, com prévia animada. Regra: Espaços reservados, texto e música editáveis; abre na timeline normal.
- **J04 Modelo em um toque** `G · A · F4` — Plano: Escolhe clipes/fotos e o app monta tudo com música e transições. Regra: Seleciona mídias e recebe vídeo montado e editável.
- **J05 Selo claro de modelo premium** `G · A · F4` — Plano: Selo visível antes de usar e antes de exportar; nunca trava surpresa. Regra: Selo no card, na prévia e antes de exportar.
- **J06 Busca e filtros de modelos** `G · A · F4` — Plano: Por categoria, formato, duração e popularidade. Regra: Categoria, formato, duração e popularidade combináveis.
- **J07 Busca por descrição (IA) · IA** `L · AN · F4` — Plano: Descreve o vídeo desejado (“viagem com música calma e tom dourado”). Regra: Frase livre retorna modelos; cota visível.
- **J08 Sons em alta** `G · A · F4` — Plano: Lista de músicas virais com botão de usar e duração do corte sugerida. Regra: Lista viral com duração de corte sugerida.
- **J09 Publicar modelo próprio** `G · N · F4` — Plano: Cria e compartilha modelo como link público, com crédito ao autor. Regra: Link público com crédito; passa por moderação e checagem de direitos.
- **J10 Remixar modelo de outro criador** `G · N · F4` — Plano: Usar como base mantendo crédito e vendo quantas vezes foi usado. Regra: Mantém crédito ao autor e conta usos.
- **J11 Tutoriais e tarefas guiadas** `G · A · F4` — Plano: Passo a passo na tela, dicas do dia e mini-tarefas com recompensa. Regra: Passo a passo sobre o editor real, puláveis.
- **J12 Perfil do criador** `G · N · F4` — Plano: Seguidores, curtidas, salvos e seus modelos. Regra: Seguidores, curtidas, salvos e modelos, com controle de privacidade.
- **J13 Gamificação** `G · N · F4` — Plano: Conquistas, sequência de uso, moedas e recompensas em créditos por convidar amigos. Regra: Conquistas, sequência, moedas e créditos por convite, com proteção contra fraude.
- **J14 Desafios e concursos** `G · N · F4` — Plano: Campanhas com modelos e sons próprios. Regra: Campanha com prazo, modelos, sons e regras.
- **J15 Feed de inspiração** `G · N · F4` — Plano: “Fazer meu vídeo neste estilo” a partir de vídeos populares. Regra: "Fazer neste estilo" abre modelo equivalente.
- **J16 Modelos da marca e Brand kit** `P · N · F5` — Plano: Modelos bloqueados com campos editáveis e identidade da marca. Regra: Campos editáveis e identidade travada.
- **J17 Central de novidades** `G · A · F4` — Plano: Changelog do app e estreia de efeitos/modelos. Regra: Novidades do app, efeitos e modelos.
- **J18 Notificações de tendências** `G · N · F4` — Plano: Avisa quando um som ou modelo começa a viralizar. Regra: Opt-in, frequência controlável.

### K. Biblioteca de ativos (12)
- **K01 Vídeos e fotos stock** `G + P · A · F4` — Plano: Biblioteca em 4K com filtro grátis/premium e indicação de licença comercial. Regra: 4K com filtro de plano e licença comercial indicada.
- **K02 Sobreposições (overlays)** `G + P · A · F4` — Plano: Luz, fumaça, partículas, película e formas em movimento. Regra: Luz, fumaça, partículas, película e formas animadas.
- **K03 Fundos e telas verdes** `G + P · A · F4` — Plano: Fundos animados e materiais para chroma key. Regra: Animados e materiais para chroma.
- **K04 Adesivos, emojis e GIFs** `G + P · A · F4` — Plano: Estáticos e animados, com busca e favoritos. Regra: Busca e favoritos; estáticos e animados.
- **K05 Molduras e bordas** `G + P · A · F4` — Plano: Coleções temáticas e sazonais. Regra: Coleções temáticas e sazonais; fonte das molduras da área F.
- **K06 Fontes, LUTs, filtros, transições e presets** `G + P · A · F4` — Plano: Tudo no mesmo catálogo com selo grátis/premium e prévia. Regra: Catálogo único com selo e prévia.
- **K07 Músicas e efeitos sonoros** `G + P · A · F4` — Plano: Ver seção de áudio; mesmo catálogo com licença por item. Regra: Mesmo catálogo da área H, licença por item.
- **K08 Licença de uso comercial** `G · A · F4` — Plano: Selo de direitos: o que pode ser usado com segurança em cada plataforma e o que exige atribuição. Regra: Direitos por plataforma e exigência de atribuição visíveis antes do uso.
- **K09 Downloads offline e histórico** `G · A · F4` — Plano: Baixa ativos para usar sem internet e reencontra o que já usou. Regra: Ativos baixados funcionam sem internet; histórico de uso.
- **K10 Busca com IA e filtros · IA** `G · A · F4` — Plano: Filtros por tipo, cor, orientação, duração e grátis/premium. Regra: Tipo, cor, orientação, duração e plano.
- **K11 Coleções sazonais** `G + P · A · F4` — Plano: Natal, Halloween, Carnaval, festa junina e outras datas. Regra: Natal, Halloween, Carnaval, festa junina e outras.
- **K12 Licença comercial ampliada** `P · A · F4` — Plano: Uso comercial garantido nos ativos premium e crédito de autor quando necessário. Regra: Comprovante de licença consultável pelo usuário Premium.

### L. Exportação, publicação e compartilhamento (30)
- **L01 Resolução** `G + P · A · F1` — Plano: 480p, 720p, 1080p, 2K, 4K e 8K conforme aparelho e plano; grátis até 1080p. Regra: 480p a 8K; grátis até 1080p; MVP entrega 1080p.
- **L02 Taxa de quadros** `G + P · A · F1` — Plano: 24 a 120 fps; 30 fps no grátis, 60/120 no Premium. Regra: 24 a 120 fps; 1080p60 grátis onde suportado (ver conflito C1).
- **L03 Bitrate automático ou manual** `G + P · A · F2` — Plano: Perfis que mostram o tamanho estimado; manual em Mbps no modo avançado. Regra: Automático com tamanho estimado; manual em Mbps no avançado.
- **L04 Codec** `G · A · F2` — Plano: H.264, H.265/HEVC e AV1 quando disponíveis, com aceleração por hardware. Regra: H.264, H.265 e AV1 quando disponíveis; padrão compatível.
- **L05 Formato e transparência** `G + P · A · F2` — Plano: MP4, MOV, WebM e exportação com canal alfa (WebM) para composições. Regra: MP4, MOV, WebM e canal alfa.
- **L06 Áudio da exportação** `G + P · A · F1` — Plano: AAC 48 kHz, estéreo, 128–320 kbps; exportar só áudio em MP3, WAV ou M4A. Regra: AAC 48 kHz estéreo 128 a 320 kbps; só áudio em MP3, WAV ou M4A.
- **L07 Exportar quadro ou capa** `G · A · F1` — Plano: Salva um quadro em PNG/JPG e exporta a capa do projeto. Regra: PNG ou JPG do quadro atual e da capa.
- **L08 Legenda embutida ou arquivo** `G · A · F3` — Plano: Legendas queimadas ou exportadas em SRT/VTT. Regra: Escolher queimar, arquivo SRT ou VTT, ou ambos.
- **L09 Exportar transcrição** `G · A · F3` — Plano: Texto da transcrição em TXT, DOC ou PDF. Regra: TXT, DOC e PDF.
- **L10 Exportar projeto e backup** `G · A · F2` — Plano: Pacote .zip com mídia e projeto para abrir em outro aparelho. Regra: Pacote com mídia e projeto que reabre em outro aparelho.
- **L11 Exportar como modelo** `P · N · F4` — Plano: Transforma o projeto em modelo com espaços substituíveis. Regra: Marcar espaços substituíveis e conferir direitos.
- **L12 Exportação rápida e em lote** `P · A · F2` — Plano: Reexportar com a última configuração; gerar várias versões de uma vez. Regra: Repetir última configuração e gerar várias versões na fila.
- **L13 Exportação em segundo plano** `G · A · F1` — Plano: Continua com o app fechado, com notificação, fila e cancelamento. Regra: Continua com o app fechado; notificação, fila e cancelamento.
- **L14 Exportar só a seleção** `G · A · F2` — Plano: Define o trecho de início e fim e exporta apenas ele. Regra: Exporta exatamente o intervalo marcado.
- **L15 Presets de plataforma** `G · A · F1` — Plano: TikTok, Reels, Shorts, YouTube, WhatsApp/Status, X, LinkedIn, com ajustes prontos. Regra: TikTok, Reels, Shorts, YouTube, WhatsApp, X e LinkedIn.
- **L16 Prévia de zona segura** `G · A · F1` — Plano: Mostra como o vídeo aparece com botões e legendas das redes. Regra: Na tela de exportação, com a interface de cada rede simulada como guia.
- **L17 Tamanho e tempo estimados** `G · A · F1` — Plano: Mostra tamanho do arquivo e tempo restante antes de começar. Regra: Estimativa antes de começar e tempo restante durante.
- **L18 Checagem de espaço e retomada** `G · A · F1` — Plano: Avisa antes de faltar espaço, libera e retoma a exportação sem refazer. Regra: Avisar antes, liberar cache e retomar do ponto parado.
- **L19 Aviso de itens pagos na timeline** `G · A · F2` — Plano: Antes de exportar, lista o que é premium e permite trocar, remover ou localizar. Regra: Lista com trocar, remover, localizar ou assinar.
- **L20 Marca d’água** `G + P · A · F2` — Plano: Saída grátis com marca discreta; remoção total no Premium (projeto manual sem itens pagos sai limpo). Regra: Projeto manual sem item pago sai limpo; com item pago, mostrar a marca na prévia antes.
- **L21 Validação de direitos** `G · A · F4` — Plano: Alerta sobre música ou ativo protegido antes de publicar. Regra: Alertar música ou ativo protegido antes de publicar.
- **L22 HDR, 10 bits e 4K 60** `P · A · F5` — Plano: Exportação avançada em aparelhos compatíveis. Regra: Só em aparelhos compatíveis.
- **L23 Publicar direto nas redes** `G · N · F4` — Plano: Conecta contas, escolhe legenda e hashtags e publica sem sair do app. Regra: Conectar contas, revisar legenda e confirmar antes de publicar.
- **L24 Agendar publicação** `P · N · F4` — Plano: Programa o post para o melhor horário. Regra: Data, hora, fuso, edição e cancelamento; avisar falha.
- **L25 Salvar na galeria ou álbum** `G · A · F1` — Plano: Salva em álbum próprio e também compartilha pelo menu do Android. Regra: Álbum próprio e menu de compartilhar.
- **L26 Salvar na nuvem** `G · N · F4` — Plano: Google Drive, OneDrive ou nuvem do app. Regra: Destino escolhido pelo usuário, com progresso e retomada.
- **L27 Link de visualização ou projeto** `P · N · F5` — Plano: Compartilha por link, com permissão de ver ou editar. Regra: Permissão de ver ou editar, revogável.
- **L28 Transferir projeto por QR code** `G · A · F4` — Plano: Leva o projeto para outro aparelho sem cabo. Regra: Leva projeto a outro aparelho, com aviso de mídia pendente.
- **L29 Exportar GIF e live photo** `G · A · F2` — Plano: GIF curto e imagem em movimento a partir do trecho. Regra: GIF curto e imagem em movimento do trecho.
- **L30 Resumo de exportação** `G · A · F1` — Plano: Duração, resolução, tamanho e formato antes de confirmar. Regra: Duração, resolução, tamanho e formato antes de confirmar.

### M. Projeto, armazenamento, conta e nuvem (23)
- **M01 Salvamento automático contínuo** `G · A · F1` — Plano: Salva a cada comando concluído; recupera após crash, fechamento em segundo plano ou bateria. Regra: Salva a cada comando e recupera após crash, fechamento ou bateria.
- **M02 Histórico de versões e snapshots** `L + P · N · F4` — Plano: Volta a uma versão anterior; 7 dias no grátis e 30 dias no Premium. Regra: 7 dias no grátis, 30 no Premium; restaurar cria nova versão.
- **M03 Rascunhos na tela inicial** `G · A · F1` — Plano: Continua de onde parou, renomeia, duplica e organiza em pastas. Regra: Lista com continuar, renomear, duplicar, excluir e pastas.
- **M04 Proteção do projeto** `G · A · F2` — Plano: PIN ou biometria para esconder projetos. Regra: PIN ou biometria; recuperação sem expor o conteúdo.
- **M05 Gestão de armazenamento** `G · A · F1` — Plano: Mostra tamanho do projeto, cache e proxies e libera espaço em um toque sem apagar projetos. Regra: Tamanho de projetos, cache e proxies; limpar nunca apaga projeto.
- **M06 Religar mídia ausente** `G · A · F2` — Plano: Localiza o arquivo movido pela impressão digital e religa sem perder cortes. Regra: Encontrar por impressão digital mantendo cortes; permitir escolha manual.
- **M07 Importar de várias fontes** `G · A · F1` — Plano: Galeria, câmera, Google Drive/OneDrive/Fotos, link e menu Compartilhar do Android. Regra: Galeria e câmera no MVP; Drive, OneDrive, Fotos, link e compartilhar depois.
- **M08 Coleções e pastas de mídia** `G · A · F2` — Plano: Agrupa cenas por projeto ou evento. Regra: Organizar mídia por projeto ou evento.
- **M09 Nuvem e sincronização** `L + P · N · F4` — Plano: Projetos entre Android, web e desktop; espaço grátis pequeno e 100 GB–1 TB nos planos. Regra: Android, web e desktop; conflito preserva as duas versões; cota visível.
- **M10 Backup automático** `P · N · F4` — Plano: Envia projetos e mídias para a nuvem com criptografia. Regra: Opt-in, criptografado, com estado do último backup.
- **M11 Abrir no navegador** `P · N · F4` — Plano: Edita o mesmo projeto no computador pelo navegador. Regra: Mesmo projeto no computador, com o que não for suportado sinalizado.
- **M12 Compartilhar projeto na nuvem** `P · N · F5` — Plano: Link com permissão de ver, comentar ou editar. Regra: Ver, comentar ou editar, com revogação.
- **M13 Conta e login** `G · N · F2` — Plano: Google, e-mail ou telefone; recupera senha e migra de aparelho. Regra: Opcional para editar; Google, e-mail ou telefone; recuperação e migração.
- **M14 Assinatura e compras** `G · N · F2` — Plano: Planos, restauração de compras, código promocional e histórico de pagamento. Regra: Planos, restauração, código promocional, histórico e cancelamento em dois toques.
- **M15 Configurações do app** `G · A · F1` — Plano: Idioma, tema claro/escuro, tamanho do texto, qualidade de prévia e uso de dados. Regra: Idioma, tema, tamanho do texto, qualidade de prévia e uso de dados.
- **M16 Modo offline** `G · A · F1` — Plano: Edita sem internet; biblioteca baixada continua disponível. Regra: Toda edição local funciona; itens de nuvem dizem que exigem internet.
- **M17 Modo leve** `G · A · F2` — Plano: Desliga efeitos pesados e reduz animações para aparelhos simples. Regra: Manual; reduz animações e efeitos pesados na prévia.
- **M18 Acessibilidade** `G · A · F1` — Plano: TalkBack, alto contraste, fonte maior, legendas e redução de movimento. Regra: TalkBack, contraste, fonte maior, legendas e menos movimento desde o MVP.
- **M19 Atendimento e ajuda** `G · N · F2` — Plano: Central de ajuda, chat de suporte, feedback e denúncia de abuso. Regra: Ajuda, chat, feedback e denúncia.
- **M20 Privacidade e consentimento** `G · N · F2` — Plano: Exclui conta e dados; consentimento para IA de rosto e voz; aviso do que vai à nuvem. Regra: Excluir conta e dados; consentimento por finalidade e revogável.
- **M21 Controle de dados móveis** `G · A · F2` — Plano: Baixar biblioteca e sincronizar só no Wi-Fi. Regra: Baixar e sincronizar só no Wi-Fi.
- **M22 Perfil e créditos** `G · N · F3` — Plano: Conquistas, projetos, modelos salvos e saldo de créditos. Regra: Saldo, extrato, validade, conquistas, projetos e modelos salvos.
- **M23 Central de direitos autorais** `G · N · F4` — Plano: Política, contestação e remoção de conteúdo. Regra: Política, contestação e remoção.

### N. Colaboração e equipe (12)
- **N01 Compartilhar projeto com permissões** `P · N · F5` — Plano: Link com papel de visualizador, revisor ou editor. Regra: Visualizador, revisor e editor, verificados no servidor.
- **N02 Convidar por e-mail ou contato** `P · N · F5` — Plano: Convite direto com explicação de acesso. Regra: E-mail ou contato, mostrando o acesso concedido.
- **N03 Edição em tempo real** `P · N · F5` — Plano: Presença de quem está editando, cursor e alterações ao vivo. Regra: Presença, cursor e mudanças ao vivo sem sobrescrever trabalho alheio.
- **N04 Comentários com tempo e @menções** `P · N · F5` — Plano: Comentários presos a um instante do vídeo, com respostas. Regra: Presos ao instante, com respostas, menções e resolvido.
- **N05 Revisão e aprovação** `P · N · F5` — Plano: Pedir alterações, marcar aprovado e checklist de correções. Regra: Pedir alteração, aprovar e checklist; aprovação fica ligada à versão.
- **N06 Histórico de versões da equipe** `P · N · F5` — Plano: Quem mudou o quê e quando; restaurar versões. Regra: Autor, data, mudança e restauração.
- **N07 Brand kit** `P · N · F5` — Plano: Logo, cores, fontes, assinatura e templates da marca. Regra: Logo, cores, fontes, assinatura e templates.
- **N08 Biblioteca da equipe** `P · N · F5` — Plano: Assets compartilhados e permissões por pasta. Regra: Permissão por pasta.
- **N09 Templates bloqueados** `P · N · F5` — Plano: Campos editáveis fixos para manter o padrão visual. Regra: Só os campos liberados são editáveis.
- **N10 Notificações da equipe** `P · N · F5` — Plano: Avisa sobre comentários, entregas e aprovações. Regra: Comentários, entregas e aprovações, configuráveis.
- **N11 Transferir propriedade do projeto** `G · N · F5` — Plano: Muda o dono mantendo o histórico. Regra: Aceite do novo dono e histórico mantido; disponível no grátis.
- **N12 Espaço de equipe em nuvem** `P · N · F5` — Plano: Pastas compartilhadas, cota única e faturamento por assento. Regra: Cota única, pastas e faturamento por assento.

### O. Câmera, gravação e utilitários criativos (25)
- **O01 Câmera integrada com filtros ao vivo** `G · A · F2` — Plano: Grava já com cor, beleza, efeitos, modos lento e time-lapse. Regra: Cor, beleza, efeitos, câmera lenta e time-lapse; gravação vai ao projeto.
- **O02 Auxílios de gravação** `G · A · F2` — Plano: Grade de composição, nível de horizonte, contagem regressiva e modo espelho. Regra: Grade, nível, contagem e espelho; fora do arquivo gravado.
- **O03 Gravador de tela** `G · A · F4` — Plano: Grava a tela com áudio interno e câmera frontal (gameplay/reaction). Regra: Áudio interno e câmera frontal quando o sistema permitir, com indicador visível.
- **O04 Teleprompter** `G · A · F4` — Plano: Roteiro rolando na tela, com velocidade, tamanho e modo espelhado, dentro do app. Regra: Velocidade, tamanho e espelhamento, sobre a câmera.
- **O05 Roteiro e storyboard com IA · IA** `C · N · F5` — Plano: Gera script, cenas e plano de gravação. Regra: Script, cenas e plano editáveis que alimentam o teleprompter.
- **O06 Colagem de fotos e vídeos** `G · A · F4` — Plano: Grade ou layout livre com margens, bordas e animação. Regra: Grade ou livre com margens, bordas e animação.
- **O07 Foto para vídeo** `G · A · F4` — Plano: Slideshow com duração por foto, zoom/pan, transições, texto e trilha. Regra: Duração por foto, zoom e pan, transições, texto e trilha.
- **O08 Conversor de formatos** `G · A · F4` — Plano: Vídeo↔áudio, MP4/MOV/WebM, MP3/WAV e GIF. Regra: Vídeo e áudio, MP4, MOV, WebM, MP3, WAV e GIF.
- **O09 Compressor de vídeo** `G · A · F4` — Plano: Reduz o tamanho com prévia, qualidade escolhida e tamanho-alvo em MB. Regra: Qualidade ou tamanho alvo em MB, com prévia.
- **O10 Cortador rápido** `G · A · F4` — Plano: Apara um vídeo sem abrir projeto. Regra: Aparar e salvar sem projeto.
- **O11 Remover áudio de vídeo** `G · A · F4` — Plano: Deixa mudo em um toque. Regra: Um toque, sem alterar o original.
- **O12 Redimensionar para redes** `G · A · F4` — Plano: Corta e ajusta a proporção com enquadramento manual. Regra: Proporção por rede com enquadramento manual.
- **O13 Velocidade rápida de arquivo** `G · A · F4` — Plano: Acelera ou desacelera o vídeo inteiro. Regra: Arquivo inteiro, com o áudio ajustado.
- **O14 Transcritor de arquivo externo · IA** `L + P · AN · F4` — Plano: Gera legenda para vídeo que não está no editor. Regra: Legenda de vídeo fora do editor.
- **O15 Reaproveitar vídeo longo em cortes · IA** `C · N · F5` — Plano: Separa os melhores trechos e monta versões curtas. Regra: Mesma capacidade de resumir vídeo longo (área I), pela aba Ferramentas.
- **O16 Editor de foto** `G · A · F4` — Plano: Recorte, filtros, ajustes, retoque, texto, moldura, desfoque e colagem. Regra: Recorte, filtros, ajustes, retoque, texto, moldura, desfoque e colagem.
- **O17 Remoção de objeto e fundo em foto · IA** `C · N · F5` — Plano: Apaga elementos, troca o fundo e retoca. Regra: Apagar, trocar fundo e retocar em cópia.
- **O18 Gerador de capa e thumbnail · IA** `G + C · AN · F4` — Plano: Extrai quadro, aplica modelo de capa e sugere com IA. Regra: Extrai quadro e aplica modelo; sugestão por IA opcional.
- **O19 Gerador de imagem por IA · IA** `C · N · F5` — Plano: Cria imagens, artes e fundos para usar no vídeo. Regra: Mesma capacidade de texto para imagem (área I).
- **O20 GIF maker** `G · A · F4` — Plano: Vídeo curto para GIF com qualidade ajustável. Regra: Trecho curto com qualidade ajustável.
- **O21 Vídeos de negócio e produto** `G + P · A · F4` — Plano: Modelos com fotos de produto, preço e chamada para venda. Regra: Modelos com foto, preço e chamada editáveis.
- **O22 Vídeo de memórias com fotos** `G · A · F4` — Plano: Monta apresentação com música e transições a partir de álbuns. Regra: Álbum vira apresentação editável com música.
- **O23 Contagem de caracteres e tempo de fala** `G · A · F2` — Plano: Ajuda a medir o texto para narração ou legenda. Regra: Caracteres e tempo estimado de fala ao digitar.
- **O24 Gravador de áudio e transcrição · IA** `L + C · AN · F4` — Plano: Grava voz/ata e transcreve em texto. Regra: Gravar e transcrever, com cota visível.
- **O25 Anotações e ideias** `G · A · F2` — Plano: Bloco de notas com roteiros e ganchos salvos no projeto. Regra: Notas e ganchos salvos no projeto.

### P. Android: desempenho, compatibilidade e acessibilidade (12)
- **P01 Perfis de desempenho** `G · A · F1` — Plano: Prévia, camadas e exportação se adaptam à RAM, ao chip e à classe de desempenho de mídia do aparelho. Regra: Entrada, médio e alto, detectados por teste e ajustáveis.
- **P02 Modo leve automático** `G · A · F2` — Plano: Reduz resolução de prévia e efeitos em aparelhos de entrada sem avisar o usuário. Regra: Reduz só a prévia; sem interromper o usuário, mas visível nas configurações.
- **P03 Aproveitamento de NPU/NNAPI** `G · A · F3` — Plano: IA local acelerada por GPU/NPU quando disponível, com CPU como reserva. Regra: IA local acelerada quando houver, sempre com reserva.
- **P04 Suporte a aparelhos variados** `G · A · F1` — Plano: Android 10+ (mínimo sugerido), celulares, tablets, dobráveis e Chromebooks em retrato e paisagem. Regra: Android 10+, celular, tablet, dobrável e Chromebook, retrato e paisagem.
- **P05 Orientação e armazenamento** `G · A · F1` — Plano: Lida com armazenamento escopado e permissões por arquivo. Regra: Permissão só quando necessária e acesso apenas ao que foi escolhido.
- **P06 Formatos do dispositivo** `G · A · F2` — Plano: HEVC/AV1/10 bits/HDR do aparelho e listas remotas de exceção por modelo. Regra: HEVC, AV1, 10 bits e HDR, com exceções por modelo atualizáveis à distância.
- **P07 Compartilhamento do Android** `G · A · F2` — Plano: Recebe mídia pelo menu Compartilhar e envia pelo Quick Share. Regra: Receber e enviar pelo menu do sistema.
- **P08 Serviços em segundo plano** `G · A · F1` — Plano: Exportação e sincronização com notificação e respeito aos limites do sistema. Regra: Exportação e sincronização com notificação, respeitando o sistema.
- **P09 Localização e idioma** `G · A · F1` — Plano: Português do Brasil nativo, com revisão de termos; suporte a vários idiomas. Regra: pt-BR nativo desde o início; outros idiomas depois.
- **P10 Privacidade por padrão** `G · A · F1` — Plano: Processamento local; envio à nuvem só com escolha explícita e aviso do que sai do aparelho. Regra: Nada sobe sem escolha explícita e aviso do que sai.
- **P11 Testes em aparelhos reais** `G · A · F1` — Plano: Laboratório com 10–15 aparelhos de chips diferentes, comparação de prévia vs. exportação e testes de calor. Regra: 10 a 15 aparelhos, prévia contra exportação e teste de calor.
- **P12 Compatibilidade de página de memória** `G · A · F1` — Plano: Bibliotecas nativas compiladas para páginas de 16 KB (exigência para Android 15+). Regra: Páginas de 16 KB no Android 15+.

## 8. Metas de qualidade (validar em aparelhos reais)
- Perfis: entrada 4 GB (540p, 2 camadas, 1080p30); médio 6–8 GB (720p, 3 camadas, 1080p60); alto 8 GB+ (1080p, 6 camadas, 4K60 se testado).
- Mínimo: Android 10, 64 bits, 4 GB de RAM.
- Médio: abrir o app em 2 s; projeto de 3 min em 1,5 s; toque em até 100 ms; menos de 2% de quadros perdidos em 1080p30.
- Busca de quadro em 200 ms (p95); exportar 60 s 1080p30 em até 60 s; áudio e vídeo com até 40 ms de diferença.
- Memória até 700 MB; 99,5% de sessões sem travar; 98% de exportações concluídas; download inicial até 80 MB.
- Bitrates H.264 / H.265 em Mbps: 720p30 5/3,5; 1080p30 10/7; 1080p60 15/10; 1440p30 20/14; 4K30 45/28; 4K60 65/42. Áudio 192 kbps.
- Padrão: H.264 1080p30, taxa variável, AAC-LC 48 kHz; H.265 como "arquivo menor" quando o aparelho codificar por hardware.

## 9. Dores que o produto precisa resolver
- Trava surpresa, preço que sobe sem aviso e marca d’água intrusiva.
- Travamento em 4K, fechamento em segundo plano e cache que enche o aparelho.
- Privacidade pouco clara e créditos confusos.

### Diferenciais obrigatórios
- Grátis mais generoso que o líder: 1080p60 limpo, IA local básica sem custo e mais trilhas.
- Monetizar só o que custa dinheiro: nuvem, IA generativa, biblioteca premium e colaboração.
- pt-BR de qualidade em legendas, voz sintética e suporte; preço regional; opção vitalícia.
- Projeto que abre no celular e no navegador; acessibilidade e licenças claras.

## 10. Riscos
- Codecs variam: exceções por modelo e alternativa. Prévia diferente do final: comparar imagens.
- Custo de IA: tetos, cache e estimativa. Licenças de código, músicas e fontes: revisão antes do lançamento.
- Escopo grande: não avançar de fase com gate vermelho.

## 11. Fases e gates
- **F0 Prova técnica:** dois vídeos, texto e transição; prévia igual à exportação; 30 fps no aparelho médio; 5 aparelhos.
- **F1 MVP:** 98% de exportações concluídas e 99,5% de sessões sem travar.
- **F2 Edição completa:** metas do perfil médio cumpridas; planos e compras funcionando.
- **F3 IA útil:** custo por usuário dentro do teto; estorno automático comprovado.
- **F4 Conteúdo e crescimento:** licenças fechadas; moderação ativa; retenção medida.
- **F5 Avançado:** demanda comprovada e margem positiva por recurso.

## 12. Estado da base atual
- Há um protótipo web com importação, corte, textos, 4 filtros, música, autosave local e exportação 720p/1080p.
- Ele cobre 25 itens, quase todos só em parte. Nenhum item deste catálogo deve ser marcado como pronto sem passar pela seção 5.
- Fade de áudio não existe ainda (apenas fade de imagem).

# DESIGN.md — Firmiano's AI (IA para a vida real, PT-BR)

Direção: editorial / jornal. Papel, tinta, uma cor. Nada de "tech".
Leitor: brasileiro comum, não especialista em IA. Clareza > novidade.
Fonte das decisões: pesquisa de AI slop em `~/workspace/research_notes/ai-slop-evitar-site-20261204-0116/report.md`
(§1 padrões, §2 checklist, §2.9 modelo). Os valores abaixo são decisões
escritas uma vez, aqui — o agente não redecide nada por conta própria.

Por que papel quente + ferrugem, e não outro "escape" da moda (creme +
terracota virou o novo slop, §1.4 do relatório)? Porque o assunto pede
jornal impresso brasileiro — caderno, papel, tinta — não uma paleta de
lista de "como fugir da IA". A diferença está no resto: lista com linhas,
tipografia, voz, autor assinado.

## Cor (uma base, 3 neutros, UM acento)
--paper: #faf6ef        /* papel quente, não branco puro */
--ink:   #1c1a16        /* tinta quente, não preto puro */
--muted: #6b645a        /* texto secundário — cor real, não opacity */
--rule:  #e3ddd0        /* linhas, hairlines */
--accent:#a04a25        /* ferrugem / tijolo — UMA cor, com motivo: caderno,
                           tijolo, café. Só em links, uma regra, um marcador.
                           Nunca em fundo, nunca em glow. (AJUSTADO para AA 4.5:1, era #b4552d) */
--sunset:#FF8395→#FF914D /* pôr-do-sol — SÓ dentro da marca v3 (logo). Nunca
                           no resto do site: sem gradiente de fundo, sem glow. */
Sem gradiente fora da logo. Sem roxo/azul. Sem glass. Sem sombra — superfícies
separadas por 1px de --rule, não por sombra. Sem neon, sem orbe.

## Tipo (duas famílias, uma escala)
Display (títulos): serif editorial — Source Serif 4 (Newsreader como
  reserva). Evitar Fraunces, Playfair e Instrument Serif: já viraram
  sinal de IA. Evitar itálico em uma palavra do título.
Corpo/UI: Public Sans (Atkinson Hyperlegible como reserva). NUNCA Inter
  para tudo. Máx. 3 pesos por página.
Escala 1.333 a partir de 17px: 17, 23, 30, 40, 54, 72.
Corpo 17px, line-height 1.65. Títulos line-height 1.05–1.15,
tracking -0.02em, text-wrap: balance.
Medida: 65ch no texto. Rótulos: mesma família do corpo, 13px, +0.08em,
nunca em todas as seções.

## Espaço (unidade 8px)
Dentro: 8, 12, 16, 24. Entre componentes: 32, 48. Seções: 64, 96, 128.
Título → 1º parágrafo: 16. Parágrafo → próximo título: 48.
Gutter: 20px (celular), 48px (a partir de 900px). Raio: 4px em tudo,
0 em imagens. Uma curva: 250ms cubic-bezier(0.22, 1, 0.36, 1), só no hero. (redesign C+B dez/2026: era 560ms)

## Layout
Primitivo único: lista de posts = data + título + 1 linha, separados
por hairline. Artigo = coluna única 65ch. Sem cards, sem bento, sem
hero gigante centrado, sem 2 CTAs, sem selo/pill acima do H1.
A home mostra a abertura editorial (linha de data, título, standfirst,
um link) e depois a lista. E só.
Masthead (redesign C+B, dez/2026): F grande com pôr-do-sol só dentro da
marca no topo da home; o resto quieto. Única exceção ao "sem hero gigante".

## Voz (PT-BR)
Frases curtas, uma ideia cada. Explicar todo termo de IA na 1ª vez,
com exemplo concreto. Sem "mergulhe/desbloqueie/jornada/transforme".
Sem número sem fonte. Sem depoimento inventado. Mostrar a tela real,
dizer o que falhou. Autor assinado em cada post: Breno Firmiano,
apresentado por Abigail.

## Proibido (o agente não pode usar sem justificar por escrito)
Gradiente roxo/azul, texto com gradiente, Inter, emoji como ícone,
cards iguais, borda colorida à esquerda, glass/glow, fade-up em
toda seção, travessão em excesso, negrito no meio da frase,
selo pill, 2 CTAs, banner de estatísticas, números inventados.

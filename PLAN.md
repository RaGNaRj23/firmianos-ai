# PLAN — Firmiano's AI (v1)

Metodologia (Superpowers, só o fluxo, sem instalar plugin):
brainstorm -> spec (SPEC.md) -> plano (este arquivo) -> implementação
manual -> verificação (build = teste). YAGNI, DRY, TDD onde faz sentido:
o build é o teste vermelho/verde desta v1.

## Passo 1 — Base (feito antes de escrever conteúdo)
- `package.json` só com `astro ^7`, scripts dev/build/preview.
- `astro.config.mjs` com `site` para Cloudflare Pages.
- `src/styles/global.css` com todo o visual; `src/layouts/BaseLayout.astro`
  com head/SEO/schema/header/footer.
- `src/components/Header.astro`, `Footer.astro`, `ArticleCard.astro`.
- `src/data/articles.js` com os 5 artigos (slug, título, descrição,
  data, categoria, resumo) — uma fonte só, usada na home e em /artigos/.

## Passo 2 — Páginas
- `src/pages/index.astro`, `sobre.astro`, `artigos/index.astro`.
- `src/pages/artigos/<slug>.astro` x5, com o texto completo.
- `public/robots.txt`, `public/sitemap.xml`, `public/favicon.svg`.

## Passo 3 — Verificação
- `npm install` (só astro), depois `npm run build`.
- Se o build falhar, corrigir e rodar de novo (vermelho -> verde).
- Conferir: 1 H1 por página, title/description únicos, `dist/` gerado.

## Passo 4 — Entrega (fora desta tarefa)
- Não dar push no GitHub nem deploy na Cloudflare aqui.
- Próximo passo do agente pai: revisar o preview, copiar para
  `RaGNaRj23/firmianos-ai`, conectar Cloudflare Pages (preset Astro).

## Riscos
- Se `npm install`/`build` for bloqueado por checagem de segurança,
  parar imediatamente, não contornar, e relatar o que foi bloqueado
  e quais arquivos já estavam escritos.

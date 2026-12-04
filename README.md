# Firmiano's AI — IA para a vida real

Site estático em Astro, em português. Notícias, ferramentas e guias de
IA para o dia a dia, apresentados pela Abigail, persona da Firmiano.

## Rodar local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
# saída em dist/
```

## Deploy (Cloudflare Pages)

1. Código no GitHub: `RaGNaRj23/firmianos-ai`, branch `main`.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Escolher o repositório `firmianos-ai`.
4. Framework preset: **Astro**. Build command: `npm run build`.
   Build output directory: `dist/`.
5. Save and Deploy. Cada push em `main` republica sozinho.

## Estrutura

- `src/pages/` — home, sobre, artigos e lista de artigos
- `src/layouts/BaseLayout.astro` — head, SEO, schema, CSS global
- `src/components/` — Header, Footer, ArticleCard
- `src/data/articles.js` — dados dos 5 artigos v1
- `public/` — favicon, robots.txt, sitemap.xml

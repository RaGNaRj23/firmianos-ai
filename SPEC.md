# SPEC — Firmiano's AI (v1)

## 1. Produto
Site estático em Astro, pt-BR, "Firmiano's AI — IA para a vida real".
Público: brasileiros que querem usar IA no dia a dia, sem jargão.
Objetivo v1: publicar, ser legível no celular, rankear no básico de SEO
e servir de base para AdSense/afiliados depois. Não é loja, não é app.

## 2. Marca
- Nome: Firmiano's AI. Slogan: IA para a vida real.
- Persona apresentadora: Abigail (25-26, carioca). Breno não mostra o rosto.
- Tom: direto, caloroso, prático. Sem promessa de dinheiro fácil,
  sem dica médica/financeira personalizada.

## 3. Design (premium calmo)
- Claro, com hero escuro. Cores: navy profundo #0B1F3A, teal #0E7C7B,
  fundo #F7F8F9, texto #16222E, borda #E3E7EB.
- Tipografia do sistema (sem fonte externa): títulos fortes, texto legível.
- Reveal suave no scroll (IntersectionObserver, uma classe só), sem
  parallax, sem carrossel, sem animação em tudo.
- Mobile-first, rápido, sem jQuery, sem dependência além do Astro.

## 4. Páginas (v1)
- `/` — hero (1 H1 + subtítulo + 2 CTAs), últimos artigos, categorias,
  sobre resumido, FAQ, newsletter (form sem backend, só aviso).
- `/sobre/` — quem é a Firmiano's AI, Abigail, Breno (sem rosto), método.
- `/artigos/` — lista dos 5 artigos.
- 5 artigos em `/artigos/<slug>/`, 600–900 palavras cada, pt-BR.

## 5. Artigos v1
1. `como-usar-ia-no-trabalho` — IA no trabalho, sem medo e sem exagero.
2. `como-procurar-emprego-com-ia` — currículo, vaga e entrevista com IA.
3. `chatgpt-modo-voz-ao-vivo` — conversar por voz, quando ajuda e quando não.
4. `filtrar-vagas-com-ia` — filtrar vagas por salário, local e rotina.
5. `ferramentas-gratuitas-ia-para-estudar` — estudar com IA grátis, com rotina.

## 6. SEO / qualidade (regras duras)
- Cada página: title e description únicos, exatamente 1 H1, alt em imagens.
- Schema.org: WebSite na home, Article em cada artigo, FAQPage na home.
- `public/sitemap.xml`, `public/robots.txt`, Open Graph básico.
- Sem estatística inventada, sem "garantido", sem data de preço.
- Build: `npm run build` -> `dist/`, deploy Cloudflare Pages (preset Astro).

## 7. Fora de escopo (v1)
Loja, login, banco de dados, Supabase, comentários, CMS (Keystatic),
domínio próprio, AdSense, afiliados, vídeo. Tudo isso é depois.

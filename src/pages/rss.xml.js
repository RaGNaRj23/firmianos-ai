const site = 'https://firmianos-ai.pages.dev';

const items = [
  {
    slug: 'como-usar-ia-no-trabalho',
    title: 'Como usar IA no trabalho sem medo e sem exagero',
    description: 'Um jeito prático de usar IA no trabalho: resumir, rascunhar, revisar e organizar, sem entregar tudo para a máquina e sem quebrar regra nenhuma.',
    cat: 'Trabalho',
    date: '2026-12-03',
  },
  {
    slug: 'como-procurar-emprego-com-ia',
    title: 'Como procurar emprego com IA: currículo, vaga e entrevista',
    description: 'Use IA para organizar a busca por emprego: adaptar o currículo para cada vaga, preparar respostas e treinar entrevista, sem mentir no currículo.',
    cat: 'Emprego',
    date: '2026-12-03',
  },
  {
    slug: 'chatgpt-modo-voz-ao-vivo',
    title: 'ChatGPT no modo voz ao vivo: quando ajuda e quando atrapalha',
    description: 'Conversar por voz com IA parece natural, e é. Veja quando o modo voz ao vivo ajuda de verdade e quando é melhor escrever.',
    cat: 'Ferramentas',
    date: '2026-12-03',
  },
  {
    slug: 'filtrar-vagas-com-ia',
    title: 'Como filtrar vagas com IA e parar de perder tempo',
    description: 'Crie seus filtros antes de abrir qualquer site de vagas: salário, local, rotina e tipo de trabalho. Depois deixe a IA comparar as vagas com eles.',
    cat: 'Emprego',
    date: '2026-12-03',
  },
  {
    slug: 'ferramentas-gratuitas-ia-para-estudar',
    title: 'Ferramentas gratuitas de IA para estudar (com rotina)',
    description: 'Um roteiro simples para estudar com IA grátis: resumir, fazer perguntas, testar o que aprendeu e revisar — sem pagar nada no começo.',
    cat: 'Estudo',
    date: '2026-12-03',
  },
  {
    slug: 'qwen4-modelo-aberto-gratuito',
    title: 'Qwen4 da Alibaba: modelo aberto e grátis para baixar e rodar no seu computador',
    description: 'O Qwen4-35B-A3B é o primeiro modelo aberto da nova família Qwen4: dá para baixar de graça, rodar no seu computador e até usar em produto pago.',
    cat: 'Ferramentas',
    date: '2026-12-06',
  },
  {
    slug: 'medgemma-2-ia-para-saude',
    title: 'MedGemma 2: a IA do Google para saúde que roda até no celular',
    description: 'O MedGemma 2 é o modelo aberto do Google para desenvolvedores de saúde: consulta prontuário, faz cálculo clínico e cita a diretriz usada. É ferramenta para profissional, não conselho médico.',
    cat: 'Saúde',
    date: '2026-12-06',
  },
  {
    slug: 'devin-cognition-78-bilhoes',
    title: 'Devin vale 78 bilhões de dólares: o que o mercado está pagando — e por quê',
    description: 'A Cognition, empresa do agente de programação Devin, captou mais de 3 bilhões de dólares a 78 bilhões de valuation. Entenda o que é o Devin e o que esse valor sinaliza.',
    cat: 'Notícias',
    date: '2026-12-06',
  },
  {
    slug: 'muse-meta-chegou-ao-brasil',
    title: 'Muse da Meta chegou ao Brasil: o que esse agente faz por você no WhatsApp',
    description: 'O Muse é o agente pessoal de IA da Meta e chegou ao Brasil em 3 de dezembro. Ele não só responde: ele executa tarefas, compara preços e trabalha no WhatsApp. Veja o que ele faz de verdade, quanto custa e onde ele trava.',
    cat: 'Ferramentas',
    date: '2026-12-08',
  },
  {
    slug: 'ia-criar-aplicativo-sem-saber-programar',
    title: 'Pedi para a IA criar um aplicativo sem saber programar — funcionou?',
    description: 'Três canais testaram na mesma semana IAs que criam aplicativos a partir de um pedido em texto — e a Abigail testou no Google AI Studio: um app de controle de gastos, de graça, em cerca de 7 minutos. Veja o que funciona, onde quebra e o limite na hora de publicar.',
    cat: 'Ferramentas',
    date: '2026-12-08',
  },
  {
    slug: 'cinco-emails-profissionais-gratis-zoho',
    title: '5 e-mails profissionais de graça, com o seu domínio: o Zoho Mail gratuito funciona — mas tem um porém',
    description: 'Bruno Medeiros ensina a criar até 5 e-mails profissionais grátis com o seu domínio, usando o plano gratuito do Zoho Mail e o DNS da Cloudflare. Conferimos o vídeo inteiro e o plano no site oficial da Zoho: funciona, mas só vale para quem já tem domínio.',
    cat: 'Ferramentas',
    date: '2026-12-10',
  },
  {
    slug: 'criar-jogos-com-ia-79-skills',
    title: 'Criar jogos com IA: 79 skills gratuitas ensinam o seu agente a pensar como desenvolvedor de jogo',
    description: 'O Claude programa, mas não pensa como desenvolvedor de jogo. O repositório awesome-gamedev-agent-skills dá ao seu agente 79 skills de desenvolvimento de jogo — Unity, Unreal, Roblox, Godot e mais — e um roteador que escolhe a skill certa sozinho. É grátis, open-source, e o link é público.',
    cat: 'Ferramentas',
    date: '2026-12-10',
  },
  {
    slug: 'wifi-mais-rapido-com-ia',
    title: 'Dá pra deixar o Wi-Fi mais rápido com IA? O que é real e o que é desenho',
    description: 'Um vídeo em pixel art com 77 mil curtidas promete que o Claude Code deixa seu Wi-Fi duas vezes mais rápido e expulsa invasores da rede. A promessa é real em parte — e a parte que não é está no que o vídeo não mostra: ele é uma animação, não um teste gravado, e a ferramenta custa R$ 110 por mês.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'livro-de-colorir-ia-amazon',
    title: 'Livro de colorir com IA na Amazon: dá dinheiro mesmo?',
    description: 'Um vídeo com 29 mil curtidas promete mais de US$ 125 mil vendendo livros de colorir feitos com IA na Amazon. A promessa tem uma parte real — o KDP existe, é de graça e a IA faz o livro — e uma parte que não fecha na conta: o número de vendas do vídeo não é de vendas, e o autor não fica com o preço cheio.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'tirar-propaganda-smart-tv-ia',
    title: 'Tirar propaganda da smart TV com IA: funciona mesmo?',
    description: 'Um vídeo viral promete tirar todas as propagandas da smart TV com um prompt no Claude Code, usando um projeto grátis de 52 mil estrelas. O projeto existe e funciona — mas não tira o anúncio do YouTube, não funciona em Samsung e LG, e o agente que roda o projeto é pago.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'video-ultra-realista-ia-json',
    title: 'Vídeo ultra-realista com IA: o truque do JSON (e o que mudou desde o tutorial)',
    description: 'Um tutorial viral ensina a criar vídeos ultra-realistas com IA copiando o estilo de uma foto com um código JSON. A técnica funciona de verdade — mas o tutorial está desatualizado: o app do Gemini não gera mais vídeo de graça, e o caminho grátis hoje é o Google Flow.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">

  <channel>

    <title>Firmiano's AI — IA para a vida real</title>

    <link>${site}/</link>

    <description>Textos curtos em português sobre usar IA no trabalho, na busca por emprego e nos estudos.</description>

    <language>pt-BR</language>

${[...items].reverse().map((i) => `    <item>

      <title>${esc(i.title)}</title>

      <link>${site}/artigos/${i.slug}/</link>

      <guid>${site}/artigos/${i.slug}/</guid>

      <description>${esc(i.description)}</description>

      <category>${esc(i.cat)}</category>

      <pubDate>${new Date(i.date + 'T12:00:00-03:00').toUTCString()}</pubDate>

    </item>`).join('\n')}

  </channel>

</rss>`;

  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

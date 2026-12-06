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
    title: 'Qwen4 da Alibaba: um modelo forte, aberto e grátis para usar do seu jeito',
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

${items.map((i) => `    <item>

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

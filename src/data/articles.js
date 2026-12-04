// Fonte única dos artigos v1. Usada na home e em /artigos/.
export const articles = [
  {
    slug: 'como-usar-ia-no-trabalho',
    title: 'Como usar IA no trabalho sem medo e sem exagero',
    description:
      'Um jeito prático de usar IA no trabalho: resumir, rascunhar, revisar e organizar, sem entregar tudo para a máquina e sem quebrar regra nenhuma.',
    date: '2026-12-03',
    category: 'Trabalho',
    excerpt:
      'IA no trabalho não é mágica nem ameaça. É uma ferramenta para tirar o peso do repetitivo e deixar o julgamento com você.',
  },
  {
    slug: 'como-procurar-emprego-com-ia',
    title: 'Como procurar emprego com IA: currículo, vaga e entrevista',
    description:
      'Use IA para organizar a busca por emprego: adaptar o currículo para cada vaga, preparar respostas e treinar entrevista, sem mentir no currículo.',
    date: '2026-12-03',
    category: 'Emprego',
    excerpt:
      'A IA não arruma emprego por você, mas organiza a busca: currículo certo para cada vaga, preparo para entrevista e rotina de candidaturas.',
  },
  {
    slug: 'chatgpt-modo-voz-ao-vivo',
    title: 'ChatGPT no modo voz ao vivo: quando ajuda e quando atrapalha',
    description:
      'Conversar por voz com IA parece natural, e é. Veja quando o modo voz ao vivo ajuda de verdade e quando é melhor escrever.',
    date: '2026-12-03',
    category: 'Ferramentas',
    excerpt:
      'Falar com a IA em voz alta ajuda a pensar, treinar e tirar dúvida rápida. Mas para número, texto final e registro, escrever é melhor.',
  },
  {
    slug: 'filtrar-vagas-com-ia',
    title: 'Como filtrar vagas com IA e parar de perder tempo',
    description:
      'Crie seus filtros antes de abrir qualquer site de vagas: salário, local, rotina e tipo de trabalho. Depois deixe a IA comparar as vagas com eles.',
    date: '2026-12-03',
    category: 'Emprego',
    excerpt:
      'O filtro vem antes da ferramenta. Defina o que você aceita e o que não aceita, e use a IA para comparar cada vaga com essa lista.',
  },
  {
    slug: 'ferramentas-gratuitas-ia-para-estudar',
    title: 'Ferramentas gratuitas de IA para estudar (com rotina)',
    description:
      'Um roteiro simples para estudar com IA grátis: resumir, fazer perguntas, testar o que aprendeu e revisar — sem pagar nada no começo.',
    date: '2026-12-03',
    category: 'Estudo',
    excerpt:
      'Estudar com IA não é copiar resposta. É resumir, perguntar, testar e revisar, numa rotina curta e repetível.',
  },
];

export const categories = [...new Set(articles.map((a) => a.category))];

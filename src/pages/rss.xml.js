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
    description: 'Toda semana aparece um vídeo prometendo um aplicativo pronto a partir de um pedido em texto. A gente testou no Google AI Studio: um app de controle de gastos, de graça, em cerca de 7 minutos. Veja o que funciona, onde quebra e o limite na hora de publicar.',
    cat: 'Ferramentas',
    date: '2026-12-08',
  },
  {
    slug: 'cinco-emails-profissionais-gratis-zoho',
    title: '5 e-mails profissionais de graça, com o seu domínio: o Zoho Mail gratuito funciona — mas tem um porém',
    description: 'Toda semana aparece um vídeo prometendo e-mail profissional grátis, sem hospedagem. Conferimos no site oficial da Zoho: o plano gratuito existe e funciona, mas só vale para quem já tem domínio. Veja a conta completa.',
    cat: 'Ferramentas',
    date: '2026-12-10',
  },
  {
    slug: 'criar-jogos-com-ia-79-skills',
    title: 'Criar jogos com IA: 79 skills gratuitas ensinam o seu agente a pensar como desenvolvedor de jogo',
    description: 'Toda semana aparece um vídeo mostrando um agente de IA sofrendo para fazer um jogo — e prometendo o atalho. O atalho existe: um repositório gratuito com 79 skills de desenvolvimento de jogo e um roteador que escolhe a certa sozinho. O link é público, sem comentar nada.',
    cat: 'Ferramentas',
    date: '2026-12-10',
  },
  {
    slug: 'wifi-mais-rapido-com-ia',
    title: 'Dá pra deixar o Wi-Fi mais rápido com IA? O que é real e o que é desenho',
    description: 'Toda semana aparece um vídeo prometendo que a IA deixa seu Wi-Fi duas vezes mais rápido e expulsa invasores da rede. O diagnóstico é real — o número dobrado, nem sempre. Veja o que funciona, quanto custa a ferramenta do vídeo e como fazer de graça.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'livro-de-colorir-ia-amazon',
    title: 'Livro de colorir com IA na Amazon: dá dinheiro mesmo?',
    description: 'Toda semana aparece um vídeo prometendo dezenas de milhares de dólares com livros de colorir feitos por IA na Amazon. O KDP existe e publicar é de graça — mas a conta do vídeo não fecha: num livro de US$ 9,99, sobram uns US$ 2,44 por cópia. Veja as duas rotas e a realidade de vendas.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'tirar-propaganda-smart-tv-ia',
    title: 'Tirar propaganda da smart TV com IA: funciona mesmo?',
    description: 'Toda semana aparece um vídeo prometendo tirar todas as propagandas da smart TV com um prompt de IA. O projeto existe e funciona — mas não tira o anúncio do YouTube, não funciona em Samsung e LG, e o agente do vídeo é pago. Veja as duas rotas, com e sem agente.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'video-ultra-realista-ia-json',
    title: 'Vídeo ultra-realista com IA: o truque do JSON (e o que mudou desde o tutorial)',
    description: 'Toda semana aparece um tutorial prometendo vídeo ultra-realista com IA a partir de uma foto e um código JSON. A técnica funciona — mas o caminho grátis mudou de lugar: o app do Gemini não gera mais vídeo de graça, e hoje é o Google Flow. Veja as duas rotas atualizadas.',
    cat: 'Ferramentas',
    date: '2026-12-11',
  },
  {
    slug: 'golpe-voz-clonada-whatsapp-pix',
    title: 'Golpe da voz clonada no WhatsApp: a palavra-código que protege sua família do Pix falso',
    description: 'Um áudio com a voz do seu filho pedindo Pix urgente pode ser clonado a partir de poucos segundos de gravação pública. A defesa custa zero: palavra-código combinada em família, ligação de volta para o número conhecido e os limites oficiais do Pix. Veja as duas rotas e o que fazer se já pagou.',
    cat: 'Segurança',
    date: '2026-12-16',
  },
  {
    slug: 'synthid-marca-invisivel-fotos-ia',
    title: 'Foto feita por IA? A marca invisível do SynthID e como conferir',
    description: 'Muita foto de IA circula sem nenhum selo visível, mas parte dela carrega uma marca invisível dentro dos pixels: o SynthID, do Google. Desde outubro de 2026 o detector oficial está aberto a qualquer pessoa. Veja como conferir uma foto, o que o resultado prova — e o que ele não prova.',
    cat: 'Ferramentas',
    date: '2026-12-16',
  },
  {
    slug: 'negocio-automatico-ia-30-minutos',
    title: 'Negócio automático com IA em 30 minutos: a conta que a promessa não mostra',
    description: 'Montar a loja em 30 minutos é a parte fácil. A conta que a promessa omite: plano pago, domínio, DAS do MEI, taxa por venda e imposto sobre o anúncio. Com preços oficiais, o custo fixo passa de R$ 161 por mês antes do primeiro cliente.',
    cat: 'Dinheiro',
    date: '2026-12-16',
  },
  {
    slug: 'agente-gemini-gratis',
    title: 'Agente do Gemini grátis: chegou — mas ainda não no Brasil',
    description: 'Em 14 de dezembro de 2026, o Google lançou o novo agente do Gemini de graça, numa conversa contínua que executa tarefas em segundo plano. O porém: a aba Agent estreou só nos Estados Unidos, Canadá, Austrália e Coreia do Sul. No Brasil, o que já dá para usar sem pagar é o Gemini Live com tarefas e as Tarefas no Gemini. Veja as duas rotas, os limites e quanto custam os planos.',
    cat: 'Ferramentas',
    date: '2026-12-16',
  },
  {
    slug: 'anthropic-490-mil-usuarios',
    title: 'Anthropic ouviu 490 mil usuários: país rico pede IA mais segura, país pobre pede IA mais barata',
    description: 'A Anthropic publicou em 10 de dezembro de 2026 entrevistas com 490.074 usuários do Claude em 180 países. O pedido número um foi IA mais segura (32%), seguido de acesso melhor (27%) — e a ordem muda conforme a renda do país. Veja o método, os números e o que o estudo não prova.',
    cat: 'Notícias',
    date: '2026-12-16',
  },
  {
    slug: 'vender-com-avatar-ia',
    title: 'Vender com avatar de IA: o que funciona e o que é golpe',
    description: 'Toda semana aparece um vídeo prometendo comissão com personagem de IA vendendo produto. O método existe e as ferramentas são reais, mas um painel desse padrão cobria um ano, não um dia, e o custo das ferramentas não aparecia na tela.',
    cat: 'Ferramentas',
    date: '2026-12-16',
  },
  {
    slug: 'skill-mais-baixada-do-mundo',
    title: 'A skill mais baixada do mundo é uma que acha outras skills — e 1/3 delas tem falha de segurança',
    description: 'Toda semana aparece um vídeo anunciando a skill de agente mais instalada do mundo. O ranking é real, com 4,84 milhões de instalações na skill que procura outras skills, mas um estudo da Snyk achou falha de segurança em 1/3 das skills analisadas.',
    cat: 'Ferramentas',
    date: '2026-12-16',
  },
  {
    slug: 'lembrete-whatsapp-vira-tarefa',
    title: 'Lembrete no WhatsApp que vira tarefa sozinho: o truque do e-mail entre dois agentes',
    description: 'Toda semana aparece um vídeo mostrando lembrete jogado no WhatsApp virando tarefa organizada de madrugada. A ponte de e-mail entre Muse e Claude funciona, mas o lado do Claude é pago e a caixa de entrada vira a fila.',
    cat: 'Ferramentas',
    date: '2026-12-16',
  },
  {
    slug: 'claude-shorts-753-dolares',
    title: 'Claude + Shorts = US$ 753 por dia? A conta que o vídeo não mostra',
    description: 'Toda semana aparece um vídeo prometendo US$ 753 por dia com shorts gerados por IA. A ferramenta é real, mas no nicho kids essa conta exige cerca de 25 milhões de views engajadas por dia, e o plano com direito comercial custa US$ 34 por mês.',
    cat: 'Ferramentas',
    date: '2026-12-16',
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

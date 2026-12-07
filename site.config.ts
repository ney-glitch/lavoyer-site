// Configuração única do site (padrão UC Site Kit).
// Tudo que muda de um cliente para outro mora aqui. Componentes não têm texto fixo de cliente.
// Valores públicos apenas: segredos (token CAPI etc.) ficam só nas variáveis da Vercel.

export type Unidade = {
  slug: string; // vira o parâmetro "unidade" do evento: o GTM usa para disparar o pixel de cada unidade
  nome: string;
  cidade: string;
  uf: string;
  endereco: string;
  bairro: string;
  horarios: string[];
  whatsapp: string;
  whatsappExibicao: string;
  mapa: string;
  instagram: string;
  foto?: string; // sem foto, o card mostra o símbolo da marca até a foto real chegar
  fotoAlt?: string; // quando a foto não é da própria unidade (foto institucional)
};

export const site = {
  slug: "lavoyer", // igual ao slug na tabela public.sites do Supabase
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lavoyer.com.br",
  nome: "Lavoyer",
  nomeCompleto: "Lavoyer Calistenia",
  instagram: "https://www.instagram.com/lavoyercalistenia/",
  instagramHandle: "@lavoyercalistenia",

  seo: {
    titulo: "Lavoyer Calistenia | Metodologia própria em sete níveis",
    descricao:
      "Calistenia com aula sempre guiada e evolução por níveis em Porto Velho, Belo Horizonte, Vale do Sereno e Brasília. Agende sua semana experimental pelo WhatsApp da unidade.",
    imagem: "/fotos/og-lavoyer.jpg",
  },

  textos: {
    nav: { metodologia: "Metodologia", unidades: "Unidades", kids: "Kids", duvidas: "Dúvidas" },
    voltar: "Voltar ao início",
    unidadesTitulo: "Escolha sua unidade",
    agendar: "Agendar",
    comoChegar: "Como chegar",
    duvidasTitulo: "Dúvidas frequentes",
    rodapeNota: "Metodologia própria de calistenia, a mesma em todas as unidades.",
    privacidade: "Política de privacidade",
    instagramUnidade: (handle: string) => `@${handle}`,
    fotoUnidadeAlt: (nome: string) => `Turma treinando na unidade ${nome}`,
  },

  // Capa: só a headline sobre a foto, com três cartões flutuando por cima (ideia do Ney em 06/12)
  hero: {
    titulo: "Seu corpo é o equipamento.",
    cta: "Agendar semana experimental",
    foto: "/fotos/parada-de-mao-vale-do-sereno.jpg",
    fotoAlt: "Aluna em parada de mão na unidade Vale do Sereno",
    cartoes: [
      { acao: "agendar", etiqueta: "4 unidades", titulo: "Agendar semana experimental", href: "#agendar" },
      { acao: "link", etiqueta: "Metodologia em sete níveis", titulo: "Conheça a Lavoyer", href: "#conheca" },
      { acao: "link", etiqueta: "De 6 a 12 anos", titulo: "Lavoyer Kids", href: "https://kids.lavoyer.com.br" },
    ],
  },

  metodologia: {
    titulo: "Sete níveis, uma graduação de cada vez",
    texto:
      "A metodologia Lavoyer é a mesma em todas as unidades. Você começa no nível que corresponde ao seu corpo hoje e só avança quando o movimento está seguro, numa graduação feita na frente da turma.",
    niveis: [
      // Conforme as placas da unidade Vale do Sereno (fotos de 04/12). "resumo" aparece no painel Metodologia.
      { nome: "Nível 1", resumo: "Remada australiana e agachamento", texto: "Remada australiana, flexão, agachamento, espaldar e sustentação na barra." },
      { nome: "Nível 2", resumo: "Três apoios, frog e L-sit", texto: "Três apoios, vela na argola, frog, L-sit, flexões, paralelas e as primeiras barras." },
      { nome: "Nível 3", resumo: "Primeiros muscle-ups", texto: "Russian dip, muscle-up na barra e na argola, L-sit, back lever e parada de mão." },
      { nome: "Nível 4", resumo: "Front lever e straddle planche", texto: "Front lever, muscle-up na argola, straddle planche, parada de mão e HSPU." },
      { nome: "Nível 5", resumo: "Muscle-up estrito e full back lever", texto: "Muscle-up estrito, front lever, full back lever, frog planche e L-sit de 1 minuto." },
      { nome: "Nível 6", resumo: "Bandeira humana e full planche", texto: "One arm pull up, muscle-up com carga, bandeira humana e full planche." },
      { nome: "Nível 7", resumo: "Victorian e handstand em um braço", texto: "Front lever pull up, full planche, victorian, impossible dip e handstand em um braço." },
    ],
    foto: "/fotos/quadro-nivel-02.jpg",
    fotoAlt: "Aluna sorrindo em frente ao quadro do Nível 02",
  },

  graduacao: {
    titulo: "A graduação",
    texto:
      "Cada nível termina numa cerimônia. Na frente da turma, o aluno executa os movimentos do nível seguinte e só então avança. É o momento em que a evolução fica visível para todo mundo, e um dos motivos de quem começa na Lavoyer continuar.",
    destaques: [
      { titulo: "Na frente da comunidade", texto: "A graduação é aberta: colegas, professores e família acompanham." },
      { titulo: "Critério igual em toda a rede", texto: "Os mesmos movimentos validam o mesmo nível em qualquer unidade." },
      { titulo: "Do nível 1 ao nível 7", texto: "Sete etapas para ir do primeiro apoio aos movimentos mais técnicos." },
    ],
  },

  aula: {
    titulo: "Como é treinar na Lavoyer",
    itens: [
      { titulo: "Aula sempre guiada", texto: "Nenhuma turma treina sozinha. O professor corrige postura, respiração e técnica na hora." },
      { titulo: "Cada um no seu nível", texto: "Na mesma turma, cada aluno trabalha os movimentos do próprio nível, no próprio ritmo." },
      { titulo: "Calistenia e musculação", texto: "As duas no mesmo espaço, para você combinar como preferir." },
      { titulo: "Uma turma que nota você", texto: "A turma comemora cada graduação e sente falta quando você não aparece." },
    ],
    foto: "/fotos/aula-paralelas-professor.jpg",
    fotoAlt: "Professor acompanhando alunas nas paralelas",
  },

  experimental: {
    titulo: "Sua semana experimental em três passos",
    passos: [
      "Escolha a unidade mais perto de você.",
      "Chame a unidade no WhatsApp e combine os horários da sua semana.",
      "Venha com roupa confortável: um professor acompanha você do começo ao fim.",
    ],
  },

  unidades: [
    {
      slug: "porto-velho",
      nome: "Porto Velho",
      cidade: "Porto Velho",
      uf: "RO",
      endereco: "Av. Guaporé, 3662",
      bairro: "Cuniã",
      horarios: ["Seg, qua e sex: 6h às 22h30", "Ter e qui: 6h às 21h", "Sáb: 7h às 12h"],
      whatsapp: "5569992915951",
      whatsappExibicao: "(69) 99291-5951",
      mapa: "https://share.google/x7eMmsZgs292bFOyX",
      instagram: "lavoyercalistenia",
      foto: "/fotos/turma-porto-velho.jpg",
    },
    {
      slug: "belo-horizonte",
      nome: "Belo Horizonte",
      cidade: "Belo Horizonte",
      uf: "MG",
      endereco: "Av. Prof. Clóvis Salgado, 209",
      bairro: "Bandeirantes (Pampulha)",
      horarios: ["Seg a sex: 6h às 20h", "Sáb: 7h às 12h"],
      whatsapp: "5531987696490",
      whatsappExibicao: "(31) 98769-6490",
      mapa: "https://share.google/XisI5qe5jouB7tmaJ",
      instagram: "lavoyerbh",
      foto: "/fotos/turma-belo-horizonte.jpg",
    },
    {
      slug: "vale-do-sereno",
      nome: "Vale do Sereno",
      cidade: "Nova Lima",
      uf: "MG",
      endereco: "Rua das Acácias, 297, lojas 100 e 101",
      bairro: "Vale do Sereno",
      horarios: ["Seg, qua e sex: 6h às 21h", "Ter e qui: 6h às 20h", "Sáb: 7h às 12h"],
      whatsapp: "5531995174423",
      whatsappExibicao: "(31) 99517-4423",
      mapa: "https://share.google/0F4jQ8IqXjxMYSBK6",
      instagram: "lavoyervaledosereno",
      foto: "/fotos/turma-vale-do-sereno.jpg",
    },
    {
      slug: "brasilia",
      nome: "Brasília",
      cidade: "Brasília",
      uf: "DF",
      endereco: "SQNW 511, bloco A, loja 9 (Cond. Union)",
      bairro: "Noroeste",
      horarios: ["Seg a sex: 6h às 22h", "Sáb: 8h às 12h"],
      whatsapp: "5561991677147",
      whatsappExibicao: "(61) 99167-7147",
      mapa: "https://share.google/dsoEAEdhIHY2xXDQG",
      instagram: "lavoyerbrasilia",
      // Foto institucional por enquanto (decisão do Ney em 04/12 e 07/12): espaço com a marca e as barras
      foto: "/fotos/espaco-lavoyer.jpg",
      fotoAlt: "Espaço de treino da Lavoyer com o logo da marca na parede e as barras",
    },
  ] as Unidade[],

  kids: {
    titulo: "Lavoyer Kids",
    texto:
      "Calistenia para crianças de 6 a 12 anos, com seis níveis próprios, adaptados para a idade. Professores preparados para ensinar com progressão e segurança, enquanto os pais treinam no mesmo horário.",
    link: "https://kids.lavoyer.com.br",
    cta: "Conheça o Lavoyer Kids",
    foto: "/fotos/kids-capa.jpg",
    fotoAlt: "Menina de capa azul com o braço erguido em frente ao logo da Lavoyer Kids",
  },

  mensagemUnidade: (nome: string) => `Olá! Vim pelo site da Lavoyer e quero agendar a semana experimental na unidade ${nome}.`,

  frase: {
    texto: "Do primeiro apoio ao handstand, sempre com alguém do seu lado.",
    fotos: [
      { src: "/fotos/graduacao-comemoracao.jpg", alt: "Alunos comemorando juntos na graduação em Porto Velho" },
      { src: "/fotos/graduacao-pulseira.jpg", alt: "Professor entregando a pulseira do novo nível na graduação" },
      { src: "/fotos/argolas-pulseira.jpg", alt: "Aluno nas argolas com a pulseira de nível no pulso" },
    ],
  },

  perguntas: [
    {
      p: "Nunca treinei calistenia. Consigo acompanhar?",
      r: "Consegue. Na semana experimental o professor identifica seu ponto de partida, e todo aluno começa pelo nível que corresponde ao corpo dele hoje.",
    },
    {
      p: "Preciso estar em forma para começar?",
      r: "Não. A calistenia usa o peso do próprio corpo e se adapta a qualquer ponto de partida. A força vem com a progressão.",
    },
    {
      p: "Como funciona a graduação?",
      r: "Quando você domina os movimentos do seu nível, faz a graduação na frente da turma e passa para o próximo. São sete níveis, do 1 ao 7, e os movimentos de cada um ficam nas placas da unidade.",
    },
    {
      p: "Como agendo a semana experimental?",
      r: "Toque em agendar e escolha sua unidade. A conversa abre direto no WhatsApp dela, com a mensagem pronta.",
    },
    { p: "O que levar na primeira aula?", r: "Roupa confortável e uma garrafa de água. O resto fica por conta da equipe." },
  ],

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5X4VP3LQ", // GA4 G-1ELY5ZQ38C e pixels das unidades entram como tags dentro do GTM
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;

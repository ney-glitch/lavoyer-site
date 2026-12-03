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
      "Calistenia com aula sempre guiada e evolução por níveis em Porto Velho, Belo Horizonte, Vale do Sereno e Brasília. Agende sua aula experimental pelo WhatsApp da unidade.",
    imagem: "/fotos/og-lavoyer.jpg",
  },

  textos: {
    nav: { metodologia: "Metodologia", unidades: "Unidades", duvidas: "Dúvidas" },
    unidadesTitulo: "Escolha sua unidade",
    agendar: "Agendar experimental",
    comoChegar: "Como chegar",
    duvidasTitulo: "Dúvidas frequentes",
    rodapeNota: "Metodologia própria de calistenia, a mesma em todas as unidades.",
    privacidade: "Política de privacidade",
    instagramUnidade: (handle: string) => `@${handle}`,
    fotoUnidadeAlt: (nome: string) => `Turma treinando na unidade ${nome}`,
  },

  hero: {
    titulo: "Seu corpo é o equipamento.",
    texto:
      "Calistenia com metodologia própria, aula sempre guiada e evolução por níveis. Escolha a unidade mais perto de você e agende uma aula experimental.",
    cta: "Agendar aula experimental",
    foto: "/fotos/argolas-parede-lavoyer.jpg",
    fotoAlt: "Aluno treinando nas argolas em frente ao logo da Lavoyer",
  },

  // Abertura em painéis: o menu troca o conteúdo da abertura em vez de rolar a página
  paineis: {
    voltar: "Voltar ao início",
    menu: [
      { id: "metodologia", rotulo: "Metodologia" },
      { id: "aula", rotulo: "Como é a aula" },
      { id: "unidades", rotulo: "Unidades" },
      { id: "kids", rotulo: "Kids" },
    ],
    fotos: {
      inicio: "/fotos/argolas-parede-lavoyer.jpg",
      metodologia: "/fotos/parada-de-mao.jpg",
      aula: "/fotos/aula-guiada-professores.jpg",
      unidades: "/fotos/agachamento-logo.jpg",
      kids: "/fotos/argolas-turma.jpg",
    },
    verGraduacao: "Ver como funciona a graduação",
  },

  metodologia: {
    titulo: "Sete níveis, uma graduação de cada vez",
    texto:
      "A metodologia Lavoyer é a mesma em todas as unidades. Você começa no nível que corresponde ao seu corpo hoje e só avança quando o movimento está seguro, numa graduação feita na frente da turma.",
    niveis: [
      { nome: "Fundamentos", texto: "Consciência corporal, mobilidade e os primeiros movimentos com o peso do corpo." },
      { nome: "Base", texto: "Barras baixas, remadas e o começo da força de verdade." },
      { nome: "Intermediário", texto: "Barra fixa, paralelas e o corpo começando a responder." },
      { nome: "Avançado I", texto: "L-sit nas paralelas e controle do corpo em outro patamar." },
      { nome: "Avançado II", texto: "Muscle-up, argolas e força explosiva com técnica refinada." },
      { nome: "Elite I", texto: "Front lever e os elementos estáticos mais exigentes." },
      { nome: "Elite II", texto: "Handstand e os movimentos mais técnicos da calistenia." },
    ],
    foto: "/fotos/parada-de-mao.jpg",
    fotoAlt: "Aluno em parada de mão na parede",
  },

  graduacao: {
    titulo: "A graduação",
    texto:
      "Cada nível termina numa cerimônia. Na frente da turma, o aluno executa os movimentos do nível seguinte e só então avança. É o momento em que a evolução fica visível para todo mundo, e um dos motivos de quem começa na Lavoyer continuar.",
    destaques: [
      { titulo: "Na frente da comunidade", texto: "A graduação é aberta: colegas, professores e família acompanham." },
      { titulo: "Critério igual em toda a rede", texto: "Os mesmos movimentos validam o mesmo nível em qualquer unidade." },
      { titulo: "Do Fundamentos ao Elite II", texto: "Sete etapas para ir do primeiro apoio aos movimentos mais técnicos." },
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
    foto: "/fotos/aula-guiada-professores.jpg",
    fotoAlt: "Dois professores ajudando uma aluna na parada de mão",
  },

  experimental: {
    titulo: "Sua aula experimental em três passos",
    passos: [
      "Escolha a unidade mais perto de você.",
      "Chame a unidade no WhatsApp e marque o melhor horário.",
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
      foto: "/fotos/turma-paralelas-vale-do-sereno.jpg",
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
    },
  ] satisfies Unidade[],

  kids: {
    titulo: "Lavoyer Kids",
    texto:
      "Calistenia para crianças de 5 a 12 anos, com os mesmos sete níveis adaptados para a idade. Professores preparados para ensinar com progressão e segurança, enquanto os pais treinam no mesmo horário.",
    instagram: "https://www.instagram.com/lavoyerkids/",
    instagramHandle: "@lavoyerkids",
    cta: "Acompanhe o Kids no Instagram",
    // quando o subdomínio existir (ex.: https://kids.lavoyer.com.br), troque o link acima por ele
  },

  mensagemUnidade: (nome: string) => `Olá! Vim pelo site da Lavoyer e quero agendar uma aula experimental na unidade ${nome}.`,

  frase: {
    texto: "Do primeiro apoio ao handstand, sempre com alguém do seu lado.",
    fotos: [
      { src: "/fotos/agachamento-logo.jpg", alt: "Dupla treinando agachamento em frente ao símbolo da Lavoyer" },
      { src: "/fotos/invertida-argolas.jpg", alt: "Aluna de cabeça para baixo nas argolas" },
      { src: "/fotos/argolas-turma.jpg", alt: "Turma treinando nas argolas" },
    ],
  },

  perguntas: [
    {
      p: "Nunca treinei calistenia. Consigo acompanhar?",
      r: "Consegue. Na aula experimental o professor identifica seu ponto de partida, e todo aluno começa pelo nível que corresponde ao corpo dele hoje.",
    },
    {
      p: "Preciso estar em forma para começar?",
      r: "Não. A calistenia usa o peso do próprio corpo e se adapta a qualquer ponto de partida. A força vem com a progressão.",
    },
    {
      p: "Como funciona a graduação?",
      r: "Quando você domina os movimentos do seu nível, faz a graduação na frente da turma e passa para o próximo. São sete níveis, de Fundamentos a Elite II.",
    },
    {
      p: "Como agendo a aula experimental?",
      r: "Escolha sua unidade na lista e toque em agendar. A conversa abre direto no WhatsApp da unidade, com a mensagem pronta.",
    },
    { p: "O que levar na primeira aula?", r: "Roupa confortável e uma garrafa de água. O resto fica por conta da equipe." },
  ],

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-5X4VP3LQ", // GA4 G-1ELY5ZQ38C e pixels das unidades entram como tags dentro do GTM
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;

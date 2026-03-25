// Mock data for Portuguesa-RJ website

export const clubInfo = {
  name: "Associação Atlética Portuguesa",
  shortName: "Portuguesa-RJ",
  founded: "17/12/1924",
  colors: ["#00843D", "#E30613"],
  stadium: "Estádio Luso-Brasileiro",
  capacity: 12000,
  location: "Ilha do Governador, Rio de Janeiro",
  mascot: "Zebra",
  nickname: "Lusa Carioca"
};

// Hero Images (from uploaded assets)
export const heroImages = {
  banner: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/okq1pgyl_image.png",
  bannerPlayers: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/shaylnei_image.png",
  stadium: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/72vu7isj_image.png",
  stadiumField: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/a6nm71rs_image.png",
  pool: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/e60u6zh4_image.png",
  poolOlympic: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/w5yxz0ji_image.png"
};

export const nextMatch = {
  homeTeam: {
    name: "Portuguesa-RJ",
    logo: "/escudo-portuguesa.png",
    score: null
  },
  awayTeam: {
    name: "Aguardando definição",
    logo: "/escudo-portuguesa.png",
    score: null
  },
  competition: "Campeonato Brasileiro Série D 2026",
  date: "2026-05-15T16:00:00",
  venue: "Estádio Luso-Brasileiro",
  status: "upcoming"
};

export const players = [
  {
    id: 1,
    name: "Marcelo Toscano",
    position: "Centroavante",
    number: 9,
    nationality: "Brasileiro",
    birthDate: "12/05/1985",
    height: "1,84 m",
    joinedDate: "09/04/2024",
    games: 12,
    goals: 3,
    photo: "https://images.unsplash.com/photo-1752681304957-1850a227a66d",
    previousClub: "Serra Branca"
  },
  {
    id: 2,
    name: "Bruno",
    position: "Goleiro",
    number: 1,
    nationality: "Brasileiro",
    birthDate: "15/03/1991",
    height: "1,88 m",
    joinedDate: "20/01/2026",
    games: 8,
    goals: 0,
    photo: "https://images.unsplash.com/photo-1752681305839-bb567b00ec3f",
    previousClub: "Bangu"
  },
  {
    id: 3,
    name: "Diego Guerra",
    position: "Zagueiro",
    number: 4,
    nationality: "Brasileiro",
    birthDate: "06/11/1990",
    height: "1,86 m",
    joinedDate: "16/11/2023",
    games: 10,
    goals: 1,
    photo: "https://images.unsplash.com/photo-1770237711823-413f469f2d7a",
    previousClub: "Figueirense"
  },
  {
    id: 4,
    name: "Victor Pereira",
    position: "Zagueiro",
    number: 3,
    nationality: "Brasileiro",
    birthDate: "24/04/1992",
    height: "1,90 m",
    joinedDate: "25/04/2024",
    games: 2,
    goals: 0,
    photo: "https://images.unsplash.com/photo-1603351820195-db98d2af499b",
    previousClub: "XV Piracicaba"
  },
  {
    id: 5,
    name: "Guilherme Santos",
    position: "Lateral-Esquerdo",
    number: 6,
    nationality: "Brasileiro",
    birthDate: "10/08/1995",
    height: "1,78 m",
    joinedDate: "10/02/2025",
    games: 15,
    goals: 2,
    photo: "https://images.unsplash.com/photo-1770678799403-3b60e49c3dab",
    previousClub: "Boavista"
  },
  {
    id: 6,
    name: "Lohan Freire",
    position: "Meio-Campo",
    number: 8,
    nationality: "Brasileiro",
    birthDate: "22/07/1998",
    height: "1,76 m",
    joinedDate: "05/01/2025",
    games: 18,
    goals: 4,
    photo: "https://images.pexels.com/photos/1657328/pexels-photo-1657328.jpeg",
    previousClub: "Cabofriense"
  }
];

export const news = [
  {
    id: 1,
    title: "Parceria com Ortobom eleva conforto dos atletas",
    excerpt: "A Ortobom chega junto com a Portuguesa para garantir mais conforto, recuperação e qualidade nos treinos.",
    date: "2026-03-21",
    image: "https://images.unsplash.com/photo-1551390415-0de411440ca3",
    category: "Parceria"
  },
  {
    id: 2,
    title: "Bruno retorna à Portuguesa pronto para fechar o gol",
    excerpt: "Após passagem pelo Bangu, o goleiro Bruno retorna à Portuguesa pronto para reforçar a nossa defesa.",
    date: "2026-03-20",
    image: "https://images.pexels.com/photos/718951/pexels-photo-718951.jpeg",
    category: "Contratação"
  },
  {
    id: 3,
    title: "Guilherme Santos renova até o fim da Série D",
    excerpt: "O lateral-esquerdo segue no elenco até o fim do Campeonato Brasileiro Série D 2026.",
    date: "2026-03-18",
    image: "https://images.unsplash.com/photo-1767520919351-00a00edfa9b5",
    category: "Renovação"
  },
  {
    id: 4,
    title: "Lohan Freire permanece na Lusa",
    excerpt: "Seguimos juntos! Lohan Freire renova contrato e continua defendendo as cores rubro-verdes.",
    date: "2026-03-17",
    image: "https://images.unsplash.com/photo-1763751626851-024987c2f778",
    category: "Renovação"
  }
];

export const events = [
  {
    id: 1,
    title: "Baile da Lusa - Aniversariante do Mês",
    date: "2025-08-28T20:00:00",
    location: "Associação Atlética Portuguesa",
    price: "R$ 30,00",
    description: "Venha celebrar com a gente! Baile especial para os aniversariantes do mês com muita música e diversão.",
    image: "https://images.unsplash.com/photo-1551390415-0de411440ca3",
    category: "Social"
  },
  {
    id: 2,
    title: "Escolinha de Futebol - Matrículas Abertas",
    date: "2026-04-01T09:00:00",
    location: "Campo Sintético - Portuguesa",
    price: "Consultar valores",
    description: "Inscreva seu filho na escolinha de futebol da Lusa! Desenvolvimento técnico e valores esportivos.",
    image: "https://images.unsplash.com/photo-1758304481749-56fe042af8ef",
    category: "Esporte"
  },
  {
    id: 3,
    title: "Torneio de Natação Master",
    date: "2026-04-20T08:00:00",
    location: "Piscina Olímpica - Portuguesa",
    price: "R$ 50,00",
    description: "Campeonato de natação para associados. Categorias por idade. Inscrições limitadas!",
    image: "https://images.unsplash.com/photo-1759200135568-566eb9ecaa81",
    category: "Esporte"
  }
];

export const benefits = [
  {
    icon: "Building2",
    title: "Infraestrutura Completa",
    description: "Parque aquático com 3 piscinas, academia de musculação, campos sintéticos e churrasqueiras."
  },
  {
    icon: "Trophy",
    title: "Programação Esportiva",
    description: "Escolinhas de futsal, aulas de hidroginástica, natação e diversas atividades para toda família."
  },
  {
    icon: "Percent",
    title: "Descontos Exclusivos",
    description: "Descontos especiais em atividades físicas e acesso prioritário a eventos do clube."
  },
  {
    icon: "Heart",
    title: "Ambiente Familiar",
    description: "Comunidade acolhedora com mais de 100 anos de tradição e paixão pelo esporte."
  }
];

export const partners = [
  { name: "Euro", logo: "/partners/euro.jpg" },
  { name: "Kappa", logo: "/partners/kappa.jpg" },
  { name: "Betspeed", logo: "/partners/betspeed.jpg" },
  { name: "Ortobom", logo: "/partners/ortobom.jpg" },
  { name: "FCM", logo: "/partners/fcm.jpg" },
  { name: "Karioka", logo: "/partners/karioka.jpg" },
  { name: "Proco", logo: "/partners/proco.jpg" },
  { name: "Brazuca", logo: "/partners/brazuca.jpg" }
];

export const videos = [
  {
    id: 1,
    title: "100 Anos de Tradição | Novo Ônibus da Portuguesa-RJ",
    thumbnail: "https://images.pexels.com/photos/128457/pexels-photo-128457.jpeg",
    youtubeId: "LURQp3WIyos",
    views: "3.2K"
  },
  {
    id: 2,
    title: "Portuguesa-RJ x Itabuna - Melhores Momentos",
    thumbnail: "https://images.unsplash.com/photo-1556816213-67747f2e3c5b",
    youtubeId: "ox23l5zrbBs",
    views: "5.8K"
  }
];

export const socialLinks = {
  facebook: "https://www.facebook.com/229353643781478",
  instagram: "https://www.instagram.com/portuguesarioofc/",
  twitter: "https://twitter.com/portuguesarjofc",
  youtube: "https://www.youtube.com/channel/UCtqxieS6fG6_5Ld-boH0nlA",
  whatsapp: "https://wa.me/5521984880953"
};

export const contactInfo = {
  phone: "(21) 98488-0953",
  landline: "(21) 2462-3133",
  email: "secretaria@aaportuguesario.com.br",
  emailSocio: "sociotorcedor@aaportuguesario.com.br",
  address: "Rua Haroldo Lobo, 400 - Ilha do Governador - Rio de Janeiro/RJ",
  zipCode: "21.932-580",
  coordinates: {
    lat: -22.8167,
    lng: -43.2108
  }
};


// Shop Products
export const shopProducts = [
  {
    id: 1,
    name: "Camisa Oficial 2026 - Home",
    price: 249.90,
    category: "Uniformes",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    description: "Camisa oficial da Portuguesa-RJ temporada 2026. Listras rubro-verdes tradicionais.",
    sizes: ["P", "M", "G", "GG", "XG"],
    stock: 45,
    featured: true
  },
  {
    id: 2,
    name: "Camisa Oficial 2026 - Away",
    price: 249.90,
    category: "Uniformes",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    description: "Segunda camisa oficial da temporada 2026. Design moderno e inovador.",
    sizes: ["P", "M", "G", "GG", "XG"],
    stock: 38,
    featured: true
  },
  {
    id: 3,
    name: "Agasalho de Treino",
    price: 189.90,
    category: "Treino",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    description: "Agasalho oficial de treino. Tecnologia dry-fit.",
    sizes: ["P", "M", "G", "GG"],
    stock: 25
  },
  {
    id: 4,
    name: "Calção Oficial",
    price: 89.90,
    category: "Uniformes",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27",
    description: "Calção oficial de jogo. Tecido respirável.",
    sizes: ["P", "M", "G", "GG"],
    stock: 52
  },
  {
    id: 5,
    name: "Boné Portuguesa-RJ",
    price: 59.90,
    category: "Acessórios",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b",
    description: "Boné oficial com escudo bordado.",
    sizes: ["Único"],
    stock: 100
  },
  {
    id: 6,
    name: "Bandeira Grande",
    price: 79.90,
    category: "Acessórios",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    description: "Bandeira oficial 1,50m x 1m. Perfeita para a torcida.",
    sizes: ["Único"],
    stock: 60
  },
  {
    id: 7,
    name: "Camisa Retrô 1996",
    price: 199.90,
    category: "Retrô",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    description: "Camisa retrô comemorativa do título da Segunda Divisão de 1996.",
    sizes: ["P", "M", "G", "GG"],
    stock: 15,
    featured: true
  },
  {
    id: 8,
    name: "Meia Oficial",
    price: 39.90,
    category: "Uniformes",
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d",
    description: "Meia de jogo oficial. Conforto e durabilidade.",
    sizes: ["34-38", "39-43"],
    stock: 80
  },
  {
    id: 9,
    name: "Garrafa Térmica",
    price: 69.90,
    category: "Acessórios",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
    description: "Garrafa térmica 500ml com escudo do clube.",
    sizes: ["Único"],
    stock: 45
  },
  {
    id: 10,
    name: "Mochila Portuguesa",
    price: 149.90,
    category: "Acessórios",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    description: "Mochila esportiva oficial. Múltiplos compartimentos.",
    sizes: ["Único"],
    stock: 30
  }
];

// History Timeline
export const historyTimeline = [
  {
    year: "1924",
    title: "Fundação",
    description: "Em 17 de dezembro de 1924, comerciantes portugueses do ramo de sacaria fundam a Associação Atlética Portuguesa no Rio de Janeiro.",
    image: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e"
  },
  {
    year: "1926",
    title: "Filiação à LBD",
    description: "O clube se filia à Liga de Desportos do Brasil (LBD) e conquista o título da Série B.",
    image: "https://images.pexels.com/photos/128457/pexels-photo-128457.jpeg"
  },
  {
    year: "1930",
    title: "Série A",
    description: "Portuguesa conquista o título da Série A da LBD, consolidando-se no futebol carioca.",
    image: "https://images.unsplash.com/photo-1763751626851-024987c2f778"
  },
  {
    year: "1939",
    title: "Primeiro Título da Segunda Divisão",
    description: "Conquista do primeiro Campeonato Carioca da Segunda Divisão.",
    image: "https://images.pexels.com/photos/128457/pexels-photo-128457.jpeg"
  },
  {
    year: "1962",
    title: "Nova Sede",
    description: "Aquisição da nova sede na Ilha do Governador, antiga área do Jockey Club Guanabara.",
    image: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/72vu7isj_image.png"
  },
  {
    year: "1965",
    title: "Estádio Luso-Brasileiro",
    description: "Inauguração do Estádio Luso-Brasileiro com capacidade para 12.000 torcedores.",
    image: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/72vu7isj_image.png"
  },
  {
    year: "1969",
    title: "Vitória Histórica",
    description: "Portuguesa derrota o Real Madrid por 2x1 em jogo amistoso, marcando a história do clube.",
    image: "https://images.unsplash.com/photo-1556816213-67747f2e3c5b"
  },
  {
    year: "1996",
    title: "Volta à Segunda Divisão",
    description: "Conquista do Campeonato Carioca da Segunda Divisão.",
    image: "https://images.unsplash.com/photo-1551390415-0de411440ca3"
  },
  {
    year: "2000",
    title: "Bicampeonato",
    description: "Conquista da Segunda Divisão e primeira Copa Rio.",
    image: "https://images.unsplash.com/photo-1549923015-badf41b04831"
  },
  {
    year: "2024",
    title: "100 Anos de História",
    description: "Portuguesa celebra seu centenário com infraestrutura moderna e time competitivo.",
    image: "https://customer-assets.emergentagent.com/job_portuguesa-dynamic/artifacts/okq1pgyl_image.png"
  }
];

// Membership Plans Detail
export const membershipPlansDetail = {
  individual: {
    id: "individual",
    name: "Individual",
    price: 120,
    description: "Plano ideal para quem quer começar a fazer parte da família Portuguesa",
    benefits: [
      "Acesso às instalações do clube",
      "Academia de musculação",
      "Piscinas (exceto olímpica)",
      "Desconto de 10% em eventos",
      "Estacionamento gratuito",
      "Acesso a quadras poliesportivas"
    ],
    popular: false
  },
  familiar: {
    id: "familiar",
    name: "Familiar",
    price: 280,
    description: "Perfeito para toda a família aproveitar o clube",
    benefits: [
      "Todos os benefícios Individual",
      "Até 4 dependentes inclusos",
      "Acesso à piscina olímpica",
      "Prioridade em eventos",
      "Churrasqueiras (agendamento)",
      "Escolinhas de esportes (desconto 50%)",
      "Desconto de 20% em eventos"
    ],
    popular: true,
    maxDependents: 4
  },
  empresarial: {
    id: "empresarial",
    name: "Empresarial",
    price: 600,
    description: "Solução corporativa para empresas que valorizam o bem-estar",
    benefits: [
      "Todos os benefícios Familiar",
      "Até 10 dependentes/funcionários",
      "Salão de festas (2x por mês)",
      "Desconto de 30% em eventos",
      "Acesso VIP em jogos",
      "Camarote especial no estádio",
      "Personal trainer (2 sessões/mês)",
      "Logo da empresa em materiais"
    ],
    popular: false,
    maxDependents: 10
  }
};

// Torcedor Plans (baseado na imagem fornecida)
export const torcedorPlans = [
  {
    id: "bronze",
    name: "Bronze",
    price: 39.90,
    color: "#CD7F32",
    benefits: [
      "Ingresso Setor Popular: R$ 10",
      "Carteirinha: Digital",
      "Taxa de adesão única",
      "Desconto em ingresso: 1 com 15%",
      "Prioridade na compra: X",
      "Sorteio de experiências: Prioridade 3",
      "Pontuação: X 1.0",
      "Desconto na loja do clube: Até 5%",
      "Conteúdos exclusivos"
    ]
  },
  {
    id: "prata",
    name: "Prata",
    price: 69.90,
    color: "#C0C0C0",
    benefits: [
      "Ingresso Setor Popular: R$ 10",
      "Carteirinha: Física",
      "Taxa de adesão única",
      "Desconto em ingresso: 2 com 20%",
      "Prioridade na compra: Prioridade 2",
      "Sorteio de experiências: Prioridade 2",
      "Pontuação: X 1.25",
      "Desconto na loja do clube: Até 15%",
      "Conteúdos exclusivos"
    ],
    popular: true
  },
  {
    id: "ouro",
    name: "Ouro",
    price: 129.90,
    color: "#FFD700",
    benefits: [
      "Ingresso grátis Setor Popular: 1 por ano",
      "Ingresso Setor Popular: 1 a R$ 10 por jogo",
      "Carteirinha: Física e Digital",
      "Taxa de adesão: GRÁTIS",
      "Desconto em ingresso: 2 com 65%",
      "Prioridade na compra: Prioridade 1",
      "Sorteio de experiências: Prioridade 1",
      "Pontuação: X 1.5",
      "Desconto na loja do clube: Até 30%",
      "Conteúdos exclusivos"
    ]
  }
];

// Sócio Proprietário Plan
export const socioProprietarioData = {
  title: "Título Sócio Proprietário",
  totalValue: 1500,
  entrada: 150,
  parcelas: {
    quantidade: 9,
    valor: 150
  },
  taxas: {
    carteirinha: 30,
    exame: 40
  },
  mensalidadeTitular: 100,
  dependente: {
    mensalidade: 65,
    carteirinha: 30,
    exame: 40,
    exameValidade: "6 meses"
  },
  regras: [
    "O titular pode colocar até 8 parentes de 1º grau",
    "Homem maior de 18 anos só pode ser dependente se for esposo ou pai acima de 65 anos",
    "O sócio paga com desconto em shows, eventos e jogos do clube",
    "As atividades são pagas com desconto",
    "Sócio possui direito a banho livre, sauna e estacionamento"
  ],
  benefits: [
    "Título de propriedade do clube",
    "Direito a voto em assembleias",
    "Desconto em todas as atividades",
    "Acesso prioritário a eventos",
    "Banho livre, sauna e estacionamento",
    "Participação nos lucros do clube",
    "Carteirinha de sócio proprietário",
    "Até 8 dependentes de 1º grau"
  ]
};

// Cart State (will be managed in a context)
export const initialCartState = {
  items: [],
  total: 0
};

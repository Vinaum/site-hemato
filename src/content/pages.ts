
export const home = {
  /** Credenciais exibidas no topo, abaixo dos botões (o CRM e o RQE vêm de site.ts). */
  highlights: ["Residência no HC-FMUSP", "Título de especialista pela ABHH"],
  kicker: "Hematologia e Hemoterapia",
  heroText:
    "Médico formado pela Faculdade de Medicina da USP e especializado em Clínica Médica, Hematologia e Hemoterapia pelo Hospital das Clínicas da Faculdade de Medicina da Universidade de São Paulo.",
  aboutText:
    "Título de Especialista em Hematologia e Hemoterapia pela Associação Brasileira de Hematologia e Hemoterapia (ABHH), com atuação como preceptor da graduação e da residência médica na FMUSP.",
};

export type TrainingItem = { institution: string; title: string; year?: string };

export const about = {
  intro:
    "Médico formado pela Faculdade de Medicina da USP e especializado em Clínica Médica, Hematologia e Hemoterapia pelo Hospital das Clínicas da Faculdade de Medicina da USP.",
  certification:
    "Título de Especialista em Hematologia e Hemoterapia pela Associação Brasileira de Hematologia e Hemoterapia (ABHH).",
  // Mais recente primeiro. Sem "year", o item aparece sem a etiqueta de conclusão.
  training: [
    {
      institution: "Hospital das Clínicas (FMUSP)",
      title: "Preceptoria de Hematologia e Hemoterapia da Graduação e Residência",
    },
    {
      institution: "Hospital das Clínicas (FMUSP)",
      title: "Residência médica em Hematologia e Hemoterapia",
      year: "2024",
    },
    {
      institution: "Hospital das Clínicas (FMUSP)",
      title: "Preceptoria de Clínica Médica da Graduação",
    },
    {
      institution: "Hospital das Clínicas (FMUSP)",
      title: "Residência médica em Clínica Médica",
      year: "2021",
    },
    {
      institution: "Faculdade de Medicina da USP (FMUSP)",
      title: "Medicina",
      year: "2017",
    },
  ] as TrainingItem[],
  teaching: [
    "Médico Preceptor da Graduação da FMUSP em Clínica Médica (2021)",
    "Médico Preceptor da Graduação e Residência em Hematologia e Hemoterapia (2024)",
    "Ganhador de 2 Prêmios Ernesto de Souza Campos como Médico Preceptor mais votado pela Graduação da Universidade de São Paulo",
  ],
};

export type PracticeArea = {
  title: string;
  description: string;
  icon: "sangue" | "coagulacao" | "onco" | "laboratorio" | "hereditarias" | "acompanhamento";
};

/** Áreas de atuação: seis cartões (aprovadas em dez/2026). */
export const practiceAreas: PracticeArea[] = [
  {
    title: "Anemias e alterações do sangue",
    description: "Anemias, alterações do hemograma, ferro e ferritina.",
    icon: "sangue",
  },
  {
    title: "Coagulação e trombose",
    description: "Trombofilias, sangramentos e distúrbios da coagulação.",
    icon: "coagulacao",
  },
  {
    title: "Onco-hematologia",
    description: "Leucemias, linfomas, mieloma e doenças da medula óssea.",
    icon: "onco",
  },
  {
    title: "Alterações laboratoriais",
    description: "Investigação de alterações no hemograma e exames.",
    icon: "laboratorio",
  },
  {
    title: "Doenças hereditárias",
    description: "Talassemias, hemoglobinopatias e doenças genéticas.",
    icon: "hereditarias",
  },
  {
    title: "Acompanhamento especializado",
    description: "Segunda opinião, acompanhamento e prevenção.",
    icon: "acompanhamento",
  },
];

export type Honor = {
  /** Caminho sem a largura: os arquivos são <base>-<largura>.webp em public/. */
  base: string;
  widths: number[];
  /** Proporção original (evita o "pulo" da página ao carregar). */
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
};

/** Homenagens e prêmios (textos conforme as placas). */
export const honors: Honor[] = [
  {
    base: "/images/homenagens/preceptor-homenageado-2026",
    widths: [640, 1200],
    width: 1200,
    height: 1455,
    alt: "Placa de Preceptor Homenageado da Disciplina de Hematologia entregue ao Dr. Marco Aurélio Sartori e, abaixo, o médico abraçando uma formanda no palco da cerimônia de formatura.",
    title: "Preceptor Homenageado",
    caption: "Disciplina de Hematologia · 108ª Turma de Medicina da Faculdade de Medicina da USP · São Paulo, 8 de janeiro de 2026.",
  },
  {
    base: "/images/homenagens/premio-ernesto-souza-campos-2021",
    widths: [640, 1200],
    width: 1200,
    height: 738,
    alt: "Placa do VII Prêmio Ernesto de Souza Campos com o nome Marco Aurélio C. Sartori, ao lado de um arranjo de flores.",
    title: "VII Prêmio Ernesto de Souza Campos",
    caption: "Turma 104 da Faculdade de Medicina da USP · São Paulo, 10 de dezembro de 2021.",
  },
];

export const consultations = {
  modalities: "As informações sobre as modalidades de atendimento serão disponibilizadas em breve.",
  guidance: "As orientações para a consulta serão disponibilizadas em breve.",
};

export const privacySections = [
  "Dados que este site coleta",
  "Contato por WhatsApp e telefone",
  "Área administrativa",
  "Seus direitos (LGPD)",
  "Contato do responsável",
] as const;

/** Vínculos institucionais: nomes em texto, sem logotipos (marcas de terceiros). */
export const institutions = [
  {
    name: "Instituto do Câncer do Estado de São Paulo",
    short: "ICESP",
    logo: "icesp",
    url: "https://www.icesp.org.br/",
  },
  {
    name: "BP – A Beneficência Portuguesa de São Paulo",
    short: "BP",
    logo: "bp",
    url: "https://www.bp.org.br/",
  },
  {
    name: "Rede D'Or",
    short: "Rede D'Or",
    logo: "rede-dor",
    url: "https://www.rededorsaoluiz.com.br/",
  },
  {
    name: "Hospital das Clínicas da Faculdade de Medicina da USP",
    short: "HCFMUSP",
    logo: "hcfmusp",
    url: "https://www.hc.fm.usp.br/",
  },
];

/** HemoView: divulgação científica para profissionais de saúde. */
export const hemoview = {
  name: "HemoView",
  title: "Linfomas T Nodais: Diagnóstico e Novas Terapias feat. Dr. Guilherme Carneiro | HemoView #25" as string | null,
  role: "Cofundador e apresentador",
  channelUrl: "https://www.youtube.com/@PodcastHemoview",
  description:
    "Podcast e canal no YouTube criado por médicos hematologistas formados pela USP, com discussões baseadas em evidências sobre hematologia clínica e laboratorial, casos clínicos e atualizações terapêuticas. O conteúdo é voltado a profissionais de saúde.",
  featured: {
    /** Identificador do vídeo (o código após "watch?v=" no link). */
    id: "if2LETcdb8g",
    /** Título do episódio, exatamente como no YouTube. */
    title: null as string | null,
    /** Segundo em que o vídeo começa (0 = início). */
    start: 0,
  },
};

export type HeroPhoto = {
  /** Caminho sem a largura: os arquivos são <base>-<largura>.webp em public/. */
  base: string;
  /** Larguras disponíveis, em pixels. */
  widths: number[];
  /** Descrição da foto para leitores de tela. */
  alt: string;
};

/** Fotos do topo da página inicial. Com uma só, o carrossel fica parado. */
export const heroPhotos: HeroPhoto[] = [
  {
    base: "/images/dr-marco-sartori",
    widths: [480, 800],
    alt: "Retrato do Dr. Marco Aurélio Sartori",
  },
];

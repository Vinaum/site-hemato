
export const home = {
  /** Credenciais exibidas no topo, abaixo dos botões (o CRM e o RQE vêm de site.ts). */
  highlights: ["Residência no HC-FMUSP", "Título de especialista pela ABHH"],
  kicker: "Hematologia e Hemoterapia",
  heroText:
    "Médico formado pela Faculdade de Medicina da USP e especializado em Clínica Médica, Hematologia e Hemoterapia pelo Hospital das Clínicas da FMUSP.",
  aboutText:
    "Título de Especialista em Hematologia e Hemoterapia pela Associação Brasileira de Hematologia e Hemoterapia (ABHH), com atuação como preceptor da graduação e da residência médica na FMUSP.",
};

export const about = {
  intro:
    "Médico formado pela Faculdade de Medicina da USP e especializado em Clínica Médica, Hematologia e Hemoterapia pelo Hospital das Clínicas da Faculdade de Medicina da USP.",
  certification:
    "Título de Especialista em Hematologia e Hemoterapia pela Associação Brasileira de Hematologia e Hemoterapia (ABHH).",
  // Mais recente primeiro.
  training: [
    {
      institution: "Hospital das Clínicas (FMUSP)",
      title: "Residência médica em Hematologia e Hemoterapia",
      year: "2024",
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
  ],
  teaching: [
    "Médico Preceptor da Graduação da FMUSP em Clínica Médica (2021)",
    "Médico Preceptor da Graduação e Residência em Hematologia e Hemoterapia (2024)",
    "Ganhador de 2 Prêmios Ernesto de Souza Campos como Médico Preceptor mais votado pela Graduação da Universidade de São Paulo",
  ],
};

export type PracticeArea = {
  title: string;
  items: string[];
  /** Ícone do grupo; sem ele, usa-se a ordem: sangue, coagulação, onco. */
  icon?: "sangue" | "coagulacao" | "onco";
};

/** Áreas de atuação agrupadas. Validar os grupos com o médico. */
export const practiceAreas: PracticeArea[] = [
  {
    title: "Alterações do sangue",
    icon: "sangue",
    items: [
      "Anemias",
      "Plaquetas baixas (plaquetopenias)",
      "Diminuição dos glóbulos brancos",
      "Aumento dos glóbulos vermelhos (eritrocitose)",
      "Alterações no ferro e ferritina",
    ],
  },
  {
    title: "Coagulação e trombose",
    icon: "coagulacao",
    items: ["Distúrbios de sangramento", "Tromboses", "Trombofilias"],
  },
  {
    title: "Onco-hematologia",
    icon: "onco",
    items: ["Leucemias", "Linfomas", "Mieloma múltiplo", "Aumento de linfonodos (ínguas)"],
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

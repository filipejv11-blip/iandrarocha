export const SITE_CONFIG = {
  name: "Iandra Rocha | Advocacia & Consultoria Jurídica",
  shortName: "Iandra Rocha Advocacia",
  lawyerName: "Iandra Diniz Rocha",
  oab: "OAB/PB 34.774",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.iandrarocha.adv.br",
  description:
    "Advocacia ética e contemporânea em Direito de Família, Civil, Consumidor, Previdenciário, Trabalhista e Consultoria Jurídica. Atendimento em João Pessoa e online para todo o Brasil.",
  whatsappDigits: "5583987633502",
  phoneDisplay: "(83) 98763-3502",
  phoneSchema: "+55-83-98763-3502",
  instagramHandle: "@adv.iandrarocha",
  instagramUrl: "https://www.instagram.com/adv.iandrarocha",
  city: "João Pessoa",
  state: "PB",
  locationDisplay: "João Pessoa - PB",
} as const;

export const WHATSAPP_FLOAT_MESSAGE =
  "Olá, vim pelo site e gostaria de orientação jurídica.";

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappDigits}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildContactFormMessage(data: {
  name: string;
  subject: string;
  message: string;
}): string {
  return `Olá, Dra. Iandra. Meu nome é *${data.name.trim()}*.\n\n*Assunto:* ${data.subject.trim()}\n\n*Mensagem:* ${data.message.trim()}`;
}

export interface PracticeArea {
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  iconKey: "user" | "scale" | "shield" | "award" | "briefcase" | "book";
  highlighted?: boolean;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: "01",
    title: "Direito de Família",
    description:
      "Divórcio, guarda, pensão alimentícia, inventário e partilha de bens, com orientação próxima e discreta para decisões familiares.",
    ctaLabel: "Dúvidas sobre divórcio e guarda",
    whatsappMessage:
      "Olá, Dra. Iandra. Vim pelo site e gostaria de tirar uma dúvida sobre Direito de Família (divórcio, guarda ou inventário).",
    iconKey: "user",
  },
  {
    number: "02",
    title: "Direito Civil",
    description:
      "Obrigações civis, cobranças, responsabilidade civil e ações indenizatórias para defender seus direitos e seu patrimônio.",
    ctaLabel: "Falar sobre direito civil",
    whatsappMessage:
      "Olá, Dra. Iandra. Vim pelo site e gostaria de conversar sobre uma questão de Direito Civil.",
    iconKey: "scale",
  },
  {
    number: "03",
    title: "Direito do Consumidor",
    description:
      "Defesa contra cobranças abusivas, negativação indevida, falhas na prestação de serviços e pedidos de reparação civil.",
    ctaLabel: "Tratar de cobrança ou negativação",
    whatsappMessage:
      "Olá, Dra. Iandra. Vim pelo site e gostaria de esclarecer uma dúvida sobre Direito do Consumidor (cobrança ou negativação indevida).",
    iconKey: "shield",
  },
  {
    number: "04",
    title: "Direito Previdenciário",
    description:
      "Requerimento e revisão de aposentadorias, pensões e benefícios por incapacidade no INSS, na via administrativa ou judicial.",
    ctaLabel: "Esclarecer dúvida sobre INSS",
    whatsappMessage:
      "Olá, Dra. Iandra. Vim pelo site e gostaria de esclarecer uma dúvida sobre Direito Previdenciário e INSS.",
    iconKey: "award",
  },
  {
    number: "05",
    title: "Direito Trabalhista",
    description:
      "Atuação em verbas rescisórias, horas extras, reconhecimento de vínculo e situações de assédio na relação de trabalho.",
    ctaLabel: "Consultar sobre direito trabalhista",
    whatsappMessage:
      "Olá, Dra. Iandra. Vim pelo site e gostaria de tirar uma dúvida sobre Direito Trabalhista.",
    iconKey: "briefcase",
  },
  {
    number: "06",
    title: "Consultoria Jurídica",
    subtitle: "Contínua · PF e PJ",
    description:
      "Assessoria jurídica recorrente para pessoas físicas e empresas, com orientação preventiva no dia a dia e apoio em decisões.",
    ctaLabel: "Solicitar assessoria contínua",
    whatsappMessage:
      "Olá, Dra. Iandra. Vim pelo site e gostaria de informações sobre consultoria jurídica contínua para pessoa física ou empresa.",
    iconKey: "book",
    highlighted: true,
  },
];

export const CONTACT_SUBJECT_OPTIONS: string[] = [
  ...PRACTICE_AREAS.map((area) => area.title),
  "Análise e Revisão de Contratos",
  "Outro assunto",
];

export interface FirstStepItem {
  step: string;
  title: string;
  description: string;
}

export const FIRST_ATTENDANCE_STEPS: FirstStepItem[] = [
  {
    step: "01",
    title: "Você entra em contato",
    description:
      "Envie uma mensagem pelo WhatsApp ou pelo formulário relatando brevemente a sua situação e o assunto principal.",
  },
  {
    step: "02",
    title: "Análise inicial do caso",
    description:
      "Agendamos uma conversa para ouvir o relato completo, esclarecer dúvidas iniciais e conferir os documentos disponíveis.",
  },
  {
    step: "03",
    title: "Orientação sobre os próximos passos",
    description:
      "Você recebe uma explicação clara sobre os caminhos jurídicos cabíveis, as etapas envolvidas e as condições de acompanhamento.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "atendimento-online-nacional",
    question: "Como funciona o atendimento online no Brasil e no exterior?",
    answer:
      "Embora a sede fique em João Pessoa (PB), o processo judicial eletrônico e as videochamadas agendadas permitem atender clientes em todo o Brasil e brasileiros residentes no exterior. O envio de documentos e o acompanhamento ocorrem de forma digital, com a mesma atenção e sigilo do atendimento presencial.",
  },
  {
    id: "documentos-necessarios",
    question: "Quais documentos devo separar para a primeira conversa?",
    answer:
      "Em geral, um documento de identificação e os registros relacionados à situação já ajudam na compreensão inicial, como contratos, comprovantes, notificações, carteira de trabalho, extratos ou decisões anteriores. Caso ainda não tenha tudo reunido, orientamos durante o atendimento o que será necessário.",
  },
  {
    id: "sigilo-profissional",
    question: "As informações compartilhadas no contato são sigilosas?",
    answer:
      "Sim. Todo relato, documento ou dado compartilhado está protegido pelo sigilo profissional previsto no Estatuto da Advocacia e no Código de Ética da OAB, além de ser utilizado exclusivamente para a finalidade de atendimento jurídico, conforme a LGPD.",
  },
  {
    id: "primeira-conversa",
    question: "Como funciona a primeira conversa e os honorários?",
    answer:
      "No primeiro contato, você apresenta um resumo da demanda para definirmos o melhor formato de atendimento. Na conversa inicial, analisamos a situação com calma e esclarecemos eventuais dúvidas sobre consulta, proposta de honorários e possibilidades de atuação, sempre em conformidade com a tabela da OAB.",
  },
];

export function buildLegalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phoneSchema,
    image: `${SITE_CONFIG.url}/foto-citacao.webp`,
    logo: `${SITE_CONFIG.url}/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.state,
      addressCountry: "BR",
    },
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    sameAs: [SITE_CONFIG.instagramUrl],
    serviceType: PRACTICE_AREAS.map((area) => area.title),
  };
}

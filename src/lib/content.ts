export const WHATSAPP_NUMBER = "5516996384501";
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Quero%20falar%20com%20um%20especialista%20da%20Tr%C3%ADader.`;
export const EMAIL = "contato@triader.com.br";
export const PHONE = "(16) 99638-4501";

export const nav = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

/* ------------------------------------------------------------------ */
/* Serviços                                                            */
/* ------------------------------------------------------------------ */

export type Project = { name: string; category: string; text: string; url?: string };

export type Service = {
  id: "wordpress" | "sites" | "sistemas";
  slug: string;
  tag: string;
  title: string;
  text: string;
  menu: string;
  bullets: string[];
  hero: { title: string; highlight: string; lead: string };
  intro: string;
  benefits: string[];
  differentials: { title: string; text: string }[];
  portfolio: { title: string; text: string; items: Project[] };
};

export const services: Service[] = [
  {
    id: "wordpress",
    slug: "suporte-wordpress",
    tag: "Suporte WordPress",
    title: "Seu site sempre no ar.",
    text: "Manutenção, atualizações e correções rápidas para o seu site funcionar sem dor de cabeça.",
    menu: "Manutenção, backup e segurança",
    bullets: ["Manutenção e backup", "Otimização de performance", "Segurança e atualizações"],
    hero: {
      title: "Deixe seu site nas mãos de",
      highlight: "especialistas.",
      lead: "Suporte rápido, seguro e humanizado para você focar no que realmente importa: o seu negócio.",
    },
    intro:
      "Cuidamos de tudo o que mantém um site WordPress profissional rodando: atualizações, backups, segurança, monitoramento e performance. Quando algo quebra, você fala com gente que entende, não com um robô.",
    benefits: [
      "Plugins, temas e core sempre atualizados com segurança",
      "Correções emergenciais: site fora do ar ou tela branca",
      "Backup diário e restauração com 1 clique",
      "Firewall, anti-malware e blindagem contra invasões",
      "Monitoramento 24/7, avisamos antes do seu cliente perceber",
      "Cache, imagens, banco e Core Web Vitals afinados",
    ],
    differentials: [
      { title: "Atendimento humano", text: "Sem chatbot. Você fala com gente que entende." },
      { title: "Resposta rápida", text: "Tempo médio de resposta abaixo de 30 minutos." },
      { title: "Especialistas em WordPress", text: "Time dedicado, com experiência comprovada de mercado." },
    ],
    portfolio: {
      title: "Sites que cuidamos todos os dias.",
      text: "Do design à manutenção contínua, para clientes de diferentes segmentos.",
      items: [
        { name: "Safest", category: "Seguros para eventos", text: "Site institucional com manutenção contínua.", url: "https://safestbr.com.br/" },
        { name: "Tracking Trade", category: "Inteligência de dados", text: "Plataforma de acompanhamento de operações.", url: "https://trackingtrade.com.br/" },
        { name: "Tríplos Tecnologia", category: "ERP / Software", text: "Site institucional com foco em conversão.", url: "https://triplos.com.br/" },
        { name: "Betim Futebol", category: "Esporte / Clube", text: "Site do clube com identidade do time.", url: "https://betimfutebol.com.br/" },
        { name: "WeCheck", category: "SaaS", text: "Landing page do aplicativo de checklists.", url: "https://wecheckapp.com.br/" },
        { name: "VPlan Seguros", category: "Site institucional", text: "Corretora de seguros com foco em leads.", url: "https://vplanseguros.com.br/" },
      ],
    },
  },
  {
    id: "sites",
    slug: "desenvolvimento-sites",
    tag: "Desenvolvimento de sites",
    title: "Sites que geram resultado.",
    text: "Projetos rápidos, bem estruturados e prontos para atrair, converter e crescer com você.",
    menu: "Institucionais, landing pages e e-commerce",
    bullets: ["Sites institucionais", "Landing pages", "E-commerce e WooCommerce"],
    hero: {
      title: "Sites que convertem e",
      highlight: "impressionam.",
      lead: "Design moderno, performance impecável e foco em resultado, para sua marca brilhar online.",
    },
    intro:
      "Desenhamos e desenvolvemos sites institucionais, landing pages e lojas virtuais com identidade própria, foco em conversão e performance que ranqueia. Cada projeto é estruturado para gerar leads e fortalecer a autoridade da sua marca.",
    benefits: [
      "Design moderno alinhado à sua identidade",
      "Performance e SEO técnico de ponta",
      "Acessibilidade e responsividade total",
      "Estrutura voltada para conversão",
      "Integrações com CRM, analytics e automações",
      "Painel fácil para você editar conteúdo",
    ],
    differentials: [
      { title: "Foco em resultado", text: "Site não é vitrine, é máquina de gerar oportunidades." },
      { title: "Velocidade real", text: "Otimizado para Core Web Vitals e ranqueamento." },
      { title: "Entrega previsível", text: "Cronograma claro, comunicação contínua, zero surpresa." },
    ],
    portfolio: {
      title: "Sites que já estão no ar.",
      text: "Uma amostra dos projetos que entregamos para clientes de diferentes segmentos.",
      items: [
        { name: "Safest BR", category: "Segurança", text: "Site institucional para empresa de soluções em segurança.", url: "https://safestbr.com.br/" },
        { name: "Tracking Trade", category: "Mercado financeiro", text: "Plataforma de acompanhamento e análise de operações de trading.", url: "https://trackingtrade.com.br/" },
        { name: "Triplos", category: "Tecnologia", text: "Site institucional com identidade moderna e foco em conversão.", url: "https://triplos.com.br/" },
        { name: "SpinPrice", category: "E-commerce", text: "Plataforma de comparação e monitoramento de preços online.", url: "https://spinprice.com.br/" },
        { name: "WeCheck App", category: "Tecnologia", text: "Landing page para aplicativo de verificação e checklists digitais.", url: "https://wecheckapp.com.br/" },
        { name: "GTPlan", category: "Indústria", text: "Site institucional para empresa de planejamento industrial.", url: "https://www.gtplan.com.br/" },
        { name: "Via Direta — Seguro Auto", category: "Seguros", text: "Landing page de alta conversão para seguro auto.", url: "https://viadiretaseguros.com.br/seguro-auto-lp/" },
        { name: "Via Direta — Soluções Financeiras", category: "Financeiro", text: "Landing page para soluções financeiras com captação de leads.", url: "https://viadiretaseguros.com.br/solucoes-financeiras-lp/" },
        { name: "VPlan Seguros", category: "Seguros", text: "Site institucional para corretora de seguros.", url: "https://vplanseguros.com.br/" },
        { name: "Betim Futebol", category: "Esportes", text: "Site institucional do Betim Futebol Clube.", url: "https://betimfutebol.com.br/" },
        { name: "Abra Cadabra", category: "E-commerce", text: "Loja virtual de cereal proteico com identidade vibrante.", url: "https://abracadabraland.com.br/" },
        { name: "Essenne", category: "E-commerce", text: "E-commerce de Super Alho Negro com design sofisticado.", url: "https://essenne.triader.com.br/" },
        { name: "OneTrade", category: "Trade marketing", text: "Site institucional para aplicativo de gestão.", url: "https://onetrade.com.br/" },
        { name: "Luminem", category: "Eventos", text: "Site para produtora de eventos e shows em São Paulo.", url: "https://luminem.com.br/" },
        { name: "CCS Advocacia Digital", category: "Jurídico", text: "Site institucional para escritório de advocacia.", url: "https://ccsadvdigital.com.br/" },
      ],
    },
  },
  {
    id: "sistemas",
    slug: "sistemas-web",
    tag: "Sistemas web",
    title: "Tecnologia sob medida.",
    text: "Sistemas personalizados que automatizam processos e dão escala real ao seu negócio.",
    menu: "Sistemas internos, painéis e integrações",
    bullets: ["Sistemas internos", "Painéis administrativos", "Integrações e APIs"],
    hero: {
      title: "Sistemas que escalam",
      highlight: "com você.",
      lead: "Software sob medida, integrado e fácil de manter, para automatizar o que importa e crescer sem fricção.",
    },
    intro:
      "Construímos sistemas web sob medida para empresas que precisam ir além das ferramentas prontas. Painéis administrativos, fluxos internos, integrações com APIs e plataformas customizadas, tudo desenhado para reduzir trabalho manual e ganhar escala.",
    benefits: [
      "Levantamento de requisitos com profundidade",
      "Arquitetura preparada para escalar",
      "Painéis administrativos sob medida",
      "Integrações com APIs e ERPs",
      "Automação de processos internos",
      "Manutenção e evolução contínuas",
    ],
    differentials: [
      { title: "Engenharia sólida", text: "Código limpo, testado e fácil de evoluir no futuro." },
      { title: "Parceria de longo prazo", text: "Estamos com você antes, durante e depois do go-live." },
      { title: "Foco em ROI", text: "Cada feature pensada para gerar economia ou receita." },
    ],
    portfolio: {
      title: "Sistemas que rodam todo dia.",
      text: "Plataformas sob medida que automatizam operações reais em universidades, prefeituras e empresas.",
      items: [
        { name: "Jackson by Safest", category: "Seguros / Plataforma", text: "Integra canais de venda, seguradoras, produtos e transações em uma única operação." },
        { name: "Cuidado Híbrido", category: "Saúde / FAPESP", text: "Plataforma web e app de biotelemetria e teletriagem para gestantes em situação de risco." },
        { name: "iLOGIX — Ekan", category: "Compras públicas", text: "Funcionalidades e suporte ao software de planejamento e gestão de compras públicas." },
        { name: "Xeduca — InfoTis", category: "Educação / VR", text: "Qualificação e avaliação contínua via realidade virtual. Apoio PIPE/FAPESP." },
        { name: "CEU — Gestão de Alunos", category: "Educação pública", text: "Controle de alunos, turmas e carteirinhas no CEU Vila Curuçá." },
        { name: "ERPós", category: "Pós-graduação", text: "Gestão de inscrições, matrículas e defesas. Em uso na UFSCar e UNICAMP." },
        { name: "PROPG / UFSCar", category: "Pesquisa e bolsas", text: "Processos seletivos e oferta de bolsas, com inscrições internacionais." },
        { name: "LCE / UFSCar", category: "Laboratório", text: "Agendamento de equipamentos multiusuário, controle financeiro e de amostras." },
        { name: "EUF — IFSC/USP", category: "Processos seletivos", text: "Sistema multilíngue do exame unificado de física, com USP, Unicamp e Unesp." },
        { name: "Super Lojas", category: "E-commerce SaaS", text: "Criação de lojas virtuais por assinatura, com modelos prontos e pagamentos." },
        { name: "Super Gestão", category: "ERP online", text: "Estoque, notas, vendas, compras, relatórios e acesso mobile." },
        { name: "SPM — Tecumseh", category: "Indústria", text: "Processo de manufatura integrado ao ERP Oracle, com relatórios específicos." },
        { name: "Prefeitura de São Carlos", category: "Setor público", text: "Controle de ocorrências de violência contra a mulher, integrando Delegacia, Santa Casa e Prefeitura." },
        { name: "SGE — Cultura Inglesa", category: "Gestão escolar", text: "Matrículas, turmas, financeiro, boletos e remessas bancárias." },
      ],
    },
  },
];

export const serviceBySlug = (slug?: string) => services.find((s) => s.slug === slug);

/* Planos do suporte WordPress */
export const plans = [
  {
    name: "Essencial",
    text: "Para sites institucionais que precisam de manutenção tranquila.",
    price: "R$ 97",
    period: "/mês",
    items: ["Atualizações mensais", "Backup semanal", "Monitoramento de uptime", "Suporte por e-mail", "1 demanda pequena/mês"],
    cta: "Começar agora",
  },
  {
    name: "Profissional",
    text: "Para empresas que dependem do site funcionando todos os dias.",
    price: "R$ 147",
    period: "/mês",
    featured: true,
    items: [
      "Atualizações quinzenais",
      "Backup diário automático",
      "Monitoramento 24/7",
      "Suporte prioritário por WhatsApp",
      "Segurança avançada + firewall",
      "Otimização de performance",
      "Demandas ilimitadas",
    ],
    cta: "Quero esse plano",
  },
  {
    name: "Premium",
    text: "Para e-commerces e portais que não podem parar.",
    price: "Sob consulta",
    period: "",
    items: ["Tudo do plano Profissional", "SLA de resposta < 30 min", "Especialista dedicado", "Relatórios de acessos mensais"],
    cta: "Falar com especialista",
  },
];

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const problems = [
  { code: "503", text: "Site fora do ar" },
  { code: "TTFB", text: "Lentidão e tempo de carregamento alto" },
  { code: "500", text: "Erros inesperados em produção" },
  { code: "NULL", text: "Falta de suporte quando você mais precisa" },
  { code: "v1.0", text: "Sistemas que não evoluem com o negócio" },
];

export const differentials = [
  {
    title: "Parceria de verdade",
    usual: "Você abre um chamado, cai num atendimento genérico e repete o problema para cada pessoa nova.",
    text: "Atendimento humano, direto e sem burocracia. Você fala com quem decide e executa.",
  },
  {
    title: "Foco em resultado",
    usual: "O site é entregue bonito, mas ninguém confere se ele traz contatos ou vendas.",
    text: "Cada entrega é pensada para gerar impacto real no seu negócio, não só código bonito.",
  },
  {
    title: "Experiência prática",
    usual: "Uma equipe que aprende no seu projeto e descobre os problemas junto com você.",
    text: "Mais de 16 anos resolvendo desafios reais, de pequenos sites a sistemas complexos.",
  },
  {
    title: "Acompanhamento contínuo",
    usual: "Depois da entrega, a agência some e cada ajuste vira um orçamento novo.",
    text: "Não desaparecemos depois da entrega. Seguimos próximos para evoluir junto com você.",
  },
];

export const clients = [
  "Direct Light", "USP", "UFSCar", "Ekan", "Like Leads", "CEU", "Super Empresa",
  "PDVBox", "Tracking Trade", "IGS", "Casale", "WVB Labs", "Lide Unidade", "Xeduca",
];

export const testimonials = [
  {
    quote:
      "Trabalhamos com a Tríader há mais de 5 anos e durante esse período tivemos uma ótima experiência com toda equipe e atendimento, desde a criação e manutenção do site até os e-mails corporativos. Só posso agradecer por todo cuidado e profissionalismo dedicado à minha empresa.",
    pull: "Trabalhamos com a Tríader há mais de 5 anos",
    name: "Luis Galli",
    company: "Direct Light",
  },
  {
    quote:
      "Procurava por uma empresa de web design para o site da minha empresa de eventos em Berlim. Foram pacientes, criativos e conseguiram um afinamento perfeito entre empresa e cliente. Meu site agora é muito elogiado. Recomendo o trabalho da Tríader sem hesitar.",
    pull: "Meu site agora é muito elogiado.",
    name: "Mariestela Pimentel Alves",
    company: "Areas Berlin",
  },
  {
    quote:
      "A Tríader é essencial para os projetos desenvolvidos pela Like Leads. Criatividade, profissionalismo e entregas rápidas e bem feitas. Estamos muito felizes em tê-los como parceiros.",
    pull: "A Tríader é essencial para os projetos desenvolvidos pela Like Leads.",
    name: "Fábio Ventura",
    role: "Diretor executivo",
    company: "Like Leads",
  },
  {
    quote:
      "A Tríader me deu a solução perfeita, funcional, rápida e objetiva. Sem contar com o suporte, presente a todo momento. Atendeu todas e mais algumas das minhas expectativas.",
    pull: "Atendeu todas e mais algumas das minhas expectativas.",
    name: "Rodrigo Viana",
    company: "Blog do Rodrigo Viana",
  },
];

/* ------------------------------------------------------------------ */
/* Sobre                                                               */
/* ------------------------------------------------------------------ */

export const values = [
  { title: "Parceria", text: "Tratamos cada cliente como extensão do nosso time. Sua meta é a nossa." },
  { title: "Transparência", text: "Comunicação clara, prazos honestos e zero letras miúdas." },
  { title: "Agilidade", text: "Resposta rápida e entrega previsível, sem deixar você no escuro." },
  { title: "Resultado", text: "Cada decisão técnica é guiada por impacto real no seu negócio." },
];

export const process = [
  { title: "Descoberta", text: "Conversamos para entender seu cenário, suas dores e suas metas. Sem suposições." },
  { title: "Proposta sob medida", text: "Apresentamos um caminho claro: escopo, prazo, investimento e o que está incluso." },
  { title: "Execução próxima", text: "Entregas frequentes, comunicação contínua e ajustes ao longo do caminho." },
  { title: "Acompanhamento", text: "Depois do go-live, seguimos junto. Tecnologia que evolui com o seu negócio." },
];

export const team = [
  { name: "Roni Duran", role: "CEO" },
  { name: "Ivan Júnior", role: "Diretor de Desenvolvimento" },
  { name: "Kesly Karollyn", role: "Marketing" },
  { name: "Bruno Duran", role: "Social Media" },
];

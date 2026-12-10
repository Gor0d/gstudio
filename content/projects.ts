export type Stage = "estudo" | "prototipo" | "piloto" | "producao" | "contratado" | "desenvolvimento" | "entregue" | "produto-proprio" | "conceito";

export const stageLabels: Record<Stage, string> = {
  estudo: "Estudo",
  prototipo: "Protótipo funcional",
  piloto: "Piloto",
  producao: "Em produção",
  contratado: "Projeto contratado",
  desenvolvimento: "Em desenvolvimento",
  entregue: "Entregue",
  "produto-proprio": "Produto próprio",
  conceito: "Demonstração conceitual",
};

export type Authorization = "authorized" | "pending";

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  stage: Stage;
  evidence?: string;
  categories: string[];
  capabilities: string[];
  features?: string[];
  stack: string[];
  accent: string;
  visual: "dashboard" | "report" | "workflow" | "modules" | "finance" | "image" | "tap";
  /** Divisão comercial ligada ao projeto, quando houver (Tap, Configurator ou Digital). */
  division?: "tap" | "configurator" | "digital";
  /** false esconde o projeto de listas, páginas e sitemap. Padrão: público. */
  publicVisible?: boolean;
  /** Autorização para divulgar a marca, imagens e demonstração. Padrão: authorized. */
  authorization?: Authorization;
  /** URL de demonstração. Só é exibida se o projeto for público e autorizado. */
  demoUrl?: string;
  image?: string;
  imageAlt?: string;
  /** Mantém a arte de capa em quadro 2,1:1 no desktop e 16:9 no mobile. */
  imageFit?: "artwork";
  screenshots?: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  featured?: boolean;
  caution?: string;
};

export const projects: Project[] = [
  {
    slug: "gorod-tap",
    stage: "produto-proprio",
    division: "tap",
    title: "Gorod Tap",
    eyebrow: "Produto próprio · NFC e QR Code",
    summary: "Displays, cartões e identificadores para pets que levam a um link com um toque ou pela câmera.",
    problem: "Digitar um endereço ou procurar um perfil no celular cria atrito na hora de abrir um cardápio, salvar um contato ou encontrar as informações de um pet.",
    solution: "Peças físicas personalizadas com NFC para celulares compatíveis e QR Code, conforme o modelo, apontando para o destino escolhido.",
    result: "Linha própria com catálogo público e orçamento sob consulta.",
    categories: ["Produtos"],
    capabilities: ["NFC", "QR Code", "Design de produto"],
    features: ["Displays de balcão", "Cartões de visita inteligentes", "Identificadores para pets"],
    stack: ["NFC", "QR Code"],
    accent: "#B8FF67",
    visual: "image",
    image: "/images/projects/gorod-tap.webp",
    imageFit: "artwork",
    imageAlt: "Ilustração de cartão NFC, display de acrílico e tag pet ao lado de um celular",
    featured: true,
    caution: "Capa ilustrativa. Materiais e acabamento variam conforme o modelo.",
  },
  {
    slug: "gorod-configurator",
    stage: "desenvolvimento",
    division: "configurator",
    title: "Gorod Configurator",
    eyebrow: "Produto próprio · Personalização em 3D",
    summary: "Um configurador 3D para personalizar garrafas, canetas e brindes e conferir em realidade aumentada as medidas de produtos grandes antes da compra.",
    problem: "Quem encomenda uma gravação precisa entender como a arte se encaixa na superfície do produto, e quem compra uma geladeira, um armário ou uma cama precisa saber se ela cabe no ambiente.",
    solution: "Uma visualização no navegador para girar o produto, aproximar o modelo e pré-visualizar a personalização, com uma prova de medidas em realidade aumentada para produtos volumosos.",
    result: "Personalização demonstrada em protótipo de garrafas. A versão genérica e a prova de medidas em realidade aumentada estão em desenvolvimento e ainda não foram publicadas.",
    categories: ["Produtos", "Web"],
    capabilities: ["Visualização 3D", "Personalização de produto", "Prévia de gravação", "Realidade aumentada"],
    accent: "#B8FF67",
    stack: [],
    visual: "image",
    image: "/images/projects/gorod-configurator.webp",
    imageFit: "artwork",
    imageAlt: "Ilustração de garrafa térmica com gravação, malha 3D e arte planificada",
    featured: true,
    caution: "Capa conceitual e genérica. Não é foto de cliente nem captura de uma interface.",
  },
  {
    slug: "gorod-mesa-ar",
    stage: "prototipo",
    title: "Gorod Mesa AR",
    eyebrow: "Produto próprio · Realidade aumentada para gastronomia",
    summary: "O cliente vê a porção em tamanho real em cima da mesa, pelo celular, e descobre para quantas pessoas ela serve antes de pedir.",
    problem: "No cardápio, \"serve 2 pessoas\" e uma foto não mostram o tamanho real do prato. O cliente pede demais, pede de menos ou pergunta ao garçom.",
    solution: "Um cardápio em 3D que abre a realidade aumentada no celular e coloca os pratos em escala real sobre a mesa. O cliente informa quantas pessoas estão na mesa e vê se o pedido falta, está na medida ou sobra. Os pratos são escaneados por fotogrametria a partir de fotos dos pratos reais.",
    result: "Protótipo funcional em laboratório, sem cliente contratado. Os modelos fotorrealistas exibidos são escaneamentos de domínio público usados em teste; os pratos de cada restaurante serão escaneados na casa.",
    features: ["Pratos em tamanho real sobre a mesa", "Montagem da mesa com vários pratos e bebidas", "Cálculo de quantas pessoas o pedido serve", "Modelos fotorrealistas por fotogrametria", "Android (WebXR) e iPhone (AR Quick Look), sem instalar app", "Pode ser ligado ao display NFC da mesa"],
    categories: ["Produtos", "Web"],
    capabilities: ["Realidade aumentada", "Fotogrametria", "Cardápio 3D"],
    stack: ["Next.js", "Three.js", "WebXR", "model-viewer"],
    accent: "#B8FF67",
    visual: "image",
    image: "/images/projects/gorod-mesa-ar.webp",
    imageFit: "artwork",
    imageAlt: "Bolo de cenoura, bolo de chocolate com morango e duas canecas de chopp em 3D, em tamanho real",
    screenshots: [
      { src: "/images/projects/screenshots/gorod-mesa-ar-bolo.webp", alt: "Bolo de cenoura escaneado no visualizador 3D do Gorod Mesa AR", caption: "Prato escaneado por fotogrametria, em escala real" },
      { src: "/images/projects/screenshots/gorod-mesa-ar-mesa.webp", alt: "Mesa montada com picanha na tábua, bolo e chopp no Gorod Mesa AR", caption: "Mesa montada: o pedido aparece inteiro, no tamanho que ocupa" },
    ],
    featured: true,
    caution: "Protótipo de laboratório. Os bolos e a tábua são escaneamentos de domínio público (Poly Haven, CC0); os demais itens ainda são modelos simplificados.",
  },
  {
    slug: "gorod-hunter",
    stage: "prototipo",
    title: "Gorod Hunter",
    eyebrow: "Projeto interno · Pesquisa de segurança autorizada",
    summary: "Bancada local para organizar escopos autorizados, documentação de pesquisa e revisão humana.",
    problem: "Uma pesquisa de segurança precisa manter limites claros e preservar o histórico das decisões e evidências.",
    solution: "Um ambiente local que reúne escopo, diário de pesquisa, revisão de registros e acompanhamento de relatórios.",
    result: "Protótipo interno. A apresentação não inclui dados de terceiros ou resultados de pesquisas reais.",
    categories: ["Sistemas"],
    capabilities: ["Gestão de escopo", "Documentação", "Revisão humana"],
    stack: ["React", "FastAPI", "PostgreSQL", "Docker Compose"],
    accent: "#B8FF67",
    visual: "image",
    image: "/images/projects/gorod-hunter.webp",
    imageFit: "artwork",
    imageAlt: "Ilustração de uma estação de trabalho com painel fictício de segurança, mini-PC e cadeado",
    featured: true,
    caution: "Capa ilustrativa com interface e dados fictícios, não uma captura do sistema.",
  },
  {
    slug: "gorod-studio-institucional",
    stage: "producao",
    division: "digital",
    title: "Gorod Studio · Site institucional",
    eyebrow: "Projeto próprio · Site institucional",
    summary: "Site do estúdio de Belém que reúne o catálogo, os serviços, o portfólio e o contato comercial.",
    problem: "Quem chega ao estúdio precisa entender o que oferecemos, ver projetos e encontrar um caminho para pedir orçamento.",
    solution: "Um site responsivo com páginas de produtos e serviços, fichas de projeto e um formulário de contato comercial.",
    result: "Site publicado com catálogo, portfólio e contato disponíveis. Sem métricas comerciais divulgadas.",
    categories: ["Web"],
    capabilities: ["Site institucional", "Catálogo digital", "Portfólio de projetos"],
    stack: ["Next.js", "React", "TypeScript"],
    accent: "#B8FF67",
    visual: "image",
    image: "/og.png",
    imageAlt: "Arte institucional da Gorod Studio usada no compartilhamento do site",
  },
  {
    slug: "villa-takuara",
    stage: "contratado",
    division: "tap",
    authorization: "pending",
    title: "Villa Takuara Gastronomia",
    eyebrow: "Gorod Tap · Projeto contratado",
    summary: "Três displays inteligentes personalizados, com formato exclusivo e identidade visual própria.",
    problem: "Um restaurante quer transformar o atendimento em avaliações no Google e em seguidores no Instagram, com um objeto que combine com o ambiente.",
    solution: "Displays com formato exclusivo de folha e arte própria. O NFC leva às avaliações do Google, e o QR Code abre o Instagram. Inclui apoio na configuração do Perfil da Empresa no Google.",
    result: "Pedido comercial fechado. A entrega ainda não foi confirmada e não há resultados medidos para divulgar.",
    features: ["Três displays personalizados", "Formato exclusivo de folha", "NFC para avaliações do Google", "QR Code para o Instagram", "Apoio na configuração do Perfil da Empresa no Google"],
    categories: ["Produtos"],
    capabilities: ["NFC", "QR Code", "Design de produto"],
    stack: ["NFC", "QR Code"],
    accent: "#B8FF67",
    visual: "tap",
    caution: "Fotografias reais serão publicadas após a fabricação e a autorização para divulgação. Sem resultados de avaliações ou vendas.",
  },
  {
    slug: "bufalo-experience",
    stage: "prototipo",
    division: "configurator",
    publicVisible: false,
    authorization: "pending",
    demoUrl: "https://bufalo-growler.vercel.app/",
    title: "Búfalo Experience",
    eyebrow: "Gorod Configurator · Protótipo funcional",
    summary: "Protótipo de configurador 3D de garrafas personalizadas.",
    problem: "Quem compra um produto personalizado precisa ver o resultado antes de pedir.",
    solution: "Visualização tridimensional com rotação, zoom e personalização nominal, que originou o Gorod Configurator genérico.",
    result: "Protótipo desenvolvido, sem contratação confirmada.",
    features: ["Visualização tridimensional", "Rotação e zoom", "Personalização nominal"],
    categories: ["Produtos"],
    capabilities: ["3D", "Personalização"],
    stack: [],
    accent: "#B8FF67",
    visual: "tap",
    caution: "Oculto até haver autorização para publicar a marca e a demonstração de terceiros. Não é um cliente contratado.",
  },
  {
    slug: "fisiohub",
    stage: "piloto",
    title: "MaisFisio HUB / FisioHUB",
    features: ["Indicadores e dashboards assistenciais", "Escalas clínicas automatizadas", "Gestão de unidades e visão consolidada", "Relatórios e metas", "Auditoria e importação de históricos", "Acesso por convite e isolamento por instituição"],
    eyebrow: "Uso interno · Saúde e operação",
    summary: "Sistema web multiunidade para indicadores assistenciais de fisioterapia, no lugar da coleta manual em planilhas.",
    problem: "Os indicadores assistenciais eram coletados manualmente em planilhas, sem padronização de equipes e setores entre as unidades.",
    solution: "Um PWA multiunidade com cálculo de escalas clínicas, dashboards por unidade, visão consolidada, metas, relatórios, auditoria e isolamento de dados por linha.",
    result: "Demonstra a arquitetura multiunidade e o fluxo de coleta, cálculo e visualização de indicadores. Sem métricas de uso divulgadas.",
    categories: ["Sistemas", "Dados"],
    capabilities: ["Multiunidade", "Escalas clínicas", "Auditoria"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Recharts", "PWA"],
    caution: "Ferramenta de uso interno, com acesso por convite. Nome da organização, unidades e dados foram omitidos.",
    accent: "#b8d66d",
    visual: "dashboard",
    featured: true,
    evidence: "Baseado na documentação do MaisFisio HUB: aplicação interna por convite. O estágio é apresentado de forma conservadora, sem afirmar contratação comercial ou escala de implantação.",
  },
  {
    slug: "honormed",
    stage: "piloto",
    title: "HonorMed",
    features: ["Registro de consultas por quantidade", "Produção por instituição e convênio", "Previsão de honorários e recebimentos parciais", "Controle de produção de laudos radiológicos", "Indicadores e importação CSV/XLSX"],
    eyebrow: "Saúde · Controle de honorários",
    summary: "Controle de consultas, produção de laudos radiológicos e recebimento de honorários por instituição.",
    problem: "Médicos registram atendimentos e laudos antes de saber o valor do honorário e precisam acompanhar o que foi produzido, o que é esperado e o que foi recebido, por local e convênio.",
    solution: "Um piloto web (PWA) com registro por quantidade, saldos calculados em SQL, isolamento por médico, controle de produção de laudos por modalidade e instituição e importação de CSV/XLSX com limites.",
    result: "Demonstra um fluxo de controle financeiro individual com isolamento de dados por usuário. Sem clientes pagantes e sem métricas de uso divulgadas.",
    categories: ["Sistemas", "Dados"],
    capabilities: ["PWA", "Row-level security", "Importação CSV/XLSX"],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Cloudflare Workers", "Vitest", "Playwright"],
    accent: "#8fd0a8",
    visual: "finance",
    featured: false,
    evidence: "O README documenta um piloto publicado, com autenticação e API reais. A demonstração usa dados fictícios e a cobrança permanece inativa.",
    caution: "Controla a produção de laudos; não emite laudos e não armazena texto clínico, imagens ou identificação de pacientes. Sem integração hospitalar incluída. Sem capturas com dados reais.",
  },
  {
    slug: "vetwave",
    stage: "piloto",
    title: "VetWave",
    features: ["Cadastro de animais", "Templates e editor de laudos", "Anexos de imagens", "Imagem de assinatura do responsável", "PDF via impressão do navegador"],
    eyebrow: "Produto vertical · Laudos",
    summary: "Emissão de laudos veterinários com templates, imagens, assinatura e exportação profissional.",
    problem: "Criar laudos repetitivos sem padronização consome tempo e torna difícil manter histórico, imagens e identidade documental.",
    solution: "Uma plataforma para cadastrar animais, compor laudos a partir de templates editáveis, anexar imagens, assinar e gerar PDFs.",
    result: "Demonstra o fluxo de elaboração e entrega de laudos em um produto vertical, com dados isolados por usuário. Sem métricas de uso divulgadas.",
    categories: ["Sistemas"],
    capabilities: ["Documentos", "Templates", "Storage"],
    stack: ["React 19", "TanStack", "TypeScript", "Tiptap", "Supabase", "Cloudflare Workers"],
    accent: "#7dd3c7",
    visual: "report",
    featured: true,
  },
  {
    slug: "ponto-digital-pro",
    stage: "piloto",
    title: "Ponto Digital Pro",
    features: ["Upload e separação de PDFs", "Assinatura por OTP", "Aprovação por diferentes perfis", "Auditoria e controle documental", "Arquivamento externo apenas simulado"],
    eyebrow: "Fluxo documental · Auditoria",
    summary: "Da folha enviada pelo gestor à assinatura e conferência do DP, com rastreabilidade por etapa.",
    problem: "Documentos percorriam diferentes perfis e canais, criando retrabalho, pouca visibilidade de status e dificuldade de auditoria.",
    solution: "Um fluxo por perfis para upload, separação de PDF, assinatura por OTP, aprovação em lote, notificações e trilha de auditoria.",
    result: "Demonstra um fluxo por perfis com estados e responsabilidades definidos. Sem métricas de uso divulgadas.",
    categories: ["Sistemas", "Automação"],
    capabilities: ["PDF", "Assinatura", "Auditoria"],
    stack: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Docker"],
    accent: "#e6a96b",
    visual: "workflow",
    featured: true,
    caution: "A integração de arquivamento externo permanece simulada e não é apresentada como produção.",
  },
  {
    slug: "plataforma-operacoes",
    stage: "prototipo",
    title: "Plataforma de operações",
    eyebrow: "Projeto interno · Identidade preservada",
    summary: "Um portal modular que conecta contratos, projetos, versões, calendários e demandas internas.",
    problem: "Ferramentas administrativas isoladas espalhavam o trabalho entre planilhas, atalhos e aplicações sem uma porta de entrada comum.",
    solution: "Um ecossistema de módulos independentes, reunidos por um portal central e operados em containers com dados persistentes.",
    result: "A arquitetura demonstra como diferentes rotinas podem compartilhar uma experiência de acesso sem perder independência operacional.",
    categories: ["Sistemas", "Automação"],
    capabilities: ["Portal", "Módulos", "Containers"],
    stack: ["Node.js", "Express", "SQLite", "Docker Compose", "Python", "FastAPI"],
    accent: "#9bb5ff",
    visual: "modules",
    featured: true,
    caution: "Marcas, infraestrutura e dados operacionais foram omitidos para preservar confidencialidade.",
  },
  {
    slug: "mei-saas",
    stage: "prototipo",
    title: "MEI SaaS",
    features: ["Clientes e prestadores por organização", "Registro de horas e cálculo de valores", "Consulta paginada com filtros", "Vínculo transacional entre horas e faturas", "Autenticação e isolamento multi-tenant"],
    eyebrow: "SaaS · Pequenos negócios",
    summary: "Horas, clientes, prestadores, faturas e indicadores reunidos para quem presta serviços.",
    problem: "Profissionais independentes controlam tempo, faturamento e notas em arquivos separados, sem visão consolidada do negócio.",
    solution: "Um SaaS multi-tenant com registros de horas, clientes, prestadores e faturas. As APIs de horas e faturas aplicam isolamento por organização, filtros e cálculos de valores.",
    result: "O código demonstra cadastro de horas e vínculo transacional com faturas. A operação comercial e as integrações financeiras não foram validadas nesta revisão.",
    evidence: "Verificados o schema Prisma e os handlers de horas e faturas. Classificação conservadora como protótipo, sem evidência de operação em produção.",
    caution: "Faturas registradas no sistema não representam emissão fiscal homologada. Cobrança e integrações de pagamento não são apresentadas como operacionais.",
    categories: ["Sistemas", "Dados"],
    capabilities: ["SaaS", "Faturamento", "Relatórios"],
    stack: ["Next.js", "Prisma", "PostgreSQL", "NextAuth"],
    accent: "#f3cf70",
    visual: "finance",
    featured: true,
  },
  {
    slug: "economia",
    stage: "producao",
    title: "EconomIA",
    features: ["Comparação de custos por consumo de tokens", "Catálogo de modelos versionado", "API REST", "Contrato OpenAPI", "Integração com assistentes via MCP"],
    eyebrow: "Produto próprio · IA",
    summary: "Comparação de custos de modelos de IA para pessoas, APIs e assistentes.",
    problem: "Preços de modelos ficam distribuídos entre provedores e usam unidades diferentes, dificultando comparações práticas.",
    solution: "Uma calculadora pública com cenários de tokens, catálogo versionado, API REST, contrato OpenAPI e servidor MCP.",
    result: "O mesmo catálogo pode ser consultado na interface ou reutilizado por integrações e assistentes, com fontes e atualizações controladas.",
    categories: ["IA", "Automação", "Web"],
    capabilities: ["API", "MCP", "Dados públicos"],
    stack: ["JavaScript", "Serverless", "OpenAPI", "MCP", "Vercel"],
    accent: "#62b8ff",
    visual: "image",
    image: "/images/projects/economia.png",
    imageAlt: "Capa do produto EconomIA, calculadora de custos de modelos de inteligência artificial",
    screenshots: [
      {
        src: "/images/projects/screenshots/economia-live.png",
        alt: "Tela real da calculadora EconomIA exibindo comparação de custos entre modelos",
        caption: "Calculadora publicada · comparação de provedores e estimativa de consumo",
      },
    ],
    evidence: "O README documenta API REST, contrato OpenAPI e servidor MCP remoto. Limites de uso serverless são descritos como melhor esforço; a disponibilidade da interface não representa SLA corporativo.",
    featured: true,
  },
  {
    slug: "pdv-offline",
    stage: "piloto",
    title: "PDV offline para varejo",
    eyebrow: "Desktop · Operação local",
    summary: "Venda por código de barras, estoque e backup funcionando mesmo sem internet.",
    problem: "Operações locais precisam registrar vendas e movimentar estoque mesmo quando a conectividade não é confiável.",
    solution: "Uma aplicação desktop com banco local, leitura de código de barras, baixa atômica de estoque, cancelamento com estorno, relatórios, importação do sistema anterior e backup.",
    result: "A arquitetura prioriza continuidade operacional e consistência transacional no ponto de venda.",
    categories: ["Sistemas"],
    capabilities: ["Offline-first", "Estoque", "PDV"],
    stack: ["Electron", "SQLite", "JavaScript"],
    caution: "Recibo não fiscal: não emite NFC-e nem substitui documento fiscal. Formas de pagamento, desconto e fechamento de caixa estão em fases posteriores.",
    accent: "#f08c68",
    visual: "finance",
  },
  {
    slug: "visionlol",
    stage: "piloto",
    title: "VisionLOL",
    features: ["Integração com a Riot Games API", "Roster e múltiplas contas", "Dashboards e radar de desempenho", "Histórico e visualização analítica", "Telemetria local e agentes distribuídos"],
    eyebrow: "Dados · Integrações",
    summary: "Monitoramento competitivo com dados de partidas, scrims e telemetria local.",
    problem: "Times competitivos precisam reunir desempenho individual, partidas e observação ao vivo em uma leitura única.",
    solution: "Uma plataforma com roster, múltiplas contas, radar por função, histórico, replays e um agente distribuído para partidas personalizadas.",
    result: "Demonstra integração de APIs externas e telemetria local em um produto especializado de análise.",
    categories: ["Dados", "Sistemas"],
    capabilities: ["APIs", "Telemetria", "Analytics"],
    stack: ["Python", "Flask", "OpenCV", "Riot APIs"],
    accent: "#56d47b",
    visual: "image",
    image: "/images/projects/visionlol.png",
    imageAlt: "Dashboard do VisionLOL com histórico de partidas e mapa de calor",
    screenshots: [
      {
        src: "/images/projects/visionlol.png",
        alt: "Dashboard do VisionLOL com histórico de partidas e mapa de calor",
        caption: "Produto desktop · leitura consolidada de partidas e telemetria",
      },
      {
        src: "/images/projects/screenshots/visionlol-live.png",
        alt: "Página pública do VisionLOL apresentando a plataforma de análise",
        caption: "Página pública do projeto · visão dos módulos e proposta técnica",
      },
    ],
    caution: "Produto independente, sem afiliação oficial com a Riot Games.",
  },
  {
    slug: "readmission-ml",
    stage: "estudo",
    title: "Risco de readmissão",
    features: ["Ensemble de rede neural e XGBoost", "Explicabilidade com SHAP", "API FastAPI", "Interface Streamlit", "Exploração experimental de risco"],
    eyebrow: "Machine Learning · Explicabilidade",
    summary: "Pipeline explicável para explorar risco de readmissão hospitalar em 30 dias.",
    problem: "A priorização de acompanhamento pós-alta exige explorar muitos sinais clínicos e operacionais de forma consistente.",
    solution: "Um estudo com ensemble de rede neural e XGBoost, explicações SHAP, API FastAPI, dashboard Streamlit e documentação de limitações.",
    result: "Demonstra um pipeline reproduzível sobre dados públicos e sintéticos, sem pretensão de uso clínico validado.",
    categories: ["IA", "Dados"],
    capabilities: ["ML", "Explicabilidade", "API"],
    stack: ["TensorFlow", "XGBoost", "SHAP", "FastAPI", "Streamlit", "Docker"],
    accent: "#f4df3f",
    evidence: "Estudo documentado com XGBoost, rede neural, SHAP, FastAPI e Streamlit. Não foram validadas métricas para utilização clínica nesta revisão.",
    visual: "image",
    image: "/images/projects/readmission-ml.png",
    imageAlt: "Tela experimental exibindo estimativa de risco de readmissão",
    screenshots: [
      {
        src: "/images/projects/readmission-ml.png",
        alt: "Tela experimental exibindo uma estimativa de risco de readmissão",
        caption: "Interface experimental · resultado acompanhado de fatores explicativos",
      },
      {
        src: "/images/projects/screenshots/readmission-performance.png",
        alt: "Painel experimental com métricas e curvas de desempenho do modelo",
        caption: "Avaliação documentada · métricas do conjunto experimental",
      },
      {
        src: "/images/projects/screenshots/readmission-architecture.png",
        alt: "Diagrama da arquitetura do ensemble de modelos DNN e XGBoost",
        caption: "Arquitetura do estudo · ensemble de rede neural e XGBoost",
      },
    ],
    caution: "Estudo com dados públicos/sintéticos. Não é dispositivo médico nem sistema validado para decisão clínica.",
  },
];

export const categories = ["Todos", "Produtos", "Web", "Sistemas", "Dados", "IA", "Automação"];

export function isPublic(project: Project) {
  return project.publicVisible !== false;
}

/** Projetos que podem aparecer no site: listas, páginas, sitemap e contagens usam só estes. */
export const publicProjects = projects.filter(isPublic);

export function getProject(slug: string) {
  return publicProjects.find((project) => project.slug === slug);
}

/** A demonstração só é mostrada com projeto público e autorizado. */
export function publicDemoUrl(project: Project) {
  return isPublic(project) && project.authorization !== "pending" ? project.demoUrl : undefined;
}

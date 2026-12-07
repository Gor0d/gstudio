// Gorod Digital: soluções de software e dados, e os valores iniciais de referência.
// Os preços de todo o site (home, /precos, FAQ, páginas de solução) leem digitalPrices.
import type { Faq } from "./site.ts";

/** Valores iniciais, em reais. Edite aqui para atualizar o site inteiro. */
export const digitalPrices = {
  landing: 497,
  site: 1200,
  ecommerce: 2500,
  bi: 4900,
  biCorporate: 12000,
  rpa: 5000,
  assistant: 8000,
  agent: 12000,
  pdv: 18000,
  systems: 20000,
} as const;

export const digitalPriceNote = "Valores iniciais de referência, não são orçamento definitivo. Escopo, prazo, integrações e conteúdo mudam o investimento.";

export type SolutionServiceId = "web" | "systems" | "intelligence" | "automation" | "ai";

export type Solution = {
  slug: string;
  name: string;
  service: SolutionServiceId;
  problem: string;
  intro: string;
  deliverables: string[];
  audience: string[];
  /** undefined = sob proposta, após diagnóstico. */
  priceFrom?: number;
  notices?: string[];
  faq: Faq[];
  relatedProjects: string[];
  seo: { title: string; description: string };
};

export const solutions: Solution[] = [
  {
    slug: "landing-pages",
    name: "Landing pages",
    service: "web",
    problem: "Quem chega pelo anúncio ou pelo Instagram não encontra o próximo passo.",
    intro: "Uma página focada em um objetivo: apresentar um produto, um serviço ou uma campanha e levar o visitante a pedir contato.",
    deliverables: ["Página responsiva e rápida", "Chamada para ação e formulário ou WhatsApp", "Estrutura pensada para busca local", "Publicação e orientação de uso"],
    audience: ["Negócios locais", "Profissionais autônomos", "Campanhas e lançamentos"],
    priceFrom: digitalPrices.landing,
    faq: [
      { q: "Quanto custa uma landing page?", a: "A partir de R$ 497. O valor final depende do conteúdo, da quantidade de seções e das integrações." },
      { q: "Vocês escrevem os textos?", a: "Ajudamos a organizar a mensagem. Redação completa e fotografia entram como itens à parte, quando necessários." },
      { q: "Atendem Belém e o Brasil?", a: "Atendemos presencialmente em Belém e remotamente em todo o Brasil." },
    ],
    relatedProjects: [],
    seo: { title: "Landing pages em Belém — a partir de R$ 497", description: "Criação de landing pages rápidas e responsivas para negócios em Belém e todo o Brasil. Valor inicial de referência e orçamento sob medida." },
  },
  {
    slug: "sites",
    name: "Sites institucionais",
    service: "web",
    problem: "O cliente procura sua empresa no Google e não encontra uma presença à altura.",
    intro: "Sites profissionais e responsivos, alinhados à identidade de cada empresa, com as informações que o cliente procura e um caminho claro até o contato.",
    deliverables: ["Páginas institucionais e de serviços", "Identidade visual aplicada", "SEO técnico e metadados", "Formulário e WhatsApp", "Publicação e orientação de uso"],
    audience: ["Clínicas e consultórios", "Escritórios e prestadores de serviço", "Restaurantes e lojas"],
    priceFrom: digitalPrices.site,
    faq: [
      { q: "Quanto custa um site institucional?", a: "A partir de R$ 1.200. Número de páginas, conteúdo e integrações definem o valor final." },
      { q: "O site aparece no Google?", a: "Entregamos a base técnica de SEO. Posição nas buscas depende também de conteúdo e tempo, e não prometemos ranking." },
      { q: "Posso editar o conteúdo depois?", a: "Depende do escopo. Combinamos como as atualizações serão feitas antes de começar." },
    ],
    relatedProjects: [],
    seo: { title: "Desenvolvimento de sites institucionais em Belém — a partir de R$ 1.200", description: "Sites profissionais e responsivos para empresas, clínicas e lojas. Valor inicial de referência e orçamento sob medida." },
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    service: "web",
    problem: "Vender online exige mais do que uma vitrine: catálogo, pagamento e pedido precisam funcionar juntos.",
    intro: "Lojas virtuais e experiências de compra para produtos físicos e personalizáveis, com catálogo, carrinho e checkout conforme o escopo.",
    deliverables: ["Catálogo e páginas de produto", "Carrinho e fluxo de pedido", "Integração de pagamento, conforme o escopo", "Painel de gestão, conforme o escopo"],
    audience: ["Lojas físicas que querem vender online", "Marcas de produtos personalizados"],
    priceFrom: digitalPrices.ecommerce,
    notices: ["Meios de pagamento, frete e emissão de documentos fiscais dependem do escopo e são definidos no orçamento."],
    faq: [
      { q: "Quanto custa um e-commerce?", a: "A partir de R$ 2.500. Catálogo, integrações de pagamento e frete mudam bastante o valor." },
      { q: "Dá para personalizar produtos em 3D?", a: "Sim, combinando com o Gorod Configurator. É um projeto sob medida." },
    ],
    relatedProjects: [],
    seo: { title: "Criação de e-commerce e lojas virtuais — a partir de R$ 2.500", description: "Lojas virtuais com catálogo, carrinho e checkout conforme o escopo. Valor inicial de referência e orçamento sob medida." },
  },
  {
    slug: "pdv",
    name: "PDV e gestão comercial",
    service: "systems",
    problem: "Vendas, estoque e clientes ficam espalhados em cadernos, planilhas e mensagens.",
    intro: "Desenvolvimento ou adaptação de sistemas para registrar vendas, controlar estoque, produtos e clientes e acompanhar o desempenho comercial.",
    deliverables: ["Registro de vendas", "Controle de estoque e produtos", "Cadastro de clientes", "Relatórios de acompanhamento", "Funcionamento local, quando necessário"],
    audience: ["Lojas de bairro", "Pequenos varejos", "Operações com internet instável"],
    priceFrom: digitalPrices.pdv,
    notices: ["Emissão fiscal, integração tributária, homologação e compatibilidade com equipamentos específicos não fazem parte da oferta padrão. Cada item só é tratado após análise e validação."],
    faq: [
      { q: "O PDV emite nota fiscal?", a: "Não como oferta padrão. A emissão fiscal exige análise, implementação e validação específicas, e é avaliada caso a caso." },
      { q: "Funciona sem internet?", a: "Pode funcionar. Desenvolvemos um PDV desktop com banco local, descrito nos nossos projetos." },
      { q: "Vocês já têm um sistema pronto?", a: "Trabalhamos com desenvolvimento e adaptação conforme a necessidade, a partir do que já construímos." },
    ],
    relatedProjects: ["pdv-offline"],
    seo: { title: "PDV e gestão comercial sob medida — vendas, estoque e clientes", description: "Desenvolvimento e adaptação de sistemas de vendas, estoque e clientes para pequenos negócios. Sem promessa de emissão fiscal sem validação." },
  },
  {
    slug: "sistemas",
    name: "Sistemas personalizados",
    service: "systems",
    problem: "A operação cresceu além da planilha e ninguém sabe o status sem perguntar.",
    intro: "Sistemas web, plataformas internas, portais e aplicações comerciais desenhados em torno do seu processo.",
    deliverables: ["Fluxos e perfis de acesso", "Painéis e relatórios", "Integrações com outros sistemas", "Construção e entrega por etapas"],
    audience: ["Empresas com processos manuais", "Operações com várias equipes", "Negócios que querem um produto próprio"],
    priceFrom: digitalPrices.systems,
    faq: [
      { q: "Como é definido o valor?", a: "Após um diagnóstico do processo, com entrega por etapas para reduzir risco. O valor inicial de referência é para um MVP ou ferramenta interna com escopo definido." },
      { q: "Vocês mantêm o sistema depois?", a: "Manutenção e evolução podem ser combinadas à parte." },
    ],
    relatedProjects: ["ponto-digital-pro", "plataforma-operacoes"],
    seo: { title: "Desenvolvimento de sistemas personalizados — plataformas e portais sob medida", description: "Sistemas web, portais e aplicações internas sob medida para empresas. Diagnóstico e entrega por etapas." },
  },
  {
    slug: "business-intelligence",
    name: "Dados e Business Intelligence",
    service: "intelligence",
    problem: "Os números chegam tarde e cada área tem uma versão.",
    intro: "Dashboards, indicadores e integração de dados para acompanhar a operação com informação confiável.",
    deliverables: ["Dashboards em Power BI ou web", "Indicadores financeiros e operacionais", "ETL e integração de bases SQL e APIs", "Relatórios automatizados", "Análise de vendas e desempenho"],
    audience: ["Gestores", "Áreas financeiras e comerciais", "Operações com várias fontes de dados"],
    priceFrom: digitalPrices.bi,
    faq: [
      { q: "Preciso de um data warehouse?", a: "Não necessariamente. Começamos pelas fontes que existem e propomos a estrutura mínima necessária." },
      { q: "Trabalham com Power BI?", a: "Sim, e também com dashboards web sob medida." },
    ],
    relatedProjects: ["fisiohub", "readmission-ml"],
    seo: { title: "Dashboards e Business Intelligence para empresas — Power BI e indicadores", description: "Dashboards, indicadores e integração de dados com Power BI e soluções web. Diagnóstico das suas fontes de dados." },
  },
  {
    slug: "automacoes",
    name: "Automação e RPA",
    service: "automation",
    problem: "A equipe copia, confere e redigita informações entre sistemas.",
    intro: "Automação de processos manuais e integrações entre sistemas, com validações e registro do que foi feito.",
    deliverables: ["Mapeamento da rotina", "Automação com validações", "Integrações via API", "Processamento documental", "Registro e rastreabilidade"],
    audience: ["Áreas administrativas e financeiras", "Operações com rotinas repetitivas"],
    priceFrom: digitalPrices.rpa,
    faq: [
      { q: "Toda tarefa pode ser automatizada?", a: "Não. Mapeamos a rotina primeiro e dizemos o que compensa automatizar." },
    ],
    relatedProjects: ["ponto-digital-pro"],
    seo: { title: "Automação de processos e RPA para empresas — integrações entre sistemas", description: "Automação de tarefas repetitivas e integração entre sistemas com rastreabilidade. Mapeamento da rotina antes de automatizar." },
  },
  {
    slug: "inteligencia-artificial",
    name: "Inteligência artificial",
    service: "ai",
    problem: "O conhecimento está espalhado e as rotinas exigem contexto.",
    intro: "Soluções de IA aplicadas a processos empresariais, análise de dados e produtividade, com limites claros e revisão humana nas ações sensíveis.",
    deliverables: ["Assistentes corporativos", "Agentes com ferramentas e APIs", "RAG e busca documental", "Servidores MCP e conectores para ERP", "Análise de dados"],
    audience: ["Empresas com base de conhecimento ou dados dispersos", "Equipes com tarefas repetitivas de atendimento ou consulta"],
    priceFrom: digitalPrices.assistant,
    notices: ["Não prometemos resultados quantitativos. A qualidade é definida e medida por caso de uso."],
    faq: [
      { q: "A IA pode errar?", a: "Sim. Por isso projetamos validações, limites e revisão humana para decisões sensíveis." },
      { q: "Vocês têm cases em produção?", a: "Temos produtos e estudos próprios identificados com o estágio real. Não apresentamos como case uma implantação que ainda não existe." },
    ],
    relatedProjects: ["economia", "readmission-ml"],
    seo: { title: "Inteligência artificial para empresas — assistentes, RAG e automação", description: "Assistentes, agentes e automação com IA aplicados a processos empresariais, com limites claros e revisão humana." },
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}

export function solutionPriceLabel(solution: Solution) {
  return solution.priceFrom ? `A partir de R$ ${solution.priceFrom.toLocaleString("pt-BR")}` : "Sob proposta";
}

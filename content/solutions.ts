// Gorod Digital: soluções de software e dados. Todos os projetos são orçados sob medida, sem tabela de preços.
import type { Faq } from "./site.ts";

export const digitalPriceNote = "Cada projeto é orçado sob medida, depois de entender escopo, prazo, quantidade e integrações. Não trabalhamos com tabela de preços.";

export type SolutionServiceId = "web" | "systems" | "intelligence" | "automation" | "ai";

export type Solution = {
  slug: string;
  name: string;
  service: SolutionServiceId;
  problem: string;
  intro: string;
  deliverables: string[];
  audience: string[];
  notices?: string[];
  faq: Faq[];
  relatedProjects: string[];
  seo: { title: string; description: string };
  /** Links externos de referência, como o repositório oficial de um software de terceiros. */
  links?: { label: string; href: string }[];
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
    faq: [
      { q: "Quanto custa uma landing page?", a: "O valor é combinado em cada projeto, conforme o conteúdo, a quantidade de seções e as integrações." },
      { q: "Vocês escrevem os textos?", a: "Ajudamos a organizar a mensagem. Redação completa e fotografia entram como itens à parte, quando necessários." },
      { q: "Atendem Belém e o Brasil?", a: "Atendemos presencialmente em Belém e remotamente em todo o Brasil." },
    ],
    relatedProjects: [],
    seo: { title: "Landing pages em Belém — criação sob medida", description: "Criação de landing pages rápidas e responsivas para negócios em Belém e todo o Brasil. Orçamento sob medida." },
  },
  {
    slug: "sites",
    name: "Sites institucionais",
    service: "web",
    problem: "O cliente procura sua empresa no Google e não encontra uma presença à altura.",
    intro: "Sites profissionais e responsivos, alinhados à identidade de cada empresa, com as informações que o cliente procura e um caminho claro até o contato.",
    deliverables: ["Páginas institucionais e de serviços", "Identidade visual aplicada", "SEO técnico e metadados", "Formulário e WhatsApp", "Publicação e orientação de uso"],
    audience: ["Clínicas e consultórios", "Escritórios e prestadores de serviço", "Restaurantes e lojas"],
    faq: [
      { q: "Quanto custa um site institucional?", a: "O valor é combinado em cada projeto. Número de páginas, conteúdo e integrações definem o orçamento." },
      { q: "O site aparece no Google?", a: "Entregamos a base técnica de SEO. Posição nas buscas depende também de conteúdo e tempo, e não prometemos ranking." },
      { q: "Posso editar o conteúdo depois?", a: "Depende do escopo. Combinamos como as atualizações serão feitas antes de começar." },
    ],
    relatedProjects: [],
    seo: { title: "Desenvolvimento de sites institucionais em Belém", description: "Sites profissionais e responsivos para empresas, clínicas e lojas. Orçamento sob medida." },
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    service: "web",
    problem: "Vender online exige mais do que uma vitrine: catálogo, pagamento e pedido precisam funcionar juntos.",
    intro: "Lojas virtuais e experiências de compra para produtos físicos e personalizáveis, com catálogo, carrinho e checkout conforme o escopo.",
    deliverables: ["Catálogo e páginas de produto", "Carrinho e fluxo de pedido", "Integração de pagamento, conforme o escopo", "Painel de gestão, conforme o escopo"],
    audience: ["Lojas físicas que querem vender online", "Marcas de produtos personalizados"],
    notices: ["Meios de pagamento, frete e emissão de documentos fiscais dependem do escopo e são definidos no orçamento."],
    faq: [
      { q: "Quanto custa um e-commerce?", a: "O valor é combinado em cada projeto. Catálogo, integrações de pagamento e frete mudam bastante o escopo." },
      { q: "Dá para personalizar produtos em 3D?", a: "Sim, combinando com o Gorod Configurator. É um projeto sob medida." },
    ],
    relatedProjects: [],
    seo: { title: "Criação de e-commerce e lojas virtuais", description: "Lojas virtuais com catálogo, carrinho e checkout conforme o escopo. Orçamento sob medida." },
  },
  {
    slug: "pdv",
    name: "PDV e gestão comercial",
    service: "systems",
    problem: "Vendas, estoque e clientes ficam espalhados em cadernos, planilhas e mensagens.",
    intro: "Desenvolvimento ou adaptação de sistemas para registrar vendas, controlar estoque, produtos e clientes e acompanhar o desempenho comercial.",
    deliverables: ["Registro de vendas", "Controle de estoque e produtos", "Cadastro de clientes", "Relatórios de acompanhamento", "Funcionamento local, quando necessário"],
    audience: ["Lojas de bairro", "Pequenos varejos", "Operações com internet instável"],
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
    slug: "emissor-nfse",
    name: "Emissor de NFS-e",
    service: "systems",
    problem: "Nota de serviço emitida uma a uma, fora do seu sistema.",
    intro: "Integração da emissão de NFS-e ao seu sistema de gestão, no padrão nacional (DPS): conferência dos dados antes do envio, transmissão com certificado digital, arquivo do XML autorizado e geração do DANFSe.",
    deliverables: ["Emissão no padrão nacional (DPS) com certificado A1", "Conferência antes de transmitir e proteção contra nota duplicada", "Arquivo do XML autorizado e DANFSe", "Vínculo da nota ao título no seu ERP, conforme o sistema", "Painel de notas emitidas e conciliação"],
    audience: ["Prestadores de serviço com volume de notas", "Clínicas e hospitais", "Empresas que já usam um ERP"],
    notices: [
      "Experiência real: emissão em produção no município de Belém (PA), integrada ao ERP do cliente. Outros municípios exigem avaliar as regras e o canal de cada prefeitura antes de qualquer compromisso.",
      "Enquadramento, códigos de serviço e alíquotas são definidos pelo contribuinte e pelo contador; o sistema aplica essas regras. NF-e e NFC-e (venda de produtos) não fazem parte desta solução.",
    ],
    faq: [
      { q: "Funciona na minha cidade?", a: "Belém já foi implantada em produção. Para outros municípios, verificamos primeiro se a prefeitura usa o emissor nacional ou um canal próprio." },
      { q: "Integra com o meu ERP?", a: "Depende do ERP e do acesso disponível. Avaliamos a integração no diagnóstico." },
      { q: "Vocês fazem a parte contábil?", a: "Não. A Gorod faz a tecnologia; as regras fiscais vêm do seu contador." },
    ],
    relatedProjects: [],
    seo: { title: "Emissor de NFS-e integrado ao seu sistema — padrão nacional, Belém", description: "Emissão de NFS-e no padrão nacional integrada ao ERP: conferência, certificado A1, XML autorizado e DANFSe. Experiência em produção em Belém (PA)." },
  },
  {
    slug: "calculadora-reforma-tributaria",
    name: "Calculadora da Reforma Tributária",
    service: "systems",
    problem: "A Reforma Tributária chegou ao seu faturamento.",
    intro: "Implantamos no seu ambiente a calculadora oficial da Receita Federal para CBS, IBS e Imposto Seletivo (LC 214/2025) e a integramos ao seu ERP ou emissor: cálculo por operação, consulta das tabelas oficiais e validação dos grupos de tributação dos documentos.",
    deliverables: ["Implantação local em contêiner, sem enviar dados para fora", "Integração da API com o seu ERP ou emissor", "Consulta de CST, cClassTrib, NCM/NBS e alíquotas de referência", "Validação dos grupos de tributação do XML", "Geração do DANFSe pelo gerador oficial", "Atualização para as versões publicadas"],
    audience: ["Empresas com sistema próprio de faturamento", "Áreas fiscais e contábeis", "Software houses e integradores"],
    notices: [
      "A calculadora é um projeto de código aberto da Receita Federal (licença MIT). A Gorod implanta, integra e mantém; não é autora do software.",
      "O resultado é referência técnica e não substitui a análise do contador sobre o enquadramento de cada operação.",
    ],
    links: [
      { label: "Repositório oficial da calculadora (Receita Federal)", href: "https://github.com/ReceitaFederal/calculadora-rtc-regime-regular" },
      { label: "Gerador oficial de DANFSe (Receita Federal)", href: "https://github.com/ReceitaFederal/calculadora-rtc-gerador-danfse" },
    ],
    faq: [
      { q: "A calculadora é de vocês?", a: "Não. É o software oficial e aberto da Receita Federal. Nosso trabalho é colocá-lo para funcionar no seu ambiente e conectá-lo ao seu sistema." },
      { q: "Meus dados saem da empresa?", a: "A implantação roda localmente. A consulta envia à calculadora apenas o necessário para o cálculo." },
      { q: "Ela decide a tributação?", a: "Não. Ela calcula conforme os códigos informados; o enquadramento é do contribuinte e do contador." },
    ],
    relatedProjects: [],
    seo: { title: "Calculadora da Reforma Tributária (CBS e IBS) — implantação e integração", description: "Implantação da calculadora oficial e aberta da Receita Federal para CBS, IBS e Imposto Seletivo, integrada ao seu ERP ou emissor de notas." },
  },
  {
    slug: "sistemas",
    name: "Sistemas personalizados",
    service: "systems",
    problem: "A operação cresceu além da planilha e ninguém sabe o status sem perguntar.",
    intro: "Sistemas web, plataformas internas, portais e aplicações comerciais desenhados em torno do seu processo.",
    deliverables: ["Fluxos e perfis de acesso", "Painéis e relatórios", "Integrações com outros sistemas", "Construção e entrega por etapas"],
    audience: ["Empresas com processos manuais", "Operações com várias equipes", "Negócios que querem um produto próprio"],
    faq: [
      { q: "Como é definido o valor?", a: "Após um diagnóstico do processo, com entrega por etapas para reduzir risco. Começar por um MVP ou ferramenta interna com escopo definido costuma ser o caminho mais seguro." },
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

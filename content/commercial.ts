import { digitalPrices } from "./solutions.ts";
export type ServiceId = "web" | "systems" | "intelligence" | "automation" | "ai" | "health";
export type Segment = "Todos" | "Saúde" | "Varejo" | "Serviços" | "Administrativo";
export type CommercialService = {
  id: ServiceId; title: string; problem: string; benefit: string;
  deliverables: string[]; projects: string[]; segments: Segment[]; from?: number;
};

export const services: CommercialService[] = [
  { id: "web", title: "Sites e Landing Pages", problem: "Seu cliente chega, mas não encontra o próximo passo.", benefit: "Uma presença digital clara, rápida e pensada para gerar contatos.", deliverables: ["Landing pages", "Sites institucionais", "Catálogos digitais", "Campanhas e negócios locais"], projects: ["economia"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"], from: digitalPrices.landing },
  { id: "systems", title: "Sistemas Web e SaaS", problem: "Planilhas e ferramentas isoladas limitam a operação.", benefit: "Centralize o trabalho, organize acessos e acompanhe cada etapa.", deliverables: ["Aplicações administrativas", "Plataformas multiusuário", "CRM, estoque e PDV", "Portais corporativos"], projects: ["mei-saas", "pdv-offline", "plataforma-operacoes"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"], from: digitalPrices.systems },
  { id: "intelligence", title: "Business Intelligence", problem: "Os números chegam tarde e cada área tem uma versão.", benefit: "Transforme fontes dispersas em indicadores para decidir com contexto.", deliverables: ["Dashboards em Power BI", "Indicadores financeiros e operacionais", "ETL/ELT e integração de bases", "Relatórios automatizados"], projects: ["visionlol", "fisiohub"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"], from: digitalPrices.bi },
  { id: "automation", title: "Automações e Integrações", problem: "Copiar, conferir e redigitar toma o tempo da equipe.", benefit: "Conecte sistemas e reduza tarefas repetitivas com rastreabilidade.", deliverables: ["RPA", "Integrações via API", "Processamento documental", "Fluxos de aprovação"], projects: ["ponto-digital-pro", "economia"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"], from: digitalPrices.rpa },
  { id: "ai", title: "Inteligência Artificial", problem: "O conhecimento está espalhado e os processos exigem contexto.", benefit: "Assistentes e agentes com escopo definido e revisão humana nas ações sensíveis.", deliverables: ["Assistentes corporativos", "Agentes com ferramentas e APIs", "RAG e busca documental", "Servidores MCP e conectores de ERP para IA", "Automação inteligente sob medida"], projects: ["economia", "readmission-ml"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"], from: digitalPrices.assistant },
  { id: "health", title: "Tecnologia para Saúde", problem: "Rotinas assistenciais e administrativas precisam conversar.", benefit: "Organize indicadores, documentos e honorários em torno do fluxo da equipe.", deliverables: ["Indicadores assistenciais", "Sistemas de fisioterapia", "Gestão de honorários", "Documentação e plataformas hospitalares"], projects: ["fisiohub", "honormed", "vetwave"], segments: ["Saúde"] },
];

export type PricingPlan = { name: string; from?: number; features: string[]; service: ServiceId };
export const pricingGroups: { name: string; description: string; plans: PricingPlan[] }[] = [
  { name: "Gorod Web", description: "Do primeiro contato à presença digital completa.", plans: [
    { name: "Landing page", from: digitalPrices.landing, service: "web", features: ["Uma página responsiva e rápida", "Chamada para ação, formulário ou WhatsApp", "SEO técnico básico"] },
    { name: "Site institucional", from: digitalPrices.site, service: "web", features: ["Páginas institucionais e de serviços", "Identidade visual aplicada", "Conteúdo e integrações conforme o escopo"] },
    { name: "E-commerce", from: digitalPrices.ecommerce, service: "web", features: ["Catálogo, carrinho e pedido", "Pagamento e frete conforme o escopo"] },
  ] },
  { name: "Gorod Systems", description: "Dados, processos e sistemas que acompanham a operação.", plans: [
    { name: "BI Start", from: digitalPrices.bi, service: "intelligence", features: ["Recorte inicial de indicadores", "Fontes e entregas definidas no diagnóstico"] },
    { name: "BI Corporativo", from: digitalPrices.biCorporate, service: "intelligence", features: ["Indicadores por área", "Modelagem e integração conforme escopo"] },
    { name: "Automação RPA", from: digitalPrices.rpa, service: "automation", features: ["Mapeamento da rotina", "Automação com validações e registros"] },
    { name: "Sistemas personalizados", from: digitalPrices.systems, service: "systems", features: ["Ferramenta interna ou MVP com escopo definido", "Fluxos e perfis de acesso", "Construção e entrega por etapas"] },
    { name: "PDV e estoque", from: digitalPrices.pdv, service: "systems", features: ["Vendas e movimentação de estoque", "Recursos fiscais e pagamentos sob avaliação"] },
    { name: "Emissão de NFS-e (módulo)", service: "systems", features: ["Emissão de nota de serviço no padrão nacional, com experiência em Belém (PA)", "Certificado digital, regras do município e integração com o seu sistema definidos em diagnóstico", "Outros municípios, NFC-e e NF-e: avaliação específica, sem promessa de homologação"] },
  ] },
  { name: "Gorod AI", description: "Inteligência aplicada a uma necessidade concreta.", plans: [
    { name: "Assistente corporativo", from: digitalPrices.assistant, service: "ai", features: ["Caso de uso e limites definidos", "Base de conhecimento conforme escopo"] },
    { name: "Agente com ferramentas e APIs", from: digitalPrices.agent, service: "ai", features: ["Integrações especificadas em proposta", "Aprovações e rastreabilidade"] },
    { name: "Conector MCP para ERP e sistemas", service: "ai", features: ["Acesso da IA aos dados e rotinas do sistema, com permissões e registro de uso", "Começa em modo somente leitura; ações de escrita só com aprovação", "Escopo definido em diagnóstico do sistema e das tabelas envolvidas"] },
    { name: "Soluções avançadas de IA", service: "ai", features: ["Diagnóstico técnico", "Arquitetura e avaliação personalizadas"] },
  ] },
];

export function quoteUrl(service?: ServiceId, project?: string) {
  const params = new URLSearchParams();
  if (service) params.set("servico", service);
  if (project) params.set("projeto", project);
  return `/contato${params.size ? `?${params}` : ""}`;
}

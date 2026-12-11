export type ServiceId = "web" | "systems" | "intelligence" | "automation" | "ai" | "health";
export type Segment = "Todos" | "Saúde" | "Varejo" | "Serviços" | "Administrativo";
export type CommercialService = {
  id: ServiceId; title: string; problem: string; benefit: string;
  deliverables: string[]; projects: string[]; segments: Segment[];
};

export const services: CommercialService[] = [
  { id: "web", title: "Sites e Landing Pages", problem: "Seu cliente chega, mas não encontra o próximo passo.", benefit: "Uma presença digital clara, rápida e pensada para gerar contatos.", deliverables: ["Landing pages", "Sites institucionais", "Catálogos digitais", "Campanhas e negócios locais"], projects: ["economia"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"] },
  { id: "systems", title: "Sistemas Web e SaaS", problem: "Planilhas e ferramentas isoladas limitam a operação.", benefit: "Centralize o trabalho, organize acessos e acompanhe cada etapa.", deliverables: ["Aplicações administrativas", "Plataformas multiusuário", "CRM, estoque e PDV", "Portais corporativos"], projects: ["mei-saas", "pdv-offline", "plataforma-operacoes"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"] },
  { id: "intelligence", title: "Business Intelligence", problem: "Os números chegam tarde e cada área tem uma versão.", benefit: "Transforme fontes dispersas em indicadores para decidir com contexto.", deliverables: ["Dashboards em Power BI", "Indicadores financeiros e operacionais", "ETL/ELT e integração de bases", "Relatórios automatizados"], projects: ["visionlol", "fisiohub"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"] },
  { id: "automation", title: "Automações e Integrações", problem: "Copiar, conferir e redigitar toma o tempo da equipe.", benefit: "Conecte sistemas e reduza tarefas repetitivas com rastreabilidade.", deliverables: ["RPA", "Integrações via API", "Processamento documental", "Fluxos de aprovação"], projects: ["ponto-digital-pro", "economia"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"] },
  { id: "ai", title: "Inteligência Artificial", problem: "O conhecimento está espalhado e os processos exigem contexto.", benefit: "Assistentes e agentes com escopo definido e revisão humana nas ações sensíveis.", deliverables: ["Assistentes corporativos", "Agentes com ferramentas e APIs", "RAG e busca documental", "Servidores MCP e conectores de ERP para IA", "Automação inteligente sob medida"], projects: ["economia", "readmission-ml"], segments: ["Saúde", "Varejo", "Serviços", "Administrativo"] },
  { id: "health", title: "Tecnologia para Saúde", problem: "Rotinas assistenciais e administrativas precisam conversar.", benefit: "Organize indicadores, documentos e honorários em torno do fluxo da equipe.", deliverables: ["Indicadores assistenciais", "Sistemas de fisioterapia", "Gestão de honorários", "Documentação e plataformas hospitalares"], projects: ["fisiohub", "honormed", "vetwave"], segments: ["Saúde"] },
];

export function quoteUrl(service?: ServiceId, project?: string) {
  const params = new URLSearchParams();
  if (service) params.set("servico", service);
  if (project) params.set("projeto", project);
  return `/contato${params.size ? `?${params}` : ""}`;
}

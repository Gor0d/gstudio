import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot } from "lucide-react";

// A future, tested interactive demo can be supplied through children.
export function AgentPreview({ children, link = { href: "/gorod-ai", label: "Conhecer a proposta" } }: { children?: ReactNode; link?: { href: string; label: string } }) {
  return <section className="commercial-section shell agent-preview" aria-labelledby="agent-title"><div><p className="mono">GOROD AI · PRÓXIMA CONSTRUÇÃO</p><span className="stage-badge">Em desenvolvimento</span><h2 id="agent-title">Gorod Operations Agent</h2><p>Agente de inteligência artificial para consultar informações empresariais, preparar orçamentos e automatizar processos por meio de integrações seguras.</p><Link className="text-link" href={link.href}>{link.label} <ArrowUpRight size={16} /></Link></div><div className="agent-demo-slot">{children ?? <><Bot size={32} aria-hidden="true" /><h3>Capacidades planejadas</h3><ul>{["Consulta de catálogo e estoque", "Integração com APIs", "Geração de orçamentos", "Consulta documental com RAG", "Aprovação humana para ações", "Auditoria"].map(item => <li key={item}>{item}</li>)}</ul><p className="form-hint">Projeto em desenvolvimento. As capacidades acima são planejadas; não há demonstração operacional disponível.</p></>}</div></section>;
}

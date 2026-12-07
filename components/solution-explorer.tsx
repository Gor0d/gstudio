"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Segment, services, quoteUrl } from "@/content/commercial";
import { publicProjects as projects, stageLabels } from "@/content/projects";

const segments: Segment[] = ["Todos", "Saúde", "Varejo", "Serviços", "Administrativo"];
export function SolutionExplorer() {
  const [segment, setSegment] = useState<Segment>("Todos");
  const [need, setNeed] = useState("all");
  const visible = services.filter(service => (segment === "Todos" || service.segments.includes(segment)) && (need === "all" || need === service.id));
  return <section className="shell commercial-section solution-explorer" aria-label="Explorar soluções">
    <fieldset className="solution-filters"><legend>Qual é o seu segmento?</legend><div className="filter-row">{segments.map(item => <button type="button" key={item} aria-pressed={segment === item} className={segment === item ? "active" : ""} onClick={() => setSegment(item)}>{item}</button>)}</div></fieldset>
    <label className="solution-need">O que você precisa construir?<select value={need} onChange={event => setNeed(event.target.value)}><option value="all">Todas as necessidades</option>{services.map(service => <option key={service.id} value={service.id}>{service.title}</option>)}</select></label>
    <p role="status" className="form-hint">{visible.length} soluções para este recorte.</p>
    <div className="commercial-grid">{visible.map(service => <article className="commercial-card" key={service.id}><span className="mono">{segment === "Todos" ? "PARA SUA OPERAÇÃO" : segment.toUpperCase()}</span><h2>{service.title}</h2><p>{service.benefit}</p><ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul><p className="mono">CAPACIDADES DEMONSTRADAS EM</p><div className="solution-cases">{service.projects.map(slug => { const project = projects.find(p => p.slug === slug); return project ? <Link key={slug} href={`/projetos/${slug}`}>{project.title}<small>{stageLabels[project.stage]}</small><ArrowUpRight size={15} /></Link> : null; })}</div><p className="form-hint">Os cases demonstram capacidades específicas; o escopo da sua solução é definido em proposta.</p><Link className="text-link" href={quoteUrl(service.id)}>Conversar sobre esta solução <ArrowUpRight size={16} /></Link></article>)}</div>
    {!visible.length && <p className="solution-empty">Sua necessidade pode exigir uma combinação de especialidades. <Link className="text-link" href="/contato">Vamos desenhar uma solução sob medida.</Link></p>}
  </section>;
}

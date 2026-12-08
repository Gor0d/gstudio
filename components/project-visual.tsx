import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProductSchematic } from "@/components/product-visual";

export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.visual === "tap") {
    return <div className="project-visual visual-tap" style={{ viewTransitionName: "project-" + project.slug } as React.CSSProperties}><ProductSchematic product={{ slug: "signature", name: project.title, division: "tap" }} caption={false} /></div>;
  }
  if (project.visual === "image" && project.image) {
    return <div className={"project-visual image-visual" + (project.imageFit === "artwork" ? " image-artwork" : project.slug === "economia" ? " image-contain" : "")} style={{ "--project-accent": project.accent, viewTransitionName: "project-" + project.slug } as React.CSSProperties}><Image src={project.image} alt={project.imageAlt || ""} fill sizes="(max-width: 760px) 92vw, 54vw" priority={priority} /></div>;
  }
  return <div className={`project-visual visual-${project.visual}`} style={{ "--project-accent": project.accent, viewTransitionName: "project-" + project.slug } as React.CSSProperties} role="img" aria-label={`Visual conceitual da interface ${project.title}`}>
    <span className="illustration-caption">Interface ilustrativa · dados de demonstração</span>
    <div className="visual-window-bar"><i /><i /><i /><span>{project.title}</span></div>
    {project.visual === "dashboard" && <><div className="visual-sidebar"><b>FH</b><i /><i /><i /><i /></div><div className="visual-canvas"><div className="visual-title"><span>Painel operacional</span><small>Visão da unidade</small></div><div className="stat-row"><span><b>48</b><small>pacientes</small></span><span><b>12</b><small>avaliações</small></span><span><b>86%</b><small>acompanhamento</small></span></div><div className="chart"><i /><i /><i /><i /><i /><i /><i /></div></div></>}
    {project.visual === "report" && <div className="report-layout"><aside><b>Animais</b><span>Laudos</span><span>Templates</span><span>Configurações</span></aside><section><div className="report-head"><b>Novo laudo</b><em>Em edição</em></div><div className="field-row"><i /><i /></div><div className="editor"><b>Impressão diagnóstica</b><span /><span /><span className="short" /></div></section></div>}
    {project.visual === "workflow" && <div className="workflow-board"><div className="workflow-top"><b>Documentos do mês</b><span>Visão geral</span></div><div className="workflow-line"><span className="done">1<small>Enviado</small></span><i /><span className="done">2<small>Assinado</small></span><i /><span className="active">3<small>Conferência</small></span><i /><span>4<small>Concluído</small></span></div><div className="document-row"><i /><b>Folha de ponto · Setembro</b><em>Em revisão</em></div><div className="document-row"><i /><b>Folha de ponto · Setembro</b><em>Assinado</em></div></div>}
    {project.visual === "modules" && <div className="module-grid"><div className="module-hero"><small>PORTAL OPERACIONAL</small><b>Boa tarde.</b><span>O que você precisa acompanhar hoje?</span></div>{["Contratos", "Projetos", "Demandas", "Versões", "Calendário", "Acessos"].map((item, i) => <div className="module" key={item}><i>{String(i + 1).padStart(2, "0")}</i><b>{item}</b><span>Abrir módulo ↗</span></div>)}</div>}
    {project.visual === "finance" && <div className="finance-layout"><div className="finance-head"><div><small>VISÃO DO MÊS</small><b>Resumo operacional</b></div><span>Outubro 2026</span></div><div className="finance-stats"><span><small>Horas registradas</small><b>142h</b></span><span><small>Receita prevista</small><b>R$ 12,8 mil</b></span></div><svg className="finance-chart" viewBox="0 0 420 160" preserveAspectRatio="none" aria-hidden="true"><path className="finance-grid" d="M10 30H410 M10 80H410 M10 130H410" />{[52,72,46,88,64,78,91,69].map((height, index) => <rect key={index} x={18 + index * 50} y={144 - height * 1.2} width="28" height={height * 1.2} rx="4" />)}</svg></div>}
  </div>;
}

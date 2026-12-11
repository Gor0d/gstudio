import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Info } from "lucide-react";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import { publicProjects } from "@/content/projects";
import { SITE_URL } from "@/content/site";
import { digitalPriceNote, getSolution, solutions } from "@/content/solutions";
import { commercialMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/contact";

export function generateStaticParams() { return solutions.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  return solution ? commercialMetadata(solution.seo.title, solution.seo.description, `/solucoes/${solution.slug}`) : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  const cases = publicProjects.filter((project) => solution.relatedProjects.includes(project.slug));
  const quote = `/contato?servico=${solution.service}&solucao=${solution.slug}`;
  return <main id="conteudo">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: solution.name, description: solution.intro, provider: { "@type": "Organization", name: "Gorod Studio", url: SITE_URL }, areaServed: "BR", url: `${SITE_URL}/solucoes/${solution.slug}` }} />
    <section className="page-hero shell"><Link href="/solucoes" className="back-link"><ArrowLeft size={15} /> Gorod Digital</Link><span className="eyebrow">{solution.name}</span><h1>{solution.problem}</h1><p>{solution.intro}</p>
      <div className="button-row"><Link className="button" href={quote}>Solicitar orçamento <ArrowUpRight size={17} /></Link><a className="button button-ghost" href={whatsappUrl(`Olá! Vim pelo site da Gorod Studio e quero um orçamento de ${solution.name.toLowerCase()}.`)} target="_blank" rel="noreferrer">Conversar pelo WhatsApp</a></div></section>
    <section className="shell division-body">
      <div><small>ENTREGÁVEIS EXEMPLIFICATIVOS</small><ul className="check-list">{solution.deliverables.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul></div>
      <div><small>PARA QUEM</small><div className="output-tags">{solution.audience.map((item) => <span key={item}>{item}</span>)}</div></div>
      <div><small>INVESTIMENTO</small><p>{digitalPriceNote}</p>{solution.notices?.map((item) => <p className="notice" key={item}><Info size={16} aria-hidden="true" /> {item}</p>)}{solution.links?.map((link) => <p key={link.href}><a className="text-link" href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={14} /></a></p>)}</div>
    </section>
    {cases.length > 0 && <section className="shell division-cases"><small>PROJETOS RELACIONADOS</small><div className="featured-pair">{cases.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></section>}
    <section className="faq shell"><h2>Perguntas frequentes</h2><FaqList items={solution.faq} /></section>
    <section className="final-cta shell"><h2>Vamos entender o seu caso?</h2><p>Conte o contexto. Respondemos com os próximos passos.</p><Link className="button" href={quote}>Solicitar orçamento <ArrowUpRight size={18} /></Link></section>
  </main>;
}

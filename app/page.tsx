import type { Metadata } from "next";
import { FaqList } from "@/components/faq";
import { GorodExperience } from "@/components/scenes/gorod-experience";
import { ProjectGallery } from "@/components/scenes/project-gallery";
import { LiveBriefing } from "@/components/live-briefing";
import { SocialProof } from "@/components/social-proof";
import { ServicesSection, CommercialCTA } from "@/components/commercial";
import { AgentPreview } from "@/components/agent-preview";
import { ProductsSection, SegmentsSection } from "@/components/catalog-sections";
import { SITE_URL, homeFaq } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: SITE_URL } };
export default function Home() {
  return <main id="conteudo" className="studio-home concept-home">
    <GorodExperience />
    <ProductsSection />
    <ServicesSection />
    <SegmentsSection />
    <ProjectGallery />
    <AgentPreview />
    <SocialProof />
    <section className="concept-faq shell" aria-labelledby="concept-faq-title"><header><p className="mono">SEM RUÍDO</p><h2 id="concept-faq-title">Antes do<br />primeiro rascunho.</h2><p>As perguntas que ajudam a começar.</p></header><FaqList items={homeFaq} /></section>
    <LiveBriefing />
    <CommercialCTA title="Tem uma ideia para o seu negócio?" text="Vamos transformar essa ideia em uma solução tecnológica." label="Conversar sobre meu projeto" />
  </main>;
}

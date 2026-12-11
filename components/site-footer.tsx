import Link from "next/link";
import { BrandLogo } from "./brand-logo";
import { COMPANY_CNPJ } from "@/lib/site";
import { Code2, ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";
import { PrivacySettingsButton } from "@/components/commercial-analytics";

export function SiteFooter() {
  return <footer className="site-footer concept-footer"><div className="footer-wordmark shell" aria-hidden="true">GOROD<span>STUDIO</span></div><div className="shell footer-grid">
    <div><BrandLogo footer /><p>Tecnologia que transforma negócios.</p></div>
    <div className="footer-links"><span>Explorar</span><Link href="/produtos">Produtos</Link><Link href="/produtos/gorod-tap">Gorod Tap</Link><Link href="/produtos/gorod-configurator">Gorod Configurator</Link><Link href="/solucoes/emissor-nfse">Emissor de NFS-e</Link><Link href="/solucoes/calculadora-reforma-tributaria">Calculadora da Reforma Tributária</Link><Link href="/servicos">Serviços</Link><Link href="/solucoes">Soluções</Link><Link href="/gorod-ai">Gorod AI</Link><Link href="/privacidade">Privacidade</Link><Link href="/servicos/web">Gorod Web</Link><Link href="/servicos/systems">Gorod Systems</Link><Link href="/servicos/intelligence">Gorod Intelligence</Link><Link href="/servicos/ai">Gorod AI &amp; Automation</Link><Link href="/projetos">Projetos</Link><Link href="/sobre">Sobre</Link></div>
    <div className="footer-links"><span>Contato</span><Link href="/contato">Iniciar conversa <ArrowUpRight size={14} /></Link><a href={whatsappUrl("Olá! Vim pelo site da Gorod Studio.")} target="_blank" rel="noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><a href="https://github.com/Gor0d" target="_blank" rel="noreferrer"><Code2 size={15} /> GitHub</a></div>
  </div><div className="shell footer-bottom"><span>© 2026 Gorod Studio{COMPANY_CNPJ ? ` · CNPJ ${COMPANY_CNPJ}` : ""}</span><PrivacySettingsButton /><span>Belém, Pará · Projetos locais e remotos</span></div></footer>;
}

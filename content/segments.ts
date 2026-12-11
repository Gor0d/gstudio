// Soluções integradas por segmento: produtos físicos (Tap, Configurator) combinados com serviços Digital.
export type SegmentOffer = { label: string; href: string };
export type SegmentBundle = { id: string; name: string; summary: string; offers: SegmentOffer[] };

export const segmentBundles: SegmentBundle[] = [
  { id: "restaurantes", name: "Restaurantes", summary: "Do toque na mesa ao pedido: avaliações, cardápio e caixa conversando entre si.", offers: [
    { label: "Displays NFC", href: "/produtos/gorod-tap/signature" },
    { label: "Cardápio digital", href: "/produtos/gorod-tap/menu" },
    { label: "Porções em realidade aumentada", href: "/projetos/gorod-mesa-ar" },
    { label: "Site institucional", href: "/solucoes/sites" },
    { label: "PDV", href: "/solucoes/pdv" },
  ] },
  { id: "clinicas", name: "Clínicas e consultórios", summary: "Presença confiável, contato simples e acompanhamento dos números.", offers: [
    { label: "Landing pages", href: "/solucoes/landing-pages" },
    { label: "Sites", href: "/solucoes/sites" },
    { label: "Displays NFC", href: "/produtos/gorod-tap/business" },
    { label: "Dashboards", href: "/solucoes/business-intelligence" },
    { label: "Automações", href: "/solucoes/automacoes" },
    { label: "Emissão de NFS-e", href: "/solucoes/emissor-nfse" },
  ] },
  { id: "lojas", name: "Lojas", summary: "Vender no balcão e online, com estoque sob controle.", offers: [
    { label: "Displays NFC", href: "/produtos/gorod-tap/business" },
    { label: "E-commerce", href: "/solucoes/e-commerce" },
    { label: "PDV e estoque", href: "/solucoes/pdv" },
    { label: "Personalização 3D", href: "/produtos/gorod-configurator" },
  ] },
  { id: "pet", name: "Pet shops e veterinárias", summary: "Identificação do animal e gestão do atendimento.", offers: [
    { label: "Tags NFC", href: "/produtos/gorod-tap/pet" },
    { label: "Sites", href: "/solucoes/sites" },
    { label: "Sistemas de gestão", href: "/solucoes/sistemas" },
    { label: "Automações", href: "/solucoes/automacoes" },
  ] },
  { id: "fabricantes", name: "Fabricantes e empresas de personalizados", summary: "Do desenho do produto ao orçamento fechado.", offers: [
    { label: "Configurador 3D", href: "/produtos/gorod-configurator" },
    { label: "E-commerce", href: "/solucoes/e-commerce" },
    { label: "Sistemas de orçamento", href: "/solucoes/sistemas" },
    { label: "Automação comercial", href: "/solucoes/automacoes" },
  ] },
];

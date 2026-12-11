// Catálogo de produtos físicos e digitais da Gorod Studio.
// Tudo o que as páginas /produtos mostram vem daqui. Para mudar preço, disponibilidade ou
// textos, edite este arquivo: nenhum componente de apresentação precisa ser alterado.
// Imports relativos com extensão .ts permitem rodar scripts de Node sobre este módulo.
import type { Faq } from "./site.ts";

export type ProductDivision = "tap" | "configurator";
export type Availability = "sob-encomenda" | "em-validacao" | "em-desenvolvimento";
export type GalleryKind = "photo" | "mockup" | "screenshot";

export const catalogConfig = {
  priceNote: "Sem tabela de preços: o valor é combinado conforme modelo, arte, quantidade e prazo.",
} as const;

export const availabilityLabels: Record<Availability, string> = {
  "sob-encomenda": "Sob encomenda",
  "em-validacao": "Em validação comercial",
  "em-desenvolvimento": "Em desenvolvimento",
};

export const divisionInfo: Record<ProductDivision, { name: string; tagline: string; path: string; summary: string }> = {
  tap: {
    name: "Gorod Tap",
    tagline: "Um toque. Novas possibilidades.",
    path: "/produtos/gorod-tap",
    summary: "Produtos físicos inteligentes que conectam pessoas a experiências digitais por NFC e QR Code.",
  },
  configurator: {
    name: "Gorod Configurator",
    tagline: "Seu produto. Do jeito que seu cliente imagina.",
    path: "/produtos/gorod-configurator",
    summary: "Visualização e personalização interativa de produtos em 3D, direto no navegador, com prova de medidas em realidade aumentada.",
  },
};

export type GalleryItem = { kind: GalleryKind; src: string; alt: string; caption: string; authorized: boolean };

export type Product = {
  id: string;
  slug: string;
  name: string;
  division: ProductDivision;
  category: string;
  shortDescription: string;
  description: string[];
  features: string[];
  /** Medidas aproximadas. Só mostre "confirmed: true" depois de medir o produto final. */
  dimensions?: { widthCm: number; heightCm: number; confirmed: boolean };
  availability: Availability;
  audience: string[];
  customization: string[];
  applications: string[];
  /** Fotos, mockups e capturas. Vazio = o site mostra uma ilustração esquemática identificada. */
  gallery: GalleryItem[];
  /** Mockup usado nos cards; não substitui uma foto real na galeria. */
  thumbnail?: { src: string; alt: string };
  /** Avisos de transparência exibidos na página do produto. */
  limits?: string[];
  faq: Faq[];
  related: string[];
  seo: { title: string; description: string };
  /** Mensagem pré-pronta do WhatsApp. {produto} é substituído pelo nome. */
  quoteMessage: string;
};

const nfcQrFaq: Faq = {
  q: "Funciona em qualquer celular?",
  a: "A leitura por aproximação exige um smartphone com NFC ativado. O QR Code, presente no mesmo produto, cobre quem não tem NFC.",
};

export const products: Product[] = [
  {
    id: "tap-essential",
    slug: "essential",
    name: "Gorod Tap Essential",
    division: "tap",
    category: "Display NFC",
    shortDescription: "Display NFC compacto e padronizado para pedir avaliações e abrir seu contato com um toque.",
    description: [
      "Um display pequeno e discreto para o balcão. O cliente aproxima o celular, ou escaneia o QR Code, e chega ao destino que você escolher: a página de avaliações do Google, o Instagram, o WhatsApp ou outro link.",
      "Pensado para quem quer começar simples: formato padronizado, personalização enxuta e pronta para uso.",
    ],
    features: ["Formato retangular padronizado", "NFC e QR Code no mesmo produto", "Base de apoio", "Personalização simplificada", "Destino configurável: avaliações do Google ou outro link"],
    dimensions: { widthCm: 7, heightCm: 10, confirmed: false },
    availability: "em-validacao",
    audience: ["Pequenos estabelecimentos", "Profissionais autônomos", "Barbearias", "Salões de beleza"],
    customization: ["Nome do estabelecimento", "Destino do toque e do QR Code", "Texto de chamada"],
    applications: ["Pedir avaliações no Google", "Levar ao Instagram", "Abrir conversa no WhatsApp"],
    thumbnail: { src: "/images/products/gorod-tap-essential.webp", alt: "Mockup da plaquinha NFC compacta Essential, retangular e preta" },
    gallery: [],
    faq: [
      nfcQrFaq,
      { q: "Posso trocar o destino depois?", a: "O QR Code impresso é fixo. Quando o destino puder ser alterado depois, isso será combinado no orçamento, porque depende de como o link é configurado." },
      { q: "As medidas são definitivas?", a: "São aproximadas e serão confirmadas com o produto final." },
    ],
    related: ["business", "signature", "menu"],
    seo: { title: "Gorod Tap Essential — display NFC para avaliações e contato em Belém", description: "Display NFC e QR Code compacto para barbearias, salões e profissionais autônomos. Orçamento sob medida." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de solicitar um orçamento para meu estabelecimento.",
  },
  {
    id: "tap-business",
    slug: "business",
    name: "Gorod Tap Business",
    division: "tap",
    category: "Display NFC",
    shortDescription: "Display inteligente com a identidade da sua empresa, em formato padronizado.",
    description: [
      "Maior que o Essential, com espaço para o logotipo, as cores e a comunicação da sua marca. O formato de corte é padronizado, o que mantém o prazo e o custo previsíveis.",
      "Indicado para quem recebe clientes todos os dias e quer transformar o atendimento em avaliação, contato ou pedido.",
    ],
    features: ["Logotipo e cores da empresa", "Formato de corte padronizado", "NFC e QR Code", "Base de apoio"],
    dimensions: { widthCm: 10, heightCm: 15, confirmed: false },
    availability: "em-validacao",
    audience: ["Restaurantes", "Clínicas", "Cafeterias", "Academias", "Lojas"],
    customization: ["Logotipo", "Cores da marca", "Texto e destino do toque e do QR Code"],
    applications: ["Avaliações do Google", "Redes sociais", "Contato e agendamento"],
    thumbnail: { src: "/images/products/gorod-tap-business.webp", alt: "Mockup da plaquinha NFC Business, com área para personalização de marca" },
    gallery: [],
    faq: [
      nfcQrFaq,
      { q: "Qual a diferença para o Essential?", a: "O Business é maior e leva a identidade visual da sua empresa. O Essential é compacto e mais simples." },
      { q: "Dá para pedir um formato diferente?", a: "Para formato exclusivo, veja o Gorod Tap Signature." },
    ],
    related: ["essential", "signature", "menu"],
    seo: { title: "Gorod Tap Business — display NFC personalizado com a sua marca", description: "Display NFC e QR Code com logotipo e cores da sua empresa para restaurantes, clínicas, cafeterias e lojas." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de solicitar um orçamento para minha empresa.",
  },
  {
    id: "tap-signature",
    slug: "signature",
    name: "Gorod Tap Signature",
    division: "tap",
    category: "Display NFC sob medida",
    shortDescription: "Projeto exclusivo: formato, arte e identidade do seu estabelecimento, com NFC e QR Code.",
    description: [
      "Para quem quer um objeto que pareça parte do ambiente. Formato exclusivo, arte própria e acabamento pensado para o seu espaço, com NFC e QR Code integrados.",
      "Cada projeto é desenhado sob medida. O valor depende da complexidade do formato e da arte.",
    ],
    features: ["Formatos exclusivos", "Arte personalizada", "Identidade visual do estabelecimento", "NFC e QR Code", "Personalização frente e verso, quando o projeto permitir", "Base de apoio", "Projeto visual sob medida"],
    availability: "sob-encomenda",
    audience: ["Restaurantes e gastronomia", "Hotelaria", "Lojas e boutiques", "Eventos"],
    customization: ["Formato do corte", "Arte e identidade visual", "Frente e verso", "Destino do toque e do QR Code"],
    applications: ["Avaliações do Google", "Instagram e redes sociais", "Cardápio ou catálogo digital"],
    thumbnail: { src: "/images/products/gorod-tap-signature.webp", alt: "Mockup da plaquinha NFC Signature, com recorte e arte personalizados" },
    gallery: [],
    faq: [
      nfcQrFaq,
      { q: "Quanto custa?", a: "Não há tabela fixa: formato, arte e quantidade definem o orçamento." },
      { q: "Quanto tempo leva?", a: "Depende do projeto e da produção. O prazo é informado no orçamento, antes da aprovação." },
    ],
    related: ["business", "menu", "memories"],
    seo: { title: "Gorod Tap Signature — display NFC totalmente personalizado em Belém", description: "Display NFC e QR Code com formato exclusivo e arte própria para restaurantes, hotéis e lojas. Orçamento sob medida." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de solicitar um orçamento para meu estabelecimento.",
  },
  {
    id: "tap-card",
    slug: "card",
    name: "Gorod Tap Card",
    division: "tap",
    category: "Cartão de visita inteligente",
    shortDescription: "Cartão de visita que compartilha seu perfil digital por aproximação.",
    description: [
      "Um cartão físico que leva, com um toque, a uma página digital com os seus contatos, redes e portfólio. Fica sempre atualizado: você muda a página, o cartão continua o mesmo.",
    ],
    features: ["Perfil profissional digital", "WhatsApp e redes sociais", "Portfólio e website", "Dados de contato", "Compartilhamento por aproximação"],
    availability: "em-validacao",
    audience: ["Profissionais autônomos", "Corretores e consultores", "Equipes comerciais"],
    customization: ["Arte do cartão", "Conteúdo da página do perfil"],
    applications: ["Networking", "Eventos", "Prospecção"],
    thumbnail: { src: "/images/products/gorod-tap-card.webp", alt: "Mockup do cartão de visita preto Gorod Tap Card com símbolo NFC" },
    gallery: [],
    faq: [nfcQrFaq, { q: "Quem não tem NFC consegue ver?", a: "Sim, pelo QR Code ou pelo link do perfil." }],
    related: ["pet", "memories"],
    seo: { title: "Gorod Tap Card — cartão de visita NFC em Belém", description: "Cartão de visita inteligente com perfil digital, WhatsApp e portfólio, compartilhado por aproximação. Orçamento sob medida." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de saber mais e solicitar um orçamento.",
  },
  {
    id: "tap-pet",
    slug: "pet",
    name: "Gorod Tap Pet",
    division: "tap",
    category: "Identificador para animais",
    shortDescription: "Identificador com NFC e QR Code que abre uma página com as informações que o tutor autorizar.",
    description: [
      "Quem encontra o animal aproxima o celular ou escaneia o QR Code e vê a página criada pelo tutor: nome, contato, informações relevantes e instruções.",
      "O tutor decide o que aparece. É um identificador, não um aparelho de localização.",
    ],
    features: ["Nome do animal", "Contato do tutor", "Informações relevantes, a critério do tutor", "Instruções em caso de perda", "Página digital personalizada"],
    availability: "em-validacao",
    audience: ["Tutores de cães e gatos", "Pet shops e veterinárias, como ponto de venda"],
    customization: ["Formato e arte da plaquinha", "Conteúdo da página do animal"],
    applications: ["Identificação", "Contato rápido em caso de perda"],
    thumbnail: { src: "/images/products/gorod-tap-pet.webp", alt: "Mockup da medalha redonda Gorod Tap Pet presa a uma coleira preta" },
    gallery: [],
    limits: ["Não é um rastreador GPS.", "Não informa a localização do animal em tempo real."],
    faq: [
      { q: "É um rastreador GPS?", a: "Não. O Gorod Tap Pet é um identificador: ele só mostra a página do animal para quem o encontrar e aproximar o celular ou escanear o QR Code." },
      { q: "Meus dados ficam públicos?", a: "Aparece apenas o que você autorizar na página do animal." },
      nfcQrFaq,
    ],
    related: ["card", "memories"],
    seo: { title: "Gorod Tap Pet — identificador NFC para cães e gatos", description: "Plaquinha com NFC e QR Code que abre a página do animal com as informações autorizadas pelo tutor. Não é rastreador GPS." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de saber mais e solicitar um orçamento.",
  },
  {
    id: "tap-memories",
    slug: "memories",
    name: "Gorod Tap Memories",
    division: "tap",
    category: "Presentes e datas especiais",
    shortDescription: "Objetos personalizados que abrem uma lembrança digital: playlist, mensagem, álbum ou foto.",
    description: [
      "Um presente físico que guarda algo digital. Ao aproximar o celular, a pessoa abre a playlist, a mensagem, o álbum ou o vídeo escolhido para a ocasião.",
    ],
    features: ["Plaquinhas de casal", "Playlists do Spotify", "Mensagens personalizadas", "Álbuns digitais e fotografias", "Aniversários, casamentos e eventos"],
    availability: "em-validacao",
    audience: ["Casais", "Famílias", "Noivos e organizadores de eventos"],
    customization: ["Arte e formato", "Conteúdo digital da lembrança"],
    applications: ["Presentes", "Datas comemorativas", "Eventos e casamentos"],
    thumbnail: { src: "/images/products/gorod-tap-memories.webp", alt: "Mockup da placa de lembranças Gorod Tap Memories com ilustração de álbum" },
    gallery: [],
    faq: [nfcQrFaq, { q: "Posso escolher qualquer playlist ou álbum?", a: "Sim, desde que seja um link que você possa compartilhar. O conteúdo é de responsabilidade de quem encomenda." }],
    related: ["signature", "pet"],
    seo: { title: "Gorod Tap Memories — presentes com NFC e QR Code personalizados", description: "Plaquinhas e objetos que abrem uma playlist, mensagem ou álbum com um toque. Para casais, aniversários e eventos." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de saber mais e solicitar um orçamento.",
  },
  {
    id: "tap-menu",
    slug: "menu",
    name: "Gorod Tap Menu",
    division: "tap",
    category: "Soluções para restaurantes",
    shortDescription: "NFC e QR Code para o cardápio, avaliações, redes sociais e pedidos do seu restaurante.",
    description: [
      "Um ponto de toque na mesa ou no balcão que leva o cliente ao que ele precisa: cardápio digital, avaliações do Google, Instagram, contato ou link de pedidos.",
      "Pode ser combinado com um site institucional e com a configuração do Perfil da Empresa no Google.",
    ],
    features: ["Cardápio digital", "Redes sociais", "Avaliações do Google", "Contato e links de pedidos", "Experiências personalizadas"],
    availability: "em-validacao",
    audience: ["Restaurantes", "Cafeterias", "Bares e lanchonetes"],
    customization: ["Arte do display", "Destinos do toque e do QR Code", "Cardápio digital, conforme o escopo"],
    applications: ["Mesa e balcão", "Delivery e retirada", "Reputação online"],
    thumbnail: { src: "/images/products/gorod-tap-menu.webp", alt: "Mockup da plaquinha de mesa Gorod Tap Menu em um restaurante" },
    gallery: [],
    faq: [nfcQrFaq, { q: "Vocês fazem o cardápio digital?", a: "Sim, como serviço à parte, conforme o escopo. Também funciona com o link de cardápio que você já usa." }],
    related: ["signature", "business", "essential"],
    seo: { title: "Gorod Tap Menu — cardápio digital NFC e QR Code para restaurantes em Belém", description: "NFC e QR Code para cardápio digital, avaliações e redes sociais do seu restaurante. Orçamento sob medida." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de solicitar um orçamento para meu restaurante.",
  },
  {
    id: "gorod-configurator",
    slug: "gorod-configurator",
    name: "Gorod Configurator",
    division: "configurator",
    category: "Personalização 3D",
    shortDescription: "Seu cliente vê, personaliza e confere as medidas do produto em 3D antes de comprar ou pedir orçamento.",
    description: [
      "Uma experiência interativa de visualização e personalização de produtos em 3D, que roda no navegador, sem instalar nada: garrafas, canetas, brindes corporativos, acrílicos, troféus e outras peças personalizáveis.",
      "Para produtos grandes, como geladeiras, fogões, armários e camas, a prova de medidas em realidade aumentada mostra o produto em tamanho real no ambiente do cliente antes da compra.",
      "O configurador genérico já funciona com um catálogo de demonstração; cada produto novo entra como configuração de dados.",
    ],
    features: ["Visualização em 360°", "Rotação e zoom", "Personalização de cores", "Nomes e textos", "Aplicação de logotipos", "Simulação de gravação a laser", "Visualização de materiais", "Novos produtos a partir de medidas ou modelo 3D", "Prova de medidas em realidade aumentada", "Integração com e-commerce"],
    availability: "em-desenvolvimento",
    audience: ["Fabricantes de personalizados", "Lojas virtuais", "Brindes corporativos", "Lojas de eletrodomésticos e móveis"],
    customization: ["Produto, materiais e cores", "Regras de personalização", "Integração com o seu site ou sistema"],
    applications: ["Orçamento interativo", "E-commerce de personalizados", "Demonstração de produto", "Conferência de medidas antes da compra"],
    thumbnail: { src: "/images/products/gorod-configurator-produto.webp", alt: "Mockup de uma garrafa genérica ao lado de seu modelo 3D e opções de cores" },
    gallery: [],
    faq: [
      { q: "Existe uma demonstração pública?", a: "A demonstração própria ainda não está publicada. Você pode solicitar uma demonstração comercial." },
      { q: "Quanto custa?", a: "Depende do produto, do número de variações e da integração. Definimos o escopo antes de qualquer valor." },
      { q: "Funciona no celular?", a: "O objetivo é funcionar em desktop e celular. O desempenho em cada aparelho é validado em cada projeto." },
      { q: "Dá para usar com produtos que não são garrafas?", a: "Sim. O configurador está sendo generalizado para canetas, brindes, acrílicos, troféus e outras peças. Cada novo produto parte das medidas ou de um modelo 3D." },
      { q: "Como funciona a prova de medidas em realidade aumentada?", a: "Pelo celular, o cliente vê o produto em tamanho real no próprio ambiente. O recurso está em desenvolvimento e a precisão depende do aparelho; as medidas devem ser confirmadas antes da compra." },
    ],
    related: [],
    seo: { title: "Gorod Configurator — configurador 3D e prova de medidas em realidade aumentada", description: "Visualização e personalização de produtos em 3D no navegador: garrafas, canetas, brindes, acrílicos e troféus. Prova de medidas em realidade aumentada para eletrodomésticos e móveis." },
    quoteMessage: "Olá! Conheci o {produto} pelo site e gostaria de solicitar uma demonstração e um orçamento.",
  },
];

export const tapProducts = products.filter((product) => product.division === "tap");

export function getProduct(division: ProductDivision, slug: string) {
  return products.find((product) => product.division === division && product.slug === slug);
}

export function productPath(product: Product) {
  return product.division === "configurator" ? divisionInfo.configurator.path : `${divisionInfo.tap.path}/${product.slug}`;
}

export function priceLabel() {
  return "Sob orçamento";
}

export function quoteMessage(product: Product) {
  return product.quoteMessage.replace("{produto}", product.name);
}

/** Link do formulário, já com o serviço e o produto preenchidos. */
export function quotePath(product: Product, extra: Record<string, string> = {}) {
  const params = new URLSearchParams({ servico: product.division, produto: product.id, ...extra });
  return `/contato?${params.toString()}`;
}

/** Capacidades do Gorod Configurator, separando o que já foi demonstrado do que é sob desenvolvimento. */
export const configuratorCapabilities: { label: string; state: "demonstrado" | "sob-desenvolvimento" }[] = [
  { label: "Visualização tridimensional", state: "demonstrado" },
  { label: "Rotação e zoom", state: "demonstrado" },
  { label: "Personalização nominal", state: "demonstrado" },
  { label: "Personalização de cores", state: "demonstrado" },
  { label: "Aplicação de logotipos", state: "demonstrado" },
  { label: "Simulação de gravação em 360°", state: "demonstrado" },
  { label: "Escolha de fonte, posição e tamanho da gravação", state: "demonstrado" },
  { label: "Galeria de ícones para gravação", state: "demonstrado" },
  { label: "Visualização de materiais (fosco, brilhante, inox)", state: "demonstrado" },
  { label: "Regras de produção: área gravável e zonas protegidas", state: "demonstrado" },
  { label: "Arquivos de produção (300 dpi e SVG)", state: "demonstrado" },
  { label: "Impressão UV colorida", state: "sob-desenvolvimento" },
  { label: "Orçamento com quantidade e preço", state: "sob-desenvolvimento" },
  { label: "Integração com e-commerce", state: "sob-desenvolvimento" },
  { label: "Novos produtos a partir de medidas ou modelo 3D", state: "sob-desenvolvimento" },
  { label: "Prova de medidas em realidade aumentada", state: "sob-desenvolvimento" },
];

/**
 * Demonstração interativa publicada do Gorod Configurator. Deixe undefined enquanto não houver
 * um endereço público no ar: o botão "Experimentar" só aparece quando houver URL.
 */
export const configuratorLiveDemoUrl: string | undefined = "https://gorod-configurator.vercel.app";

export const configuratorDemoVideo = {
  visible: true,
  src: "/videos/gorod-configurator-demo.mp4",
  poster: "/videos/gorod-configurator-demo-poster.jpg",
  label: "Gravação de tela do Gorod Configurator: um copo térmico em 3D muda de cor, recebe um nome em fonte cursiva e um ícone gravados; depois o modelo troca para uma garrafa térmica.",
  caption: "Gravação de tela do Gorod Configurator com o catálogo de demonstração: modelos genéricos, sem marca de terceiros.",
} as const;

export const configuratorSegments = ["Garrafas térmicas", "Copos e growlers", "Canetas e brindes corporativos", "Acrílicos", "Troféus", "Placas personalizadas", "Produtos com gravação a laser", "Joalherias", "Eletrodomésticos", "Móveis e colchões", "E-commerces de produtos personalizáveis"];
export const configuratorModalities = [
  ["Configurador 3D independente", "Uma página própria para o seu produto, com link compartilhável."],
  ["Integrado ao site do cliente", "Embutido no seu site ou loja virtual."],
  ["Experiência white-label", "Com a sua marca, sem referência à Gorod."],
  ["Desenvolvimento sob medida", "Para produtos e regras de personalização específicos."],
  ["Integração com sistemas comerciais", "Orçamento, pedido e produção conectados ao que você já usa."],
] as const;

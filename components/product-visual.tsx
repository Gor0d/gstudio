import type { Product } from "@/content/catalog";

type Variant = "display" | "card" | "tag" | "plaque" | "menu" | "configurator";

const variantBySlug: Record<string, Variant> = { essential: "display", business: "display", signature: "plaque", card: "card", pet: "tag", memories: "plaque", menu: "menu", "gorod-configurator": "configurator" };

function Waves({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} className="ps-accent" fill="none" strokeWidth="2.2" strokeLinecap="round">
    <circle cx="0" cy="0" r="3" fill="currentColor" stroke="none" />
    <path d="M9 -9 A13 13 0 0 1 9 9" /><path d="M17 -16 A22 22 0 0 1 17 16" /><path d="M25 -23 A31 31 0 0 1 25 23" />
  </g>;
}

function Dimension({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label: string }) {
  const horizontal = y1 === y2;
  return <g className="ps-dim" strokeWidth="1">
    <line x1={x1} y1={y1} x2={x2} y2={y2} />
    {horizontal ? <><line x1={x1} y1={y1 - 5} x2={x1} y2={y1 + 5} /><line x1={x2} y1={y2 - 5} x2={x2} y2={y2 + 5} /><text x={(x1 + x2) / 2} y={y1 + 16} textAnchor="middle">{label}</text></>
      : <><line x1={x1 - 5} y1={y1} x2={x1 + 5} y2={y1} /><line x1={x2 - 5} y1={y2} x2={x2 + 5} y2={y2} /><text x={x1 - 10} y={(y1 + y2) / 2} textAnchor="end" dominantBaseline="middle">{label}</text></>}
  </g>;
}

/** Ilustração esquemática (não é fotografia). Serve de placeholder até existirem fotos reais autorizadas. */
export function ProductSchematic({ product, caption = true }: { product: Pick<Product, "slug" | "name" | "dimensions" | "division">; caption?: boolean }) {
  const variant = variantBySlug[product.slug] ?? "display";
  const dims = product.dimensions;
  const dimLabel = (value: number) => `≈ ${value} cm`;
  return <figure className="product-visual">
    <svg viewBox="0 0 400 300" role="img" aria-label={`Ilustração esquemática do ${product.name}. Não é uma fotografia.`}>
      <rect x="0.5" y="0.5" width="399" height="299" className="ps-frame" />
      {variant === "display" && <>
        <rect x="140" y="50" width="120" height="170" rx="6" className="ps-body" />
        <rect x="156" y="70" width="88" height="22" className="ps-line" /><text x="200" y="85" textAnchor="middle" className="ps-text">SUA MARCA</text>
        <Waves x={182} y={140} size={0.9} />
        <rect x="205" y="160" width="30" height="30" className="ps-line" /><text x="220" y="179" textAnchor="middle" className="ps-text">QR</text>
        <path d="M120 220 H280 L268 238 H132 Z" className="ps-base" />
        {dims && <><Dimension x1={140} y1={262} x2={260} y2={262} label={dimLabel(dims.widthCm)} /><Dimension x1={108} y1={50} x2={108} y2={220} label={dimLabel(dims.heightCm)} /></>}
      </>}
      {variant === "plaque" && <>
        <path d="M120 70 Q200 40 292 62 Q312 130 296 212 Q205 236 112 214 Q96 140 120 70Z" className="ps-body" />
        <text x="204" y="104" textAnchor="middle" className="ps-text">ARTE SOB MEDIDA</text>
        <Waves x={170} y={150} size={0.9} />
        <rect x="226" y="132" width="34" height="34" className="ps-line" /><text x="243" y="153" textAnchor="middle" className="ps-text">QR</text>
        <path d="M130 222 H290 L278 240 H142 Z" className="ps-base" />
      </>}
      {variant === "menu" && <>
        <rect x="120" y="60" width="160" height="160" rx="4" className="ps-body" />
        <line x1="140" y1="95" x2="260" y2="95" className="ps-line" /><line x1="140" y1="115" x2="240" y2="115" className="ps-line" /><line x1="140" y1="135" x2="250" y2="135" className="ps-line" />
        <Waves x={150} y={185} size={0.8} />
        <rect x="226" y="160" width="34" height="34" className="ps-line" /><text x="243" y="181" textAnchor="middle" className="ps-text">QR</text>
        <path d="M110 220 H290 L278 238 H122 Z" className="ps-base" />
      </>}
      {variant === "card" && <>
        <rect x="95" y="85" width="210" height="132" rx="8" className="ps-body" />
        <circle cx="140" cy="125" r="14" className="ps-line" />
        <line x1="170" y1="118" x2="260" y2="118" className="ps-line" /><line x1="170" y1="134" x2="235" y2="134" className="ps-line" />
        <Waves x={240} y={185} size={0.8} />
      </>}
      {variant === "tag" && <>
        <circle cx="200" cy="170" r="62" className="ps-body" />
        <circle cx="200" cy="96" r="12" className="ps-line" />
        <text x="200" y="146" textAnchor="middle" className="ps-text">NOME DO ANIMAL</text>
        <Waves x={176} y={182} size={0.8} />
        <rect x="214" y="168" width="28" height="28" className="ps-line" /><text x="228" y="187" textAnchor="middle" className="ps-text">QR</text>
      </>}
      {variant === "configurator" && <>
        <path d="M200 70 L290 112 L290 208 L200 250 L110 208 L110 112 Z" className="ps-body" />
        <path d="M110 112 L200 154 L290 112 M200 154 V250" className="ps-line" fill="none" />
        <ellipse cx="200" cy="160" rx="150" ry="38" className="ps-orbit" fill="none" />
        <circle cx="350" cy="160" r="5" className="ps-dot" />
        <text x="200" y="282" textAnchor="middle" className="ps-text">ROTAÇÃO · ZOOM · PERSONALIZAÇÃO</text>
      </>}
    </svg>
    {caption && <figcaption>Ilustração esquemática. Fotografias reais serão publicadas após a produção.{dims && !dims.confirmed ? " Medidas aproximadas, a confirmar." : ""}</figcaption>}
  </figure>;
}

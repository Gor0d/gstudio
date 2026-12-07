import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Product, availabilityLabels, priceLabel, productPath } from "@/content/catalog";
import { ProductSchematic } from "@/components/product-visual";

export function ProductCard({ product }: { product: Product }) {
  const photo = product.gallery.find((item) => item.authorized);
  return <article className="product-card">
    <Link href={productPath(product)} className="product-card-visual" aria-label={`Ver ${product.name}`}>
      {photo ? <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 760px) 92vw, 380px" /> : <ProductSchematic product={product} caption={false} />}
    </Link>
    <div className="product-card-copy">
      <div className="product-card-meta"><span className="stage-badge">{availabilityLabels[product.availability]}</span><span className="mono">{product.category}</span></div>
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      <p>{product.shortDescription}</p>
      <div className="product-card-foot"><strong>{priceLabel(product)}</strong><Link className="text-link" href={productPath(product)}>Ver detalhes <ArrowUpRight size={15} /></Link></div>
    </div>
  </article>;
}

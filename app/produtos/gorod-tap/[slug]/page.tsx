import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { getProduct, productPath, tapProducts } from "@/content/catalog";
import { commercialMetadata } from "@/lib/metadata";

export function generateStaticParams() { return tapProducts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct("tap", slug);
  return product ? commercialMetadata(product.seo.title, product.seo.description, productPath(product)) : {};
}

export default async function TapProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct("tap", slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

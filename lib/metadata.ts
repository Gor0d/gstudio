import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "@/content/site";

export function commercialMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: `${SITE_URL}${path}` }, openGraph: { title: `${title} — Gorod Studio`, description, url: `${SITE_URL}${path}`, type: "website", locale: "pt_BR", siteName: "Gorod Studio", images: [OG_IMAGE] } };
}

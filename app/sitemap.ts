import type { MetadataRoute } from "next";
import { divisionInfo, products, productPath } from "@/content/catalog";
import { publicProjects } from "@/content/projects";
import { divisions, SITE_URL } from "@/content/site";
import { solutions } from "@/content/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/produtos", divisionInfo.tap.path, ...products.map(productPath),
    "/solucoes", ...solutions.map((solution) => `/solucoes/${solution.slug}`),
    "/servicos", ...divisions.map((division) => `/servicos/${division.slug}`),
    "/precos", "/gorod-ai", "/projetos", ...publicProjects.map((project) => `/projetos/${project.slug}`),
    "/sobre", "/contato", "/privacidade",
  ];
  return [...new Set(paths)].map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : path.startsWith("/produtos") || path.startsWith("/solucoes") ? 0.8 : 0.7 }));
}

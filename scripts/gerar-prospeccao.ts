// Gera PROSPECCAO_COMERCIAL.md a partir dos dados do catálogo, para as URLs e textos nunca ficarem defasados.
// Uso: npm run prospeccao
import { writeFileSync } from "node:fs";
import { availabilityLabels, catalogConfig, divisionInfo, priceLabel, productPath, products } from "../content/catalog.ts";
import { segmentBundles } from "../content/segments.ts";
import { digitalPriceNote, solutionPriceLabel, solutions } from "../content/solutions.ts";
import { SITE_URL } from "../content/site.ts";

const url = (path: string, campaign?: string) => `${SITE_URL}${path}${campaign ? `?utm_source=prospeccao&utm_medium=mensagem&utm_campaign=${campaign}` : ""}`;
const lines: string[] = [];
const out = (text = "") => lines.push(text);

out("# Prospecção comercial — Gorod Studio");
out();
out("> Arquivo gerado por `npm run prospeccao` a partir de `content/`. Não edite à mão: altere os dados e gere de novo.");
out(`> Todos os links aceitam UTM. O formato recomendado para mensagens é \`?utm_source=prospeccao&utm_medium=mensagem&utm_campaign=<produto>\`.`);
out();
out("## Posicionamento");
out();
out("A Gorod Studio é uma empresa de tecnologia de Belém (PA) que desenvolve produtos próprios (Gorod Tap e Gorod Configurator) e soluções digitais sob medida (Gorod Digital), com atendimento presencial em Belém e remoto em todo o Brasil.");
out();
out("Regras para mensagens: não citar clientes sem autorização, não prometer resultados, não afirmar emissão fiscal e tratar valores como iniciais, nunca como orçamento definitivo.");
out();
out("## Produtos");
out();
for (const product of products) {
  const path = productPath(product);
  out(`### ${product.name}`);
  out();
  out(`- URL: ${url(path, product.slug)}`);
  out(`- Divisão: ${divisionInfo[product.division].name} · ${product.category}`);
  out(`- Valor: ${priceLabel(product)}${catalogConfig.showPrices && product.price?.visible ? " (inicial, sujeito a confirmação)" : ""}`);
  out(`- Disponibilidade: ${availabilityLabels[product.availability]}`);
  out(`- Descrição: ${product.shortDescription}`);
  out(`- Segmentos recomendados: ${product.audience.join("; ")}`);
  if (product.limits) out(`- Atenção: ${product.limits.join(" ")}`);
  out();
}
out("## Soluções digitais (Gorod Digital)");
out();
for (const solution of solutions) {
  out(`### ${solution.name}`);
  out();
  out(`- URL: ${url(`/solucoes/${solution.slug}`, solution.slug)}`);
  out(`- Valor: ${solutionPriceLabel(solution)}`);
  out(`- Problema que resolve: ${solution.problem}`);
  out(`- Descrição: ${solution.intro}`);
  out(`- Segmentos recomendados: ${solution.audience.join("; ")}`);
  if (solution.notices) out(`- Atenção: ${solution.notices.join(" ")}`);
  out();
}
out(`> ${digitalPriceNote}`);
out();
out("## Combinações por segmento");
out();
for (const segment of segmentBundles) {
  out(`### ${segment.name}`);
  out();
  out(segment.summary);
  out();
  for (const offer of segment.offers) out(`- ${offer.label}: ${url(offer.href, segment.id)}`);
  out();
}
out("## Páginas gerais");
out();
for (const [label, path] of [["Produtos", "/produtos"], ["Gorod Tap", "/produtos/gorod-tap"], ["Soluções", "/solucoes"], ["Projetos", "/projetos"], ["Solicitar orçamento", "/contato"]] as const) out(`- ${label}: ${url(path)}`);
out();
writeFileSync(new URL("../PROSPECCAO_COMERCIAL.md", import.meta.url), lines.join("\n"));
console.log(`PROSPECCAO_COMERCIAL.md gerado (${lines.length} linhas).`);

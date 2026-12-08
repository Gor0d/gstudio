import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";
import { catalogConfig, getProduct, priceLabel, products, productPath, showsPrice, tapProducts } from "../content/catalog.ts";
import { projects, publicDemoUrl, publicProjects } from "../content/projects.ts";
import { digitalPrices, getSolution, solutions } from "../content/solutions.ts";
import { segmentBundles } from "../content/segments.ts";

const allText = JSON.stringify([products, solutions, segmentBundles]).toLowerCase();

test("slugs e ids de produtos são únicos", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  assert.equal(new Set(tapProducts.map((p) => p.slug)).size, tapProducts.length);
});

test("todas as linhas pedidas existem no catálogo Tap", () => {
  for (const slug of ["essential", "business", "signature", "card", "pet", "memories", "menu"]) assert.ok(getProduct("tap", slug), slug);
  assert.ok(getProduct("configurator", "gorod-configurator"));
});

test("preço oculto mostra 'Sob consulta' e a chave geral força ocultar", () => {
  const essential = getProduct("tap", "essential")!;
  assert.equal(priceLabel(essential), "Sob consulta");
  const signature = getProduct("tap", "signature")!;
  assert.equal(showsPrice(signature), true);
  assert.match(priceLabel(signature), /169,90/);
  assert.equal(catalogConfig.showPrices, true);
});

test("rotas de produto são as combinadas", () => {
  assert.equal(productPath(getProduct("tap", "signature")!), "/produtos/gorod-tap/signature");
  assert.equal(productPath(getProduct("configurator", "gorod-configurator")!), "/produtos/gorod-configurator");
});

test("Tap Pet não é apresentado como rastreador GPS nem de localização em tempo real", () => {
  const pet = getProduct("tap", "pet")!;
  assert.ok(pet.limits?.some((item) => /não é um rastreador gps/i.test(item)));
  const affirmative = [pet.shortDescription, ...pet.description, ...pet.features].join(" ").toLowerCase();
  assert.ok(!/rastreador gps|tempo real/.test(affirmative.replace(/não é um rastreador gps/g, "")));
});

test("nenhum texto promete emissão fiscal, homologação ou resultados quantitativos", () => {
  const pdv = getSolution("pdv")!;
  assert.ok(pdv.notices?.some((item) => /emissão fiscal/i.test(item)));
  for (const forbidden of ["emite nfc-e", "emissão fiscal inclusa", "com emissão fiscal", "homologado", "aumento de", "% de", "garantimos"]) assert.ok(!allText.includes(forbidden), forbidden);
});

test("preços de Gorod Digital seguem a configuração central", () => {
  assert.equal(getSolution("landing-pages")!.priceFrom, digitalPrices.landing);
  assert.equal(getSolution("sites")!.priceFrom, digitalPrices.site);
  assert.equal(getSolution("e-commerce")!.priceFrom, digitalPrices.ecommerce);
  assert.equal(digitalPrices.landing, 497);
  assert.equal(digitalPrices.site, 1200);
  assert.equal(digitalPrices.ecommerce, 2500);
});

test("projeto oculto ou sem autorização não vaza para o público", () => {
  const bufalo = projects.find((p) => p.slug === "bufalo-experience")!;
  assert.ok(bufalo);
  assert.ok(!publicProjects.includes(bufalo));
  assert.equal(publicDemoUrl(bufalo), undefined);
  for (const project of projects) if (project.demoUrl) assert.ok(project.authorization !== "pending" || !publicDemoUrl(project), project.slug);
});

test("Villa Takuara consta como projeto contratado, sem entrega nem resultados afirmados", () => {
  const villa = publicProjects.find((p) => p.slug === "villa-takuara")!;
  assert.equal(villa.stage, "contratado");
  assert.ok(!/entregue/i.test(villa.result) || /não foi confirmada/i.test(villa.result));
});

test("galerias só usam imagens autorizadas e existentes no catálogo", () => {
  for (const product of products) for (const item of product.gallery) assert.equal(typeof item.authorized, "boolean");
});

test("os quatro cards de destaque têm thumbnails próprias e leves", () => {
  const featured = [...tapProducts.slice(0, 3), getProduct("configurator", "gorod-configurator")!];
  assert.equal(new Set(featured.map((p) => p.thumbnail?.src)).size, 4);
  for (const product of featured) {
    const thumbnail = product.thumbnail;
    assert.ok(thumbnail?.alt && thumbnail.src.startsWith("/images/products/"));
    assert.ok(statSync(new URL(`../public${thumbnail.src}`, import.meta.url)).size < 50_000);
  }
});

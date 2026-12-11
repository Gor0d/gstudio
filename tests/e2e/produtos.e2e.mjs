// Suíte E2E do catálogo. Requer um servidor rodando em http://localhost:3000 (npm run build:vercel && npx next start) e o pacote playwright-core:
//   npm i --no-save playwright-core
//   node tests/e2e/produtos.e2e.mjs docs/capturas   (BROWSER_PATH aponta o Edge/Chrome)
import { chromium } from "playwright-core";
import fs from "node:fs";
const OUT = process.argv[2], BASE = "http://localhost:3000";
const b = await chromium.launch({ executablePath: process.env.BROWSER_PATH ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const results = [];
const ok = (name, pass, detail = "") => { results.push({ name, pass, detail }); console.log(pass ? "PASS" : "FAIL", name, detail); };
const pages = [["home", "/"], ["produtos", "/produtos"], ["tap", "/produtos/gorod-tap"], ["tap-signature", "/produtos/gorod-tap/signature"], ["tap-essential", "/produtos/gorod-tap/essential"], ["tap-pet", "/produtos/gorod-tap/pet"], ["configurator", "/produtos/gorod-configurator"], ["solucoes", "/solucoes"], ["solucao-pdv", "/solucoes/pdv"], ["solucao-landing", "/solucoes/landing-pages"], ["solucao-nfse", "/solucoes/emissor-nfse"], ["solucao-rt", "/solucoes/calculadora-reforma-tributaria"], ["projetos", "/projetos"], ["projeto-villa", "/projetos/villa-takuara"], ["contato-tap", "/contato?servico=tap&produto=tap-signature&utm_source=prospeccao&utm_medium=whatsapp"]];
for (const [label, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: label === "mobile", deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", e => errors.push(String(e).slice(0, 160)));
  p.on("console", m => { if (m.type() === "error") errors.push(m.text().slice(0, 160)); });
  for (const [name, path] of pages) {
    errors.length = 0;
    await p.goto(BASE + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(900);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(`${label} ${name}: sem scroll horizontal`, overflow <= 1, `overflow=${overflow}`);
    ok(`${label} ${name}: sem erros de console`, errors.length === 0, errors.join(" | "));
    await p.screenshot({ path: `${OUT}/${label}-${name}.png`, fullPage: label === "desktop" ? false : false });
  }
  await ctx.close();
}
// Fluxos (desktop)
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(BASE + "/produtos/gorod-tap/signature", { waitUntil: "networkidle" });
const html = await p.content();
ok("Signature sem preço publicado (Sob orçamento)", html.includes("Sob orçamento") && !/R\$\s?\d/.test(html));
const wa = await p.locator("a[href^='https://wa.me/']").first().getAttribute("href");
ok("CTA WhatsApp contextualizado", decodeURIComponent(wa).includes("Gorod Tap Signature") && wa.includes("5591982837669"), decodeURIComponent(wa).slice(0, 120));
await p.goto(BASE + "/produtos/gorod-tap/essential", { waitUntil: "networkidle" });
ok("Essential sem preço publicado", (await p.content()).includes("Sob orçamento") && !(await p.content()).includes("79,90"));
await p.goto(BASE + "/produtos/gorod-tap/pet", { waitUntil: "networkidle" });
const pet = await p.content();
ok("Pet declara que não é rastreador GPS", pet.includes("Não é um rastreador GPS"));
await p.goto(BASE + "/projetos", { waitUntil: "networkidle" });
const proj = await p.content();
ok("Projetos ocultos não aparecem em /projetos", !proj.includes("publicVisible"));
ok("Villa Takuara aparece com status Projeto contratado", proj.includes("Villa Takuara") && proj.includes("Projeto contratado"));
await p.goto(BASE + "/produtos/gorod-configurator", { waitUntil: "networkidle" });
const cfg = await p.content();
ok("Configurator não aponta para URL de demonstração inexistente", !cfg.includes("vercel.app/\""));
ok("Configurator separa demonstrado de sob desenvolvimento", cfg.includes("Funciona na demonstração") && cfg.includes("Sob desenvolvimento"));
for (const path of ["/", "/produtos", "/solucoes", "/solucoes/landing-pages", "/solucoes/sites"]) {
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  ok(`Sem "a partir de R$" em ${path}`, !/a partir de R\$/i.test(await p.content()));
}
await p.goto(BASE + "/precos", { waitUntil: "networkidle" });
ok("/precos redireciona para /solucoes", new URL(p.url()).pathname === "/solucoes", p.url());
await p.goto(BASE + "/solucoes/calculadora-reforma-tributaria", { waitUntil: "networkidle" });
const rt = await p.content();
ok("Calculadora credita a Receita Federal e linka o repositório oficial", rt.includes("Receita Federal") && rt.includes("github.com/ReceitaFederal/calculadora-rtc-regime-regular"));
await p.goto(BASE + "/solucoes/emissor-nfse", { waitUntil: "networkidle" });
const nf = await p.content();
ok("Emissor NFS-e delimita escopo (Belém, sem NF-e/NFC-e)", nf.includes("Belém") && nf.includes("NF-e e NFC-e"));
// Formulário
await p.goto(BASE + "/contato?servico=tap&produto=tap-signature&utm_source=prospeccao&utm_medium=whatsapp", { waitUntil: "networkidle" });
ok("Form: serviço pré-selecionado", (await p.locator("#service").inputValue()) === "tap");
ok("Form: produto de interesse exibido", (await p.content()).includes("Produto de interesse"));
ok("Form: campos de quantidade e personalização visíveis", await p.locator("#quantity").isVisible() && await p.locator("#customization").isVisible());
const msg = await p.locator("#message").inputValue();
ok("Form: mensagem pré-preenchida com o produto", msg.includes("Gorod Tap Signature"), msg);
await p.locator("#message").fill("");
await p.getByRole("button", { name: /Enviar pelo WhatsApp|WhatsApp/ }).first().click();
await p.waitForTimeout(500);
const errs = await p.locator(".field-error").allTextContents();
ok("Form: validação mostra erros acessíveis", errs.length >= 2, errs.join(" | "));
ok("Form: aria-invalid no campo com erro", (await p.locator("[aria-invalid='true']").count()) >= 1);
await p.screenshot({ path: `${OUT}/desktop-contato-erros.png` });
await p.waitForTimeout(800); await p.fill("#name", "Teste Automatizado"); await p.fill("#phone", "(91) 98888-7777"); await p.fill("#quantity", "3"); await p.fill("#message", "Quero três displays para o meu restaurante.");
await p.check("input[name='consent']");
const [popup] = await Promise.all([ctx.waitForEvent("page", { timeout: 6000 }).catch(() => null), p.locator("button[value='whatsapp']").click()]);
const url = popup ? decodeURIComponent(popup.url()).replace(/\+/g, " ") : "";
ok("Form: WhatsApp abre com mensagem estruturada (produto, quantidade, origem)", url.includes("Produto de interesse: Gorod Tap Signature") && url.includes("Quantidade: 3") && url.includes("utm_source=prospeccao"), url.slice(0, 240));
// Navegação
await p.goto(BASE + "/", { waitUntil: "networkidle" });
for (const [label, href] of [["Produtos", "/produtos"], ["Soluções", "/solucoes"], ["Projetos", "/projetos"], ["Sobre", "/sobre"], ["Contato", "/contato"]]) {
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  await p.locator(".desktop-nav a", { hasText: label }).first().click();
  await p.waitForTimeout(2500);
  ok(`Nav: ${label} → ${href}`, new URL(p.url()).pathname === href, p.url());
}
await p.goto(BASE + "/", { waitUntil: "networkidle" });
const hero = await p.locator("h1").first().textContent();
ok("Home: headline comercial", /Tecnologia que.*transforma.*neg/i.test(hero?.replace(/\s+/g, " ") ?? ""), hero);
ok("Home: CTAs primário e secundário", await p.getByRole("link", { name: /Explorar soluções/ }).first().isVisible() && await p.getByRole("link", { name: /Conhecer nossos projetos/ }).first().isVisible());
// Links internos
const hrefs = new Set();
for (const path of ["/", "/produtos", "/produtos/gorod-tap", "/produtos/gorod-configurator", "/solucoes", "/solucoes/pdv", "/projetos", "/contato"]) {
  await p.goto(BASE + path, { waitUntil: "domcontentloaded" });
  for (const h of await p.$$eval("a[href^='/']", as => as.map(a => a.getAttribute("href")))) hrefs.add(h.split("#")[0]);
}
const broken = [];
for (const h of hrefs) { if (!h) continue; const r = await ctx.request.get(BASE + h); if (r.status() >= 400) broken.push(`${h} → ${r.status()}`); }
ok(`Links internos (${hrefs.size} únicos) sem quebra`, broken.length === 0, broken.join(", "));
await b.close();
fs.writeFileSync(`${OUT}/resultado-testes.json`, JSON.stringify(results, null, 2));
console.log(`\n${results.filter(r => r.pass).length}/${results.length} aprovados`);

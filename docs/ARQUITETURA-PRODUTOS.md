# Arquitetura comercial: produtos, soluções e projetos

Branch: `feat/produtos-catalogo`. Versão anterior preservada em `backup/pre-produtos-v2` (snapshot completo da V2, inclusive o que estava sem commit).

## 1. Auditoria resumida

- **Stack preservada:** Next.js 16 (App Router), React 19, TypeScript, CSS próprio, GSAP/Lenis/Motion já existentes. Nenhuma dependência nova.
- **Preservado sem alteração:** identidade visual (logo Slash, Inter), cena e animações da home, `/api/leads` e o formulário com validação, consentimento e antispam, `/precos`, `/gorod-ai`, `/privacidade`, `/servicos/*`, páginas de projeto.
- **Estendido:** header, footer, home, `/solucoes`, `/projetos`, formulário de contato, sitemap, analytics (eventos), tipos de projeto.

## 2. Divisões comerciais

| Divisão | Onde vive | Fonte dos dados |
|---|---|---|
| Gorod Tap | `/produtos/gorod-tap` e `/produtos/gorod-tap/<slug>` | `content/catalog.ts` |
| Gorod Configurator | `/produtos/gorod-configurator` | `content/catalog.ts` |
| Gorod Digital | `/solucoes` e `/solucoes/<slug>` | `content/solutions.ts` |

A marca é uma só: as divisões usam os mesmos tokens, tipografia e componentes.

## 3. Rotas comerciais

| Rota | Conteúdo |
|---|---|
| `/` | Home: hero, produtos, serviços, segmentos, projetos, FAQ, CTA final |
| `/produtos` | Visão geral das duas linhas de produtos |
| `/produtos/gorod-tap` | Catálogo Gorod Tap |
| `/produtos/gorod-tap/essential` `business` `signature` `card` `pet` `memories` `menu` | Página de cada produto (mesmo template) |
| `/produtos/gorod-configurator` | Página comercial dedicada |
| `/solucoes` | Gorod Digital, explorador por segmento e soluções integradas |
| `/solucoes/landing-pages` `sites` `e-commerce` `pdv` `sistemas` `business-intelligence` `automacoes` `inteligencia-artificial` | Uma página por solução |
| `/projetos`, `/projetos/<slug>` | Portfólio com status; só projetos públicos |
| `/contato` | Orçamento; aceita `?servico=`, `?produto=`, `?solucao=`, `?acao=demonstracao`, `?projeto=` e `utm_*` |
| `/servicos/*`, `/gorod-ai` | Mantidos da V2 |
| `/solucoes/emissor-nfse` | Emissor de NFS-e integrado ao sistema do cliente |
| `/solucoes/calculadora-reforma-tributaria` | Implantação da calculadora oficial (Receita Federal) de CBS/IBS |
| `/precos` | Redireciona para `/solucoes` (preços não são publicados) |

## 4. Modelo de dados

Tudo o que as páginas exibem vem de arquivos em `content/`. Os componentes não têm preço nem texto de produto.

- `content/catalog.ts`: `Product` (id, slug, nome, divisão, categoria, descrições, características, dimensões com `confirmed`, disponibilidade, galeria com `authorized`, avisos, FAQ, relacionados, SEO, mensagem de WhatsApp). Também `catalogConfig` (chave geral de preços) e os dados do Configurator.
- `content/solutions.ts`: `Solution` e **`digitalPrices`**, a única fonte dos valores iniciais de Gorod Digital.
- `content/segments.ts`: combinações por segmento.
- `content/projects.ts`: `Project` com `stage`, `division`, `publicVisible`, `authorization`, `demoUrl`.

Os imports nesses arquivos são relativos com `.ts`, o que permite rodar scripts de Node sobre eles (ex.: `npm run prospeccao`).

## 5. Guias

### Adicionar um produto Tap
1. Em `content/catalog.ts`, acrescente um objeto ao array `products` (copie um existente). Use `division: "tap"` e um `slug` novo.
2. Se quiser uma ilustração própria, registre o `slug` em `variantBySlug` (`components/product-visual.tsx`).
3. Pronto: a página `/produtos/gorod-tap/<slug>`, o card, o sitemap e o `PROSPECCAO_COMERCIAL.md` (rode `npm run prospeccao`) passam a incluí-lo.

### Preços
O site **não publica preços**: todos os projetos e produtos são negociados e aparecem como "Sob orçamento". Não há campos de preço nos dados. A rota antiga `/precos` redireciona para `/solucoes` (`next.config.ts`). O texto padrão sobre orçamento fica em `digitalPriceNote` (`content/solutions.ts`) e `catalogConfig.priceNote` (`content/catalog.ts`). O formulário mantém a faixa de investimento como pergunta opcional ao cliente.

### Adicionar fotos reais de um produto
1. Coloque o arquivo em `public/images/produtos/<slug>/` (WebP/JPG, até ~200 KB).
2. Em `gallery`, acrescente `{ kind: "photo", src, alt, caption, authorized: true }`. Enquanto a galeria estiver vazia ou sem item autorizado, o site mostra a ilustração esquemática identificada como tal.
3. Separe sempre `photo` (foto real), `mockup` (conceito) e `screenshot` (captura de tela).

### Adicionar um case
1. Acrescente um `Project` em `content/projects.ts` com `stage` (`contratado`, `desenvolvimento`, `entregue`, `prototipo`, `produto-proprio`, `conceito`, `piloto`, `producao`, `estudo`).
2. Para ficar fora do site até autorização: `publicVisible: false` e `authorization: "pending"`. Ele some de listas, páginas, sitemap e contagens, e `demoUrl` nunca é exibida.
3. Ao receber autorização, troque para `publicVisible: true` e `authorization: "authorized"`.

### Adicionar uma solução Digital
Acrescente um item a `solutions` em `content/solutions.ts` (e o `service` correspondente ao serviço do formulário).

## 6. Orçamento e leads

- Os CTAs de produto oferecem **dois caminhos**: formulário já preenchido (`/contato?servico=tap&produto=<id>`) e WhatsApp com mensagem contextualizada (`{produto}` é substituído pelo nome).
- O formulário ganhou os serviços Tap e Configurator, campos opcionais de **quantidade** e **personalização** (aparecem só nesses serviços), o produto de interesse e a **origem** (`utm_source/medium/campaign`).
- A mensagem estruturada do WhatsApp inclui produto, quantidade, personalização e origem.
- O envio direto pelo site continua dependendo da configuração de Turnstile e webhook (ver `docs/COMMERCIAL-V2.md`). O site não afirma que um lead foi recebido quando só o WhatsApp foi aberto.
- Sem pagamento online, sem cadastro obrigatório.

## 7. SEO

Metadados únicos por página (título, descrição, canonical, Open Graph), com Belém e termos de busca naturais nos títulos de produto e solução. Sitemap com 42 URLs (só projetos públicos). JSON-LD de `BreadcrumbList` nas páginas de produto, `Service` nas soluções e `FAQPage` onde há FAQ. **Não há** `Product` com preço, avaliações nem endereço fictício.

## 8. Limitações conhecidas

- **Calculadora da Reforma Tributária:** o software é da Receita Federal (código aberto, MIT). A Gorod oferece implantação, integração e manutenção, com crédito e link para o repositório oficial.
- **Emissor de NFS-e:** a experiência é real (produção em Belém), mas o código entregue pertence ao cliente; cada novo cliente recebe uma implantação própria.

- **Sem fotos reais:** os produtos usam ilustração esquemática (identificada como não sendo fotografia). Não há QR Code desenhado, só um bloco rotulado "QR".
- **Medidas** de Essential e Business são aproximadas e aparecem como "a confirmar".
- **Navegação:** "Produtos" é um link para `/produtos`, não um menu suspenso com subitens (os subitens estão no rodapé e na página).
- **Configurator:** sem demonstração própria publicada; nenhum botão aponta para URL inexistente. A demonstração do protótipo (Búfalo) está oculta até autorização.
- **Villa Takuara** aparece como "Projeto contratado", sem imagens e sem resultados. Confirme a autorização para divulgar o nome do cliente.
- **Lighthouse e dispositivos reais** não foram medidos (ver relatório de testes).

## 9. Assets pendentes

| Asset | Para quê |
|---|---|
| Fotos reais dos displays Essential, Business e Signature | Galeria dos produtos |
| Fotos dos displays da Villa Takuara, após fabricação e autorização | Case |
| Autorização escrita para divulgar o nome Villa Takuara | Case |
| Medidas finais dos produtos | Remover o "a confirmar" |
| Foto/mockup de Card, Pet, Memories e Menu | Galeria |
| Autorização da Búfalo Growler para marca e demonstração | Tornar o protótipo público |
| URL da demonstração própria do Configurator | Botão de demonstração |
| URL pública do Gorod Configurator | Ativar o botão "Experimentar" (`configuratorLiveDemoUrl` em `content/catalog.ts`) |

## 10. Deploy

1. Revisar localmente: `npm run dev:vercel`.
2. Conferir: `npm run lint`, `npm run typecheck`, `npm run test:commercial`, `npm run build:vercel`.
3. Abrir PR da branch `feat/produtos-catalogo` e conferir a prévia da Vercel (formulário, celular).
4. O merge na `main` publica em produção (deploy automático). Variáveis (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET`) são opcionais para o site funcionar via WhatsApp e e-mail.
5. Depois do deploy, regenerar `PROSPECCAO_COMERCIAL.md` se os dados mudarem (`npm run prospeccao`).

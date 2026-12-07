# Atualização comercial V2

Implementação local na branch `feat/commercial-v2`. Nenhum commit, push ou deploy automático.

## Auditoria da base

- Next.js 16.3.4, React 19, TypeScript, estilos CSS próprios. Guias locais de Route Handlers, formulários, metadata e variáveis de ambiente consultados antes da implementação.
- Identidade preservada: verde, marfim, Inter, tipografia mono, painel Gorod, cenas GSAP, processo, galeria, briefing, preferências de movimento e navegação móvel.
- Rotas existentes preservadas: `/`, `/servicos`, quatro divisões, `/projetos`, dez cases, `/sobre`, `/contato` e `/concepts/casa-das-tortas` (não indexada).
- Capturas existentes em `public/images/projects` reutilizadas. Não foram copiados dados ou screenshots de repositórios assistenciais. Interfaces sem captura continuam identificadas como ilustrativas.
- Nenhuma biblioteca adicionada. Validação reutiliza Zod; envio utiliza `fetch`. A instalação segue `npm run install:ci` e o lockfile existente.
- O formulário anterior abria aplicativos externos. Agora existe uma rota de envio confirmado, com fallback explícito enquanto a integração não está configurada.
- O estado inicial do Git continha apenas `.claude/` não rastreada. Esse conteúdo foi preservado.

## Rotas e conteúdo

| Rota | Conteúdo |
| --- | --- |
| `/solucoes` | Filtros combinados por segmento e necessidade; exemplos associados aos cases |
| `/precos` | Gorod Web, Systems, AI e MaisFisio sob proposta |
| `/gorod-ai` | Serviços de IA e Operations Agent identificado como em desenvolvimento |
| `/privacidade` | Tratamento de contatos, canais, antispam e preferências de analytics |
| `/api/leads` | POST com validação, antispam e confirmação do destino comercial |

Os seis serviços e os planos são centralizados em `content/commercial.ts`. A referência antiga de site institucional foi atualizada para R$ 3.490 em `content/site.ts`, mantendo consistência entre FAQ, divisões e novos cards.

Componentes reutilizáveis: `ServiceCard`, `ServicesSection`, `PricingCard`, `CommercialCTA`, `SolutionExplorer`, `AgentPreview`, `Turnstile` e `CommercialAnalytics`. O `ProjectCard`, `ProjectVisual` e o layout dinâmico de cases foram reaproveitados.

## Evidências do portfólio

Revisão em 11/11/2026 por leitura dos repositórios conectados. Não significa execução das suítes ou validação operacional desses produtos.

| Case | Fonte examinada | Decisão |
| --- | --- | --- |
| MaisFisio HUB / FisioHUB | [README MaisFisio-HUB](https://github.com/Gor0d/MaisFisio-HUB/blob/main/README.md) | Identificado o repositório correspondente à implementação existente; outro repositório chamado FisioHUB possui stack diferente. Mantida classificação conservadora de piloto, sem nomes de organizações/unidades. |
| HonorMed | [README](https://github.com/Gor0d/HonorMed/blob/main/README.md) | Piloto publicado, sem cobrança ativa. Controle de produção de laudos, não emissão de laudos. |
| VetWave | README de `vetwave-laudos-veterin-rios` (privado) | Templates, animais, editor, imagens, imagem de assinatura e PDF por impressão documentados. Preservado piloto; sem alegação de certificação digital. |
| Ponto Digital Pro | README de `ponto-digital-pro` (privado) | Fluxos por perfil, OTP, PDFs e auditoria; arquivamento externo continua identificado como simulação. |
| VisionLOL | [README](https://github.com/Gor0d/VisionLOL/blob/main/README.md) | APIs, telemetria e visualização analítica documentadas; preservada classificação de piloto. |
| EconomIA | [README](https://github.com/Gor0d/economIA/blob/main/README.md) | Interface publicada, API e contratos OpenAPI/MCP documentados; nenhum número de modelos foi fixado no site. |
| Readmission ML | [README](https://github.com/Gor0d/hospital-readmission-ml/blob/main/README.md) | Estudo experimental. Removida afirmação numérica de desempenho não revalidada; sem recomendação clínica. |
| MEI SaaS | `prisma/schema.prisma`, `src/app/api/time-entries/route.ts`, `src/app/api/invoices/route.ts` (privado) | Horas, clientes, prestadores, isolamento por organização e vínculo transacional a faturas comprovados no código. Classificado como protótipo, sem alegar pagamentos ou emissão fiscal em operação. |

Plataforma de operações e PDV offline tiveram seus conteúdos existentes preservados, sem novas alegações. Não foram inventados métricas, clientes ou depoimentos. Os estágios conservadores devem ser alterados somente com evidência de operação.

## Integração comercial

Copie `.env.example` para `.env.local` no desenvolvimento. Cadastre as mesmas variáveis no ambiente de revisão da Vercel antes de construir a versão que habilitará o formulário.

| Variável | Visibilidade | Uso |
| --- | --- | --- |
| `LEAD_WEBHOOK_URL` | Servidor | URL HTTPS do CRM/automação com armazenamento persistente |
| `LEAD_WEBHOOK_SECRET` | Servidor | Bearer compartilhado com o destino |
| `TURNSTILE_SECRET_KEY` | Servidor | Validação do desafio |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Pública | Widget Turnstile com os domínios de revisão/produção autorizados |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Pública/opcional | ID GA4 `G-...`; vazio desabilita o carregamento do Google Analytics |
| `MAISFISIO_PRICING_APPROVED` | Servidor | Literal `true` somente após autorização comercial explícita; padrão `false` |

### Contrato do webhook

O destino precisa validar o Bearer, persistir o registro e deduplicar pelo header `Idempotency-Key` (UUID). Repetições devem devolver o mesmo comprovante sem criar novos registros. O formulário reutiliza o UUID nas tentativas sem alteração de campos. Não use uma automação que confirme antes de armazenar o contato.

```json
{
  "id": "uuid-da-solicitacao",
  "source": "gorod-studio",
  "receivedAt": "data-ISO",
  "privacyVersion": "2026-11-11",
  "lead": {
    "name": "Nome fictício",
    "company": "Empresa fictícia",
    "email": "pessoa@example.test",
    "phone": "",
    "service": "web",
    "budget": "Prefiro conversar",
    "deadline": "Sem urgência",
    "message": "Descrição fictícia da necessidade.",
    "consent": true,
    "project": ""
  }
}
```

Após persistir, responder com status 2xx e JSON `{"received":true,"id":"identificador-persistido"}`. Um 200 genérico, HTML, timeout, erro, redirecionamento ou comprovante sem ID não produz confirmação de sucesso no formulário. O endpoint não grava dados em disco efêmero da Vercel, não devolve o comprovante do CRM ao navegador e não registra conteúdo pessoal ou segredos em logs.

Proteções: origem da requisição, JSON, tamanho máximo de 20 KB, limites por campo, honeypot, Turnstile obrigatório com hostname e ação `lead` validados no servidor. O [widget](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/) usa renderização explícita; a [validação no servidor](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) é obrigatória. Configure também limites no destino para seu volume comercial.

Sem todas as quatro variáveis de envio, o formulário mantém os canais externos e informa que a confirmação ocorre nos aplicativos. Não existe simulação de recebimento. O recebimento real depende de contratar/configurar um destino persistente e executar o teste de ponta a ponta antes da publicação.

### Analytics

Eventos: `whatsapp_click`, `service_view`, `project_view`, `form_start`, `form_submit_confirmed`. O último só ocorre depois do comprovante do webhook. Eventos também são expostos como `gorod:analytics` após consentimento. Apenas identificadores de serviço/case entram no payload; mensagens e contatos não entram. O script do Google carrega apenas após consentimento e não dispara page view automática.

No GA4, desative a medição otimizada automática de formulários e cliques; este site envia os eventos explicitamente. Não configure captura de campos, URLs com query string ou identificadores de pessoas. Teste aceitação, recusa e retirada da autorização nas preferências de privacidade. Sem ID GA4 não há carregamento de analytics.

### MaisFisio

Os valores de referência ficam em módulo exclusivo do servidor, protegido por `server-only`. Sem aprovação, nem os números nem os planos com preços são enviados como props, HTML ou dados estruturados. Não use prefixo `NEXT_PUBLIC_`. Alterar a flag exige reconstruir as páginas estáticas; a aprovação comercial e a revisão da versão continuam necessárias.

## Revisão e publicação

Validações executadas nesta entrega: instalação com o lockfile atual, lint, build Vercel e checagem TypeScript aprovados; 17 testes do endpoint aprovados. No navegador Chrome local, conferidos layouts de desktop (1440 px), celular (390 px) e home em 320 px, filtros combinados/estado vazio, labels, foco nos erros, consentimento, contexto de serviço/case, encaminhamento WhatsApp e abertura/fechamento do menu por Escape. As verificações não incluem envio de um lead a um CRM real nem a operação do Turnstile com credenciais de produção.

O crawl local verificou 23 páginas do sitemap e o conceito existente (24 páginas), 52 links internos/âncoras, 404 para case inexistente, 405 para GET no endpoint e 503 quando não configurado. Os preços privados do MaisFisio não aparecem no HTML/RSC nem no módulo JavaScript público. As páginas de GitHub e políticas dos fornecedores foram consultadas; a disponibilidade do Instagram do conceito não pôde ser confirmada pelo ambiente. O encaminhamento de WhatsApp foi inspecionado sem enviar mensagens.

As capturas e relatórios de QA ficam em `outputs/commercial-v2/` (ignorados pelo Git). Não foi executado Lighthouse nem validada performance de produção na Vercel. A análise visual local não substitui a revisão comercial do responsável.

```powershell
npm.cmd run install:ci
npm.cmd run lint
npm.cmd run test:commercial
npm.cmd run build:vercel
npm.cmd run typecheck
npm.cmd run dev:vercel
```

Revise a home, as novas rotas, o menu móvel, os cases e o formulário no navegador. Para envio real, configure um destino de homologação e Turnstile, envie dados fictícios e confira o registro persistido e a deduplicação. Ajuste a retenção e os responsáveis pelo acesso no destino; confira a política de privacidade contra os fornecedores efetivamente escolhidos.

Depois da revisão e de autorização explícita do responsável, use o processo existente da Vercel. Esta implementação não executa publicação, não cria commits e não envia a branch ao GitHub.

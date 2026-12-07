# Gorod Studio

Site comercial da Gorod Studio — estratégia, design e engenharia para transformar processos e oportunidades de negócio em produtos digitais.

## Produção

https://gorod-studio.vercel.app

## Conteúdo

- apresentação comercial e serviços;
- portfólio com filtros por capacidade;
- páginas individuais para dez projetos, com estágios e evidências;
- soluções por segmento, preços de referência e apresentação da Gorod AI;
- proposta conceitual da Casa das Tortas em rota não indexada;
- contato via WhatsApp/e-mail e envio confirmado por webhook quando configurado;
- política de privacidade e analytics opcional com consentimento;
- sitemap, robots e metadata para SEO.

Os cases distinguem produtos próprios, projetos internos, concepts e estudos experimentais. Dados sensíveis, credenciais e identidades não autorizadas não devem ser adicionados ao repositório.

## Stack

- Next.js 16 e React 19;
- TypeScript;
- CSS responsivo próprio;
- Vercel para o deploy público;
- compatibilidade adicional com o runtime Vinext/Cloudflare Sites.

## Desenvolvimento

Requer Node.js 22.13 ou superior.

```bash
npm ci
npm run dev:vercel
```

Abra `http://localhost:3000`.

## Verificações

```bash
npm run lint
npm run test:commercial
npm run build:vercel
npm run typecheck
```

Para o runtime alternativo do Sites:

```bash
npm run dev
npm run build
```

## Estrutura principal

- `app/`: páginas, metadata e estilos;
- `components/`: navegação, cards, galerias e elementos de contato;
- `content/projects.ts`: conteúdo estruturado dos cases;
- `public/images/`: imagens e capturas sanitizadas dos projetos;
- `content/commercial.ts`: seis serviços, planos e vínculos comerciais;
- `docs/COMMERCIAL-V2.md`: auditoria, evidências, contrato do webhook e roteiro de revisão;
- `.env.example`: configuração de leads, antispam, analytics e autorização de preços.

## Revisão comercial V2

Novas rotas: `/solucoes`, `/precos`, `/gorod-ai`, `/privacidade` e `POST /api/leads`.

Consulte [a documentação da atualização](docs/COMMERCIAL-V2.md) antes de habilitar o envio direto. O destino comercial precisa persistir o lead antes de confirmar recebimento. Sem integração configurada, os canais WhatsApp e e-mail continuam disponíveis com informação explícita de que o envio ocorre no aplicativo.

Os preços do MaisFisio permanecem ocultos por padrão. A flag de autorização é exclusiva do servidor e só deve ser ativada após aprovação comercial.

## Deploy

O projeto está configurado em `vercel.json`. Primeiro revise a versão local e configure/teste as integrações no ambiente de revisão. Somente depois de autorização explícita, com o CLI autenticado:

```bash
vercel deploy --prod
```

## Catálogo de produtos e soluções

Veja `docs/ARQUITETURA-PRODUTOS.md` (arquitetura, guias para adicionar produtos, preços e cases), `docs/RELATORIO-TESTES-PRODUTOS.md` e `PROSPECCAO_COMERCIAL.md` (gerado por `npm run prospeccao`).

# Relatório de testes — catálogo de produtos e soluções

Executado em 11/12/2026 contra o **build de produção** local (`npm run build:vercel` + `next start`), em Edge controlado por Playwright, em desktop (1440×900) e celular (390×844).

## Resumo

| Verificação | Resultado |
|---|---|
| `npm run lint` | sem erros nem avisos |
| `npm run typecheck` (`tsc --noEmit`) | sem erros |
| `npm run build:vercel` | sucesso, 50 páginas estáticas |
| `npm run test:commercial` (leads + catálogo) | 26 de 26 aprovados (17 do endpoint de leads, 9 do catálogo) |
| Suíte E2E de navegador (`tests/e2e/produtos.e2e.mjs`) | **91 de 91 aprovados** |

## Suíte de navegador

Para cada uma das 15 páginas principais, em desktop e celular: ausência de scroll horizontal e de erros de console. Depois, os fluxos comerciais.

| | Verificação |
|---|---|
| ✅ | desktop home: sem scroll horizontal |
| ✅ | desktop home: sem erros de console |
| ✅ | desktop produtos: sem scroll horizontal |
| ✅ | desktop produtos: sem erros de console |
| ✅ | desktop tap: sem scroll horizontal |
| ✅ | desktop tap: sem erros de console |
| ✅ | desktop tap-signature: sem scroll horizontal |
| ✅ | desktop tap-signature: sem erros de console |
| ✅ | desktop tap-essential: sem scroll horizontal |
| ✅ | desktop tap-essential: sem erros de console |
| ✅ | desktop tap-pet: sem scroll horizontal |
| ✅ | desktop tap-pet: sem erros de console |
| ✅ | desktop configurator: sem scroll horizontal |
| ✅ | desktop configurator: sem erros de console |
| ✅ | desktop solucoes: sem scroll horizontal |
| ✅ | desktop solucoes: sem erros de console |
| ✅ | desktop solucao-pdv: sem scroll horizontal |
| ✅ | desktop solucao-pdv: sem erros de console |
| ✅ | desktop solucao-landing: sem scroll horizontal |
| ✅ | desktop solucao-landing: sem erros de console |
| ✅ | desktop solucao-nfse: sem scroll horizontal |
| ✅ | desktop solucao-nfse: sem erros de console |
| ✅ | desktop solucao-rt: sem scroll horizontal |
| ✅ | desktop solucao-rt: sem erros de console |
| ✅ | desktop projetos: sem scroll horizontal |
| ✅ | desktop projetos: sem erros de console |
| ✅ | desktop projeto-villa: sem scroll horizontal |
| ✅ | desktop projeto-villa: sem erros de console |
| ✅ | desktop contato-tap: sem scroll horizontal |
| ✅ | desktop contato-tap: sem erros de console |
| ✅ | mobile home: sem scroll horizontal |
| ✅ | mobile home: sem erros de console |
| ✅ | mobile produtos: sem scroll horizontal |
| ✅ | mobile produtos: sem erros de console |
| ✅ | mobile tap: sem scroll horizontal |
| ✅ | mobile tap: sem erros de console |
| ✅ | mobile tap-signature: sem scroll horizontal |
| ✅ | mobile tap-signature: sem erros de console |
| ✅ | mobile tap-essential: sem scroll horizontal |
| ✅ | mobile tap-essential: sem erros de console |
| ✅ | mobile tap-pet: sem scroll horizontal |
| ✅ | mobile tap-pet: sem erros de console |
| ✅ | mobile configurator: sem scroll horizontal |
| ✅ | mobile configurator: sem erros de console |
| ✅ | mobile solucoes: sem scroll horizontal |
| ✅ | mobile solucoes: sem erros de console |
| ✅ | mobile solucao-pdv: sem scroll horizontal |
| ✅ | mobile solucao-pdv: sem erros de console |
| ✅ | mobile solucao-landing: sem scroll horizontal |
| ✅ | mobile solucao-landing: sem erros de console |
| ✅ | mobile solucao-nfse: sem scroll horizontal |
| ✅ | mobile solucao-nfse: sem erros de console |
| ✅ | mobile solucao-rt: sem scroll horizontal |
| ✅ | mobile solucao-rt: sem erros de console |
| ✅ | mobile projetos: sem scroll horizontal |
| ✅ | mobile projetos: sem erros de console |
| ✅ | mobile projeto-villa: sem scroll horizontal |
| ✅ | mobile projeto-villa: sem erros de console |
| ✅ | mobile contato-tap: sem scroll horizontal |
| ✅ | mobile contato-tap: sem erros de console |
| ✅ | Signature sem preço publicado (Sob orçamento) |
| ✅ | CTA WhatsApp contextualizado |
| ✅ | Essential sem preço publicado |
| ✅ | Pet declara que não é rastreador GPS |
| ✅ | Projetos ocultos não aparecem em /projetos |
| ✅ | Villa Takuara aparece com status Projeto contratado |
| ✅ | Configurator não aponta para URL de demonstração inexistente |
| ✅ | Configurator separa demonstrado de sob desenvolvimento |
| ✅ | Sem "a partir de R$" em / |
| ✅ | Sem "a partir de R$" em /produtos |
| ✅ | Sem "a partir de R$" em /solucoes |
| ✅ | Sem "a partir de R$" em /solucoes/landing-pages |
| ✅ | Sem "a partir de R$" em /solucoes/sites |
| ✅ | /precos redireciona para /solucoes |
| ✅ | Calculadora credita a Receita Federal e linka o repositório oficial |
| ✅ | Emissor NFS-e delimita escopo (Belém, sem NF-e/NFC-e) |
| ✅ | Form: serviço pré-selecionado |
| ✅ | Form: produto de interesse exibido |
| ✅ | Form: campos de quantidade e personalização visíveis |
| ✅ | Form: mensagem pré-preenchida com o produto |
| ✅ | Form: validação mostra erros acessíveis |
| ✅ | Form: aria-invalid no campo com erro |
| ✅ | Form: WhatsApp abre com mensagem estruturada (produto, quantidade, origem) |
| ✅ | Nav: Produtos → /produtos |
| ✅ | Nav: Soluções → /solucoes |
| ✅ | Nav: Projetos → /projetos |
| ✅ | Nav: Sobre → /sobre |
| ✅ | Nav: Contato → /contato |
| ✅ | Home: headline comercial |
| ✅ | Home: CTAs primário e secundário |
| ✅ | Links internos (53 únicos) sem quebra |

## Capturas

As capturas reais (viewport e páginas completas) estão em `docs/capturas/`, em `desktop-*.png` e `mobile-*.png`, incluindo o formulário com erros de validação.

## O que este relatório NÃO cobre

- **Lighthouse / Core Web Vitals:** não foram medidos. Há apenas medidas indiretas (HTML entre 48 e 151 KB e resposta local abaixo de 25 ms). Meça no deploy de prévia.
- **Safari, Firefox e aparelhos reais:** só Edge (Chromium), com emulação de viewport de celular.
- **Leitores de tela:** validei por inspeção do HTML e de atributos ARIA (`aria-invalid`, `aria-describedby`, `role="status"`), não com NVDA/VoiceOver.
- **Envio real de leads:** depende do Turnstile e do webhook, ainda não configurados. Os testes cobrem validação e o fluxo por WhatsApp (que abre com a mensagem pronta; o site não confirma o envio).
- **Primeira execução da suíte:** 72 de 75 passaram. As 3 falhas eram do próprio teste (codificação de espaços na URL do WhatsApp e cliques durante a compilação do servidor de desenvolvimento). Corrigi o teste e repeti contra o build de produção.

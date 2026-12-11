import { z } from "zod";
import { submissionSchema } from "./lead-schema.ts";

export type LeadConfig = { webhookUrl?: string; webhookSecret?: string; turnstileSecret?: string };
const receiptSchema = z.object({ received: z.literal(true), id: z.string().min(1).max(200) });
const errorResponse = (error: string, status: number) => Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

// Dependency injection lets tests verify failures and receipts without sending real leads.
export async function handleLead(request: Request, config: LeadConfig, send: typeof fetch = fetch): Promise<Response> {
  const origin = new URL(request.url).origin;
  if (request.headers.get("origin") !== origin) return errorResponse("Origem da solicitação inválida.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return errorResponse("Formato inválido.", 415);
  if (!config.webhookUrl || !config.webhookSecret || !config.turnstileSecret) return errorResponse("O envio pelo site está indisponível. Use o WhatsApp ou e-mail.", 503);
  try {
    if (new URL(config.webhookUrl).protocol !== "https:") return errorResponse("O envio pelo site está indisponível. Use o WhatsApp ou e-mail.", 503);
  } catch { return errorResponse("O envio pelo site está indisponível. Use o WhatsApp ou e-mail.", 503); }

  let input: unknown;
  const reader = request.body?.getReader();
  if (!reader) return errorResponse("Preencha o formulário.", 400);
  try {
    const decoder = new TextDecoder();
    let size = 0, body = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 20_000) { await reader.cancel(); return errorResponse("Solicitação muito longa.", 413); }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    input = JSON.parse(body);
  } catch { return errorResponse("Não foi possível ler a solicitação.", 400); }
  finally { reader.releaseLock(); }

  const parsed = submissionSchema.safeParse(input);
  if (!parsed.success) return errorResponse("Confira os campos e conclua a verificação antispam.", 400);
  const { lead, token, requestId } = parsed.data;
  try {
    const challenge = await send("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: config.turnstileSecret, response: token }),
      signal: AbortSignal.timeout(8000), redirect: "error",
    });
    const proof = z.object({ success: z.literal(true), hostname: z.literal(new URL(origin).hostname), action: z.literal("lead") }).safeParse(await challenge.json());
    if (!challenge.ok || !proof.success) return errorResponse("A verificação antispam expirou ou falhou. Tente novamente.", 422);
    const delivery = await send(config.webhookUrl, {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.webhookSecret}`, "Idempotency-Key": requestId },
      body: JSON.stringify({ id: requestId, source: "gorod-studio", receivedAt: new Date().toISOString(), privacyVersion: "2026-11-11", lead }),
      signal: AbortSignal.timeout(12000), redirect: "error",
    });
    const receipt = receiptSchema.safeParse(await delivery.json());
    if (!delivery.ok || !receipt.success) return errorResponse("Não foi possível confirmar o recebimento. Tente novamente ou use o WhatsApp.", 502);
    return Response.json({ received: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    // Deliberately exclude form contents, provider bodies, tokens and credentials from logs.
    return errorResponse("Não foi possível confirmar o recebimento. Tente novamente ou use o WhatsApp.", 502);
  }
}

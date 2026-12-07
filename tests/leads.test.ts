import test from "node:test";
import assert from "node:assert/strict";
import { handleLead, type LeadConfig } from "../lib/lead-handler.ts";
import { leadSchema } from "../lib/lead-schema.ts";

const config: LeadConfig = { webhookUrl: "https://crm.example.test/leads", webhookSecret: "test-secret", turnstileSecret: "test-turnstile-secret" };
const lead = { name: "Pessoa de teste", company: "Empresa fictícia", email: "teste@example.test", phone: "", service: "web", budget: "Prefiro conversar", deadline: "Sem urgência", message: "Precisamos de uma página institucional.", consent: true, project: "economia" };
const submission = { lead, website: "", token: "challenge-token", requestId: "61e36ef2-ff33-4bea-af83-cf8d2d2e283f" };
function request(body: unknown = submission, origin = "https://studio.example.test", type = "application/json") {
  return new Request("https://studio.example.test/api/leads", { method: "POST", headers: { Origin: origin, "Content-Type": type }, body: JSON.stringify(body) });
}
const json = (body: unknown, status = 200) => Response.json(body, { status });
const proof = { success: true, hostname: "studio.example.test", action: "lead" };
function transport(responses: (() => Response)[]) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const send: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    const next = responses.shift();
    if (!next) throw new Error("Unexpected outbound request");
    return next();
  };
  return { calls, send };
}

test("accepts email or WhatsApp, requires contact and consent, rejects invalid options", () => {
  assert.equal(leadSchema.safeParse(lead).success, true);
  assert.equal(leadSchema.safeParse({ ...lead, email: "", phone: "+55 (91) 90000-0000" }).success, true);
  for (const change of [{ email: "", phone: "" }, { email: "invalid" }, { phone: "123" }, { consent: false }, { service: "unknown" }, { budget: "invented" }, { deadline: "invented" }, { message: "small" }]) {
    assert.equal(leadSchema.safeParse({ ...lead, ...change }).success, false);
  }
});

test("rejects cross-origin requests before any provider call", async () => {
  const mock = transport([]);
  assert.equal((await handleLead(request(submission, "https://other.example.test"), config, mock.send)).status, 403);
  assert.equal(mock.calls.length, 0);
});
test("rejects requests without an Origin", async () => {
  const req = request(); req.headers.delete("origin");
  assert.equal((await handleLead(req, config, transport([]).send)).status, 403);
});
test("rejects non-JSON content", async () => {
  assert.equal((await handleLead(request(submission, undefined, "text/plain"), config, transport([]).send)).status, 415);
});
test("missing integration never produces a success receipt", async () => {
  const response = await handleLead(request(), {}, transport([]).send);
  assert.equal(response.status, 503);
  assert.notDeepEqual(await response.json(), { received: true });
});
test("rejects insecure webhook configuration", async () => {
  assert.equal((await handleLead(request(), { ...config, webhookUrl: "http://crm.example.test" }, transport([]).send)).status, 503);
});
test("rejects oversized bodies even without Content-Length", async () => {
  assert.equal((await handleLead(request({ text: "x".repeat(21000) }), config, transport([]).send)).status, 413);
});
test("rejects malformed JSON", async () => {
  const req = new Request("https://studio.example.test/api/leads", { method: "POST", headers: { Origin: "https://studio.example.test", "Content-Type": "application/json" }, body: "{" });
  assert.equal((await handleLead(req, config, transport([]).send)).status, 400);
});
test("honeypot and invalid leads never reach the providers", async () => {
  const mock = transport([]);
  for (const body of [{ ...submission, website: "spam.example.test" }, { ...submission, token: "" }, { ...submission, lead: { ...lead, consent: false } }]) {
    assert.equal((await handleLead(request(body), config, mock.send)).status, 400);
  }
  assert.equal(mock.calls.length, 0);
});
for (const challenge of [{ success: false }, { ...proof, hostname: "wrong.example.test" }, { ...proof, action: "other" }]) {
  test(`rejects invalid challenge: ${JSON.stringify(challenge)}`, async () => {
    const mock = transport([() => json(challenge)]);
    assert.equal((await handleLead(request(), config, mock.send)).status, 422);
    assert.equal(mock.calls.length, 1);
  });
}
for (const [description, receipt] of [["generic 200", {}], ["missing durable id", { received: true }], ["negative receipt", { received: false, id: "lead-1" }]] as const) {
  test(`does not confirm ${description}`, async () => {
    const mock = transport([() => json(proof), () => json(receipt)]);
    const response = await handleLead(request(), config, mock.send);
    assert.equal(response.status, 502);
    assert.notDeepEqual(await response.json(), { received: true });
  });
}
test("provider transport failure preserves failure semantics", async () => {
  const send: typeof fetch = async () => { throw new Error("timeout"); };
  assert.equal((await handleLead(request(), config, send)).status, 502);
});
test("only acknowledges durable receipt and forwards an idempotency key without the challenge token", async () => {
  const mock = transport([() => json(proof), () => json({ received: true, id: "persisted-lead-1" })]);
  const response = await handleLead(request(), config, mock.send);
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { received: true });
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(mock.calls.length, 2);
  const delivery = mock.calls[1];
  assert.equal(delivery.url, config.webhookUrl);
  const headers = new Headers(delivery.init?.headers);
  assert.equal(headers.get("Idempotency-Key"), submission.requestId);
  assert.equal(headers.get("Authorization"), "Bearer test-secret");
  const payload = JSON.parse(String(delivery.init?.body));
  assert.deepEqual(payload.lead, { ...lead, product: "", quantity: "", customization: "", source: "" });
  assert.equal(payload.token, undefined);
  assert.equal(payload.privacyVersion, "2026-11-11");
  assert.equal(delivery.init?.redirect, "error");
});

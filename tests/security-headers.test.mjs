import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const rules = config.headers.filter((rule) => rule.source === "/(.*)");
const headers = new Map(rules.flatMap((rule) => rule.headers.map(({ key, value }) => [key.toLowerCase(), value])));
const directives = (key) => new Map(headers.get(key).split(";").map((value) => {
  const [name, ...sources] = value.trim().split(/\s+/);
  return [name, sources];
}));

test("preserves Vercel build settings and standard defensive response headers", () => {
  assert.equal(config.framework, "nextjs");
  assert.equal(config.buildCommand, "npm run build:vercel");
  assert.equal(rules.length, 1);
  assert.equal(headers.size, rules[0].headers.length);
  assert.equal(headers.get("x-frame-options"), "SAMEORIGIN");
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(headers.get("permissions-policy"), "camera=(), microphone=(), geolocation=()");
});

test("enforces structural CSP while the resource policy remains report-only", () => {
  const enforced = directives("content-security-policy");
  const reporting = directives("content-security-policy-report-only");
  assert.deepEqual(enforced.get("base-uri"), ["'self'"]);
  assert.deepEqual(enforced.get("object-src"), ["'none'"]);
  assert.deepEqual(enforced.get("frame-ancestors"), ["'self'"]);
  assert.deepEqual(enforced.get("form-action"), ["'self'"]);
  assert.equal(enforced.has("default-src"), false);
  assert.equal(enforced.has("script-src"), false);
  assert.deepEqual(reporting.get("default-src"), ["'self'"]);
  assert.deepEqual(reporting.get("script-src"), ["'self'", "https://challenges.cloudflare.com", "https://www.googletagmanager.com"]);
  assert.ok(!reporting.get("script-src").includes("'unsafe-inline'"));
  assert.ok(reporting.get("frame-src").includes("https://challenges.cloudflare.com"));
});

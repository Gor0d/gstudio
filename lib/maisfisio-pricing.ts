import "server-only";

// Never import this module into a client component. Authorization is server-only.
export function getMaisFisioPricing() {
  if (process.env.MAISFISIO_PRICING_APPROVED !== "true") return null;
  return [
    { name: "Essencial", setup: 48000, monthly: 2900 },
    { name: "Profissional", setup: 78000, monthly: 4500 },
    { name: "Rede", setup: 140000, monthly: 9500 },
  ];
}

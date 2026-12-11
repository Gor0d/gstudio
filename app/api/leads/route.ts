import { handleLead } from "@/lib/lead-handler";

export async function POST(request: Request) {
  return handleLead(request, {
    webhookUrl: process.env.LEAD_WEBHOOK_URL,
    webhookSecret: process.env.LEAD_WEBHOOK_SECRET,
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
  });
}

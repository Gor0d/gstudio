import { z } from "zod";
import { budgetOptions, customizationOptions, deadlineOptions, serviceOptions } from "../content/site.ts";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome, com pelo menos 2 caracteres.").max(100, "Use até 100 caracteres."),
  company: z.string().trim().max(160, "Use até 160 caracteres."),
  email: z.union([z.literal(""), z.string().trim().email("Informe um e-mail válido.").max(254)]),
  phone: z.string().trim().max(30).refine(value => !value || /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 10 && value.replace(/\D/g, "").length <= 15, "Informe um WhatsApp com DDD (10 a 15 dígitos)."),
  service: z.string().refine(value => serviceOptions.some(([id]) => id === value), "Selecione um serviço válido."),
  budget: z.string().refine(value => !value || budgetOptions.includes(value), "Selecione uma faixa válida."),
  deadline: z.string().refine(value => !value || deadlineOptions.includes(value), "Selecione um prazo válido."),
  message: z.string().trim().min(10, "Descreva a necessidade em pelo menos 10 caracteres.").max(4000, "Use até 4.000 caracteres."),
  consent: z.literal(true, { errorMap: () => ({ message: "Autorize o uso dos dados para responder à solicitação." }) }),
  project: z.string().max(80).regex(/^[a-z0-9-]*$/),
  product: z.string().max(80).regex(/^[a-z0-9-]*$/).default(""),
  quantity: z.string().trim().max(20).regex(/^[\d\s.+a-zA-Z-]*$/, "Use apenas números ou uma faixa curta, como 50 ou 20-30.").default(""),
  customization: z.string().refine(value => !value || customizationOptions.includes(value), "Selecione uma opção válida.").default(""),
  source: z.string().trim().max(200).regex(/^[\w=&.%+-]*$/).default(""),
}).superRefine((data, ctx) => {
  if (!data.email && !data.phone) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["email"], message: "Informe pelo menos um contato: e-mail ou WhatsApp." });
});

export const submissionSchema = z.object({
  lead: leadSchema,
  website: z.string().max(0),
  token: z.string().min(1).max(2048),
  requestId: z.string().uuid(),
});
export type Lead = z.infer<typeof leadSchema>;

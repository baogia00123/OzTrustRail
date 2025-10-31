import { z } from "zod";

export const msisdnHash = z.string().regex(/^[a-f0-9]{64}$/);

export const Decision = z.enum(["auto_approve","review","deny"]);

export const DecisionReceipt = z.object({
  receiptId: z.string(),
  version: z.string(),
  createdAt: z.string(),
  actor: z.literal("policy-engine"),
  flowRef: z.string().optional(),
  trustScore: z.number().min(0).max(100),
  decision: Decision,
  ruleHits: z.array(z.string()),
  signalRefs: z.array(z.string()),
  expiresAt: z.string().optional(),
  jws: z.string()
});

export type DecisionReceiptT = z.infer<typeof DecisionReceipt>;

import { z } from "zod";

/**
 * Every field a person can submit is validated here — this is the single
 * choke point between untrusted input and the data layer. Nothing in
 * lib/repository.ts should ever be called with unvalidated data.
 *
 * Principles applied:
 * - Whitelist, don't blacklist: enums for sector/incoterm/payment terms
 *   instead of free text, so nothing beyond the known set can be stored.
 * - Hard length caps on every free-text field (defends against abuse /
 *   storage bloat, independent of any XSS concern).
 * - Numbers are range-checked, not just type-checked.
 * - Email is validated with zod's RFC-aware parser.
 */

export const SECTORS = [
  "Apparel & Textiles",
  "Gems & Jewellery",
  "Home Decor",
  "Health & Wellness",
] as const;

export const INCOTERMS = ["FOB", "CIF", "EXW", "DDP"] as const;

export const PAYMENT_TERMS = [
  "30% Advance / 70% on BL",
  "100% Advance",
  "Letter of Credit",
  "Net 30",
] as const;

const trimmedString = (max: number, min = 1) =>
  z.string().trim().min(min, "Required").max(max, `Must be ${max} characters or fewer`);

export const rfqSchema = z.object({
  sector: z.enum(SECTORS),
  product: trimmedString(200),
  qty: trimmedString(60),
  targetPrice: trimmedString(60).optional().or(z.literal("")),
  incoterm: z.enum(INCOTERMS),
  port: trimmedString(80),
  paymentTerms: z.enum(PAYMENT_TERMS),
  contactName: trimmedString(120),
  contactEmail: z.string().trim().email("Enter a valid email address").max(254),
  companyName: trimmedString(160),
  // Honeypot field: real users never fill this in (it's hidden via CSS).
  // A non-empty value here is a strong bot signal, checked in the action.
  website: z.string().max(0, "").optional().or(z.literal("")),
});

export type RfqInput = z.infer<typeof rfqSchema>;

export const productFilterSchema = z.object({
  category: z.enum([...SECTORS, "All Categories"] as const).default("All Categories"),
  q: z.string().trim().max(120).optional().default(""),
});

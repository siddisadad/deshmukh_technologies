import { z } from "zod";
import { budgetOptions, serviceOptions } from "@/lib/data";

export type ContactFormValues = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  description: string;
};

export type ContactFormErrors = Partial<
  Record<keyof ContactFormValues, string>
>;

export type ContactRequest = ContactFormValues & {
  website?: string;
  formStartedAt?: number;
  source?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const PHONE_PATTERN = /^[+]?[\d\s()-]{8,22}$/;

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(5, "Please enter a valid business email address.")
    .max(254, "Email is too long.")
    .regex(EMAIL_PATTERN, "Please enter a valid business email address."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number.")
    .max(22, "Phone number is too long.")
    .regex(PHONE_PATTERN, "Please enter a valid phone number."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(120, "Company name is too long."),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service.")
    .refine(
      (value) => (serviceOptions as readonly string[]).includes(value),
      "Please select a service.",
    ),
  budget: z
    .string()
    .trim()
    .min(1, "Please select a project budget.")
    .refine(
      (value) => (budgetOptions as readonly string[]).includes(value),
      "Please select a project budget.",
    ),
  description: z
    .string()
    .trim()
    .min(20, "Please describe your project in at least 20 characters.")
    .max(4000, "Please keep the project description under 4,000 characters."),
});

export const contactRequestSchema = contactFormSchema.extend({
  website: z.string().max(200).optional().default(""),
  formStartedAt: z.number().finite().optional(),
  source: z.string().trim().max(80).optional().default("website"),
  landingPage: z.string().trim().max(500).optional().default("/"),
  utmSource: z.string().trim().max(200).optional(),
  utmMedium: z.string().trim().max(200).optional(),
  utmCampaign: z.string().trim().max(200).optional(),
});

export function normalizeContactForm(input: unknown): ContactRequest {
  const source = input && typeof input === "object" ? input : {};
  const record = source as Record<string, unknown>;
  const formStartedAt =
    typeof record.formStartedAt === "number"
      ? record.formStartedAt
      : Number(record.formStartedAt) || undefined;

  return {
    fullName: text(record.fullName),
    email: text(record.email),
    phone: text(record.phone),
    company: text(record.company),
    service: text(record.service),
    budget: text(record.budget),
    description: text(record.description),
    website: text(record.website),
    formStartedAt: Number.isFinite(formStartedAt) ? formStartedAt : undefined,
    source: text(record.source) || "website",
    landingPage: text(record.landingPage) || "/",
    utmSource: text(record.utmSource) || undefined,
    utmMedium: text(record.utmMedium) || undefined,
    utmCampaign: text(record.utmCampaign) || undefined,
  };
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const result = contactFormSchema.safeParse(values);
  if (result.success) return {};

  const errors: ContactFormErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof ContactFormValues] = issue.message;
    }
  }
  return errors;
}

export function fieldErrorsFromZod(error: z.ZodError): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof ContactFormValues] = issue.message;
    }
  }
  return errors;
}

export const emptyContactForm: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  description: "",
};

export const MAX_CONTACT_BODY_BYTES = 50_000;
export const MIN_SUBMIT_MS = 1_500;

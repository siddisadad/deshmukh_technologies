export type ContactFormValues = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  description: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const PHONE_PATTERN = /^[+]?[\d\s()-]{8,22}$/;

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function normalizeContactForm(input: unknown): ContactFormValues {
  const source = input && typeof input === "object" ? input : {};
  const record = source as Record<string, unknown>;
  return {
    fullName: text(record.fullName),
    email: text(record.email),
    phone: text(record.phone),
    company: text(record.company),
    service: text(record.service),
    budget: text(record.budget),
    description: text(record.description),
  };
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const company = values.company.trim();
  const description = values.description.trim();

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid business email address.";
  }

  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (company.length < 2) {
    errors.company = "Please enter your company name.";
  }

  if (!values.service) {
    errors.service = "Please select a service.";
  }

  if (!values.budget) {
    errors.budget = "Please select a project budget.";
  }

  if (description.length < 20) {
    errors.description =
      "Please describe your project in at least 20 characters.";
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

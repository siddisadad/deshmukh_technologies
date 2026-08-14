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
const PHONE_PATTERN = /^[+]?[\d\s()-]{8,20}$/;

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid business email address.";
  }

  if (!PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (values.company.trim().length < 2) {
    errors.company = "Please enter your company name.";
  }

  if (!values.service) {
    errors.service = "Please select a service.";
  }

  if (!values.budget) {
    errors.budget = "Please select a project budget.";
  }

  if (values.description.trim().length < 20) {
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

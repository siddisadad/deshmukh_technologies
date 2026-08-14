"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { budgetOptions, serviceOptions } from "@/lib/data";
import { getStoredUtm, trackEvent } from "@/lib/analytics";
import {
  emptyContactForm,
  validateContactForm,
  type ContactFormValues,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-2 w-full rounded-2xl border border-mist bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-cyan";

function Field({
  label,
  error,
  htmlFor,
  errorId,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  errorId: string;
  children: React.ReactNode;
}) {
  return (
    <div className="block">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={errorId}
          className="mt-1 block text-xs text-red-600"
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const formId = useId();
  const startedAt = useRef(0);
  const [values, setValues] = useState<ContactFormValues>(emptyContactForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function update<K extends keyof ContactFormValues>(
    key: K,
    value: ContactFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      trackEvent("contact_validation_failed");
      return;
    }

    setStatus("loading");
    setMessage("");
    const utm = getStoredUtm();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website,
          formStartedAt: startedAt.current,
          source: "website",
          landingPage:
            typeof window !== "undefined"
              ? `${window.location.pathname}${window.location.search}`
              : "/contact",
          ...utm,
        }),
      });
      const payload = (await response.json()) as {
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.errors) setErrors(payload.errors);
        throw new Error(payload.message || "Unable to send your enquiry.");
      }

      setStatus("success");
      setMessage(payload.message || "Thank you. We will be in touch shortly.");
      setValues(emptyContactForm);
      trackEvent("contact_submit", { service: values.service });
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
      trackEvent("contact_submit_error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-[1.8rem] border border-mist bg-ice p-6 shadow-[0_20px_50px_-36px_rgba(6,16,31,0.5)] sm:p-8"
    >
      <p className="mb-6 text-sm leading-6 text-muted">
        We typically reply within one business day (Monday–Friday, 9:00 AM–7:00
        PM IST).
      </p>
      <div
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full Name"
          htmlFor={`${formId}-fullName`}
          errorId={`${formId}-fullName-error`}
          error={errors.fullName}
        >
          <input
            id={`${formId}-fullName`}
            className={cn(fieldClass, errors.fullName && "border-red-400")}
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? `${formId}-fullName-error` : undefined
            }
          />
        </Field>
        <Field
          label="Business Email"
          htmlFor={`${formId}-email`}
          errorId={`${formId}-email-error`}
          error={errors.email}
        >
          <input
            id={`${formId}-email`}
            className={cn(fieldClass, errors.email && "border-red-400")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? `${formId}-email-error` : undefined
            }
          />
        </Field>
        <Field
          label="Phone Number"
          htmlFor={`${formId}-phone`}
          errorId={`${formId}-phone-error`}
          error={errors.phone}
        >
          <input
            id={`${formId}-phone`}
            className={cn(fieldClass, errors.phone && "border-red-400")}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+91 98811 56655"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? `${formId}-phone-error` : undefined
            }
          />
        </Field>
        <Field
          label="Company Name"
          htmlFor={`${formId}-company`}
          errorId={`${formId}-company-error`}
          error={errors.company}
        >
          <input
            id={`${formId}-company`}
            className={cn(fieldClass, errors.company && "border-red-400")}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder="Your company"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={
              errors.company ? `${formId}-company-error` : undefined
            }
          />
        </Field>
        <Field
          label="Service Required"
          htmlFor={`${formId}-service`}
          errorId={`${formId}-service-error`}
          error={errors.service}
        >
          <select
            id={`${formId}-service`}
            className={cn(fieldClass, errors.service && "border-red-400")}
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={
              errors.service ? `${formId}-service-error` : undefined
            }
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Project Budget"
          htmlFor={`${formId}-budget`}
          errorId={`${formId}-budget-error`}
          error={errors.budget}
        >
          <select
            id={`${formId}-budget`}
            className={cn(fieldClass, errors.budget && "border-red-400")}
            name="budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={
              errors.budget ? `${formId}-budget-error` : undefined
            }
          >
            <option value="">Select a budget</option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field
          label="Project Description"
          htmlFor={`${formId}-description`}
          errorId={`${formId}-description-error`}
          error={errors.description}
        >
          <textarea
            id={`${formId}-description`}
            className={cn(
              fieldClass,
              "min-h-32 resize-y",
              errors.description && "border-red-400",
            )}
            name="description"
            value={values.description}
            onChange={(event) => update("description", event.target.value)}
            placeholder="Tell us about the problem, users, and what success looks like."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? `${formId}-description-error` : undefined
            }
          />
        </Field>
      </div>
      <div className="mt-6">
        <Button
          type="submit"
          variant="light"
          size="lg"
          className="w-full sm:w-auto"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" />
              Sending
            </>
          ) : (
            "Send Enquiry"
          )}
        </Button>
      </div>
      {status === "success" ? (
        <p
          className="mt-4 flex items-start gap-2 text-sm text-emerald-700"
          role="status"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          {message}
        </p>
      ) : null}
      {status === "error" ? (
        <p
          className="mt-4 flex items-start gap-2 text-sm text-red-600"
          role="alert"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          {message}
        </p>
      ) : null}
    </form>
  );
}

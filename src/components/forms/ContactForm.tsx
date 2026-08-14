"use client";

import { useState } from "react";
import { CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { budgetOptions, serviceOptions } from "@/lib/data";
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
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
      {error ? (
        <span className="mt-1 block text-xs text-red-600">{error}</span>
      ) : null}
    </label>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(emptyContactForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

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
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Unable to send your enquiry.");
      }

      setStatus("success");
      setMessage(payload.message || "Thank you. We will be in touch shortly.");
      setValues(emptyContactForm);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[1.8rem] border border-mist bg-ice p-6 shadow-[0_20px_50px_-36px_rgba(6,16,31,0.5)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName}>
          <input
            className={cn(fieldClass, errors.fullName && "border-red-400")}
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            placeholder="Jordan Hale"
          />
        </Field>
        <Field label="Business Email" error={errors.email}>
          <input
            className={cn(fieldClass, errors.email && "border-red-400")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="jordan@company.com"
          />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input
            className={cn(fieldClass, errors.phone && "border-red-400")}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+91 98XXX XXXXX"
          />
        </Field>
        <Field label="Company Name" error={errors.company}>
          <input
            className={cn(fieldClass, errors.company && "border-red-400")}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder="Northpeak Group"
          />
        </Field>
        <Field label="Service Required" error={errors.service}>
          <select
            className={cn(fieldClass, errors.service && "border-red-400")}
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project Budget" error={errors.budget}>
          <select
            className={cn(fieldClass, errors.budget && "border-red-400")}
            name="budget"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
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
        <Field label="Project Description" error={errors.description}>
          <textarea
            className={cn(
              fieldClass,
              "min-h-32 resize-y",
              errors.description && "border-red-400",
            )}
            name="description"
            value={values.description}
            onChange={(event) => update("description", event.target.value)}
            placeholder="Tell us about the problem, users, and what success looks like."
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
        <p className="mt-4 flex items-start gap-2 text-sm text-red-600" role="alert">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          {message}
        </p>
      ) : null}
    </form>
  );
}

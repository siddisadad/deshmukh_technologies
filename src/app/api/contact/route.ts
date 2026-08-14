import { NextResponse } from "next/server";
import { sendLeadEmails } from "@/lib/email";
import { getClientIp, utf8ByteLength } from "@/lib/http";
import { saveLead } from "@/lib/leads/store";
import { LeadStoreError } from "@/lib/leads/types";
import { logger } from "@/lib/logger";
import { rateLimit } from "@/lib/rate-limit";
import {
  MAX_CONTACT_BODY_BYTES,
  MIN_SUBMIT_MS,
  contactRequestSchema,
  fieldErrorsFromZod,
  normalizeContactForm,
} from "@/lib/validations";

export const runtime = "nodejs";

function tooLarge() {
  return NextResponse.json(
    { message: "That request is too large. Please shorten the description." },
    { status: 413 },
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_CONTACT_BODY_BYTES) {
    return tooLarge();
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return NextResponse.json(
      { message: "We could not read that request. Please try again." },
      { status: 400 },
    );
  }

  if (utf8ByteLength(raw) > MAX_CONTACT_BODY_BYTES) {
    return tooLarge();
  }

  let parsed: unknown;
  try {
    parsed = raw ? JSON.parse(raw) : {};
  } catch {
    return NextResponse.json(
      { message: "We could not process that request. Please try again." },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      {
        message:
          "Too many enquiries from this network. Please try again later.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const normalized = normalizeContactForm(parsed);
  const result = contactRequestSchema.safeParse(normalized);

  if (!result.success) {
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields.",
        errors: fieldErrorsFromZod(result.error),
      },
      { status: 400 },
    );
  }

  const payload = result.data;

  if (payload.website) {
    logger.info("Dropped contact submission flagged as spam.", { ip });
    return NextResponse.json({
      message:
        "Thank you. Your enquiry has been received and our team will respond shortly.",
    });
  }

  if (payload.formStartedAt) {
    const elapsed = Date.now() - payload.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_MS) {
      logger.info("Dropped contact submission submitted too quickly.", { ip });
      return NextResponse.json({
        message:
          "Thank you. Your enquiry has been received and our team will respond shortly.",
      });
    }
  }

  try {
    const lead = await saveLead({
      fullName: payload.fullName,
      email: payload.email.toLowerCase(),
      phone: payload.phone,
      company: payload.company,
      service: payload.service,
      budget: payload.budget,
      description: payload.description,
      source: payload.source || "website",
      landingPage: payload.landingPage || "/",
      utmSource: payload.utmSource || null,
      utmMedium: payload.utmMedium || null,
      utmCampaign: payload.utmCampaign || null,
    });

    try {
      await sendLeadEmails(lead);
    } catch {
      logger.error("Lead saved but email delivery failed.", {
        leadId: lead.id,
      });
    }

    return NextResponse.json({
      message:
        "Thank you. Your enquiry has been received. We typically reply within one business day.",
    });
  } catch (error) {
    if (error instanceof LeadStoreError) {
      logger.error("Lead persistence unavailable.", { reason: error.message });
      return NextResponse.json(
        {
          message:
            "We could not save your enquiry just now. Please email admin@deshmukhtechnologies.com or call +91 98811 56655.",
        },
        { status: 503 },
      );
    }

    logger.error("Unexpected contact API failure.");
    return NextResponse.json(
      { message: "We could not process that request. Please try again." },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}

import { Resend } from "resend";
import { company } from "@/lib/data";
import { logger } from "@/lib/logger";
import type { Lead } from "@/lib/leads/types";
import { getSiteUrl } from "@/lib/site";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function leadRows(lead: Lead): string {
  const rows: Array<[string, string]> = [
    ["Name", lead.fullName],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company],
    ["Service", lead.service],
    ["Budget", lead.budget],
    ["Source", lead.source],
    ["Landing page", lead.landingPage],
    ["UTM source", lead.utmSource ?? "—"],
    ["UTM medium", lead.utmMedium ?? "—"],
    ["UTM campaign", lead.utmCampaign ?? "—"],
  ];

  return rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#5c6d82;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;color:#0c1524;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
}

export async function sendLeadEmails(lead: Lead): Promise<void> {
  const apiKey = process.env.EMAIL_API_KEY;
  if (!apiKey) {
    logger.info("Skipping email delivery because EMAIL_API_KEY is not set.", {
      leadId: lead.id,
    });
    return;
  }

  const notificationTo =
    process.env.CONTACT_NOTIFICATION_EMAIL || company.email;
  const from =
    process.env.EMAIL_FROM ||
    `${company.name} <noreply@${new URL(getSiteUrl()).hostname}>`;

  const resend = new Resend(apiKey);

  const internal = await resend.emails.send({
    from,
    to: notificationTo,
    replyTo: lead.email,
    subject: `New project enquiry from ${lead.fullName}`,
    html: `
      <h1 style="font-family:sans-serif;font-size:20px;color:#06101f;">New website enquiry</h1>
      <p style="font-family:sans-serif;color:#5c6d82;">Lead ${escapeHtml(lead.id)} · status NEW</p>
      <table style="font-family:sans-serif;font-size:14px;">${leadRows(lead)}</table>
      <p style="font-family:sans-serif;color:#0c1524;white-space:pre-wrap;margin-top:16px;">${escapeHtml(lead.description)}</p>
    `,
  });

  if (internal.error) {
    logger.error("Internal enquiry email failed.", {
      leadId: lead.id,
      reason: internal.error.message,
    });
    throw new Error("Internal notification failed.");
  }

  const confirmation = await resend.emails.send({
    from,
    to: lead.email,
    subject: `We received your enquiry — ${company.name}`,
    html: `
      <p style="font-family:sans-serif;color:#0c1524;">Hello ${escapeHtml(lead.fullName)},</p>
      <p style="font-family:sans-serif;color:#0c1524;">Thank you for contacting ${escapeHtml(company.name)}. We have received your note about ${escapeHtml(lead.service)} and typically reply within one business day (Monday–Friday, 9:00 AM–7:00 PM IST).</p>
      <p style="font-family:sans-serif;color:#0c1524;">If your request is urgent, call ${escapeHtml(company.phone)} or email ${escapeHtml(company.email)}.</p>
      <p style="font-family:sans-serif;color:#5c6d82;">— ${escapeHtml(company.founder)}<br/>${escapeHtml(company.legalName)}</p>
    `,
  });

  if (confirmation.error) {
    logger.warn("Customer confirmation email failed.", {
      leadId: lead.id,
      reason: confirmation.error.message,
    });
  }
}

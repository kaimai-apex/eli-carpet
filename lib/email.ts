import { Resend } from "resend";
import { business } from "./business";
import type { LeadRecord } from "./db";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendOwnerNotification(lead: LeadRecord): Promise<boolean> {
  if (!resend || !process.env.OWNER_EMAIL) {
    console.log("[Demo] Owner email:", lead);
    return true;
  }

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "demos@meratech.co",
      to: process.env.OWNER_EMAIL,
      subject: `New ${lead.type} lead — ${lead.name}`,
      html: `
        <h2>New ${lead.type} request</h2>
        <p><strong>Name:</strong> ${lead.name}</p>
        <p><strong>Email:</strong> ${lead.email}</p>
        <p><strong>Phone:</strong> ${lead.phone}</p>
        ${lead.service ? `<p><strong>Service:</strong> ${lead.service}</p>` : ""}
        ${lead.estimateLow ? `<p><strong>Estimate:</strong> $${lead.estimateLow} – $${lead.estimateHigh}</p>` : ""}
        ${lead.message ? `<p><strong>Message:</strong> ${lead.message}</p>` : ""}
        <p><strong>Marketing opt-in:</strong> ${lead.marketingOptIn ? "Yes" : "No"}</p>
      `,
    });
    return true;
  } catch (error) {
    console.error("Failed to send owner email:", error);
    return false;
  }
}

export async function sendCustomerConfirmation(
  lead: LeadRecord
): Promise<boolean> {
  if (!resend) {
    console.log("[Demo] Customer confirmation:", lead.email);
    return true;
  }

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "demos@meratech.co",
      to: lead.email,
      subject: `Thanks for contacting ${business.displayName}`,
      html: `
        <h2>Thanks, ${lead.name}!</h2>
        <p>We received your request and will get back to you shortly.</p>
        <p>For immediate assistance, call us at <a href="tel:+1${business.phoneRaw}">${business.phone}</a>.</p>
        <p>— ${business.displayName}</p>
      `,
    });
    return true;
  } catch (error) {
    console.error("Failed to send customer email:", error);
    return false;
  }
}

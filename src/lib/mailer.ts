import "server-only";
import nodemailer from "nodemailer";
import { optionLabel } from "@/config/site";

export type LeadEmailPayload = {
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string;
  budget: string;
  timeline: string;
  message: string;
};

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatLeadEmail(lead: LeadEmailPayload) {
  const service = optionLabel("service", lead.service);
  const budget = optionLabel("budget", lead.budget);
  const timeline = optionLabel("timeline", lead.timeline);
  const subject = `[Order Project] ${lead.name} — ${service}`;

  const text = [
    "Permintaan project baru masuk dari website Codeverse Labs:",
    "",
    `Nama        : ${lead.name}`,
    `Email       : ${lead.email}`,
    `WhatsApp/HP : ${lead.phone ?? "-"}`,
    `Perusahaan  : ${lead.company ?? "-"}`,
    `Layanan     : ${service}`,
    `Anggaran    : ${budget}`,
    `Target      : ${timeline}`,
    "",
    "Ringkasan kebutuhan:",
    lead.message,
  ].join("\n");

  const html = `
    <div style="font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;max-width:600px;color:#14110d;line-height:1.6">
      <p style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#703a5e;font-weight:700;margin:0 0 8px">
        Permintaan Project Baru · Codeverse Labs
      </p>
      <h2 style="margin:0 0 16px;font-size:20px">${escapeHtml(lead.name)} (${escapeHtml(service)})</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px">
        <tr><td style="padding:6px 0;color:#5b5347;width:140px">Nama</td><td style="padding:6px 0;font-weight:600">${escapeHtml(lead.name)}</td></tr>
        <tr><td style="padding:6px 0;color:#5b5347">Email</td><td style="padding:6px 0"><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#5b5347">WhatsApp / HP</td><td style="padding:6px 0">${escapeHtml(lead.phone ?? "-")}</td></tr>
        <tr><td style="padding:6px 0;color:#5b5347">Perusahaan</td><td style="padding:6px 0">${escapeHtml(lead.company ?? "-")}</td></tr>
        <tr><td style="padding:6px 0;color:#5b5347">Layanan</td><td style="padding:6px 0;font-weight:600">${escapeHtml(service)}</td></tr>
        <tr><td style="padding:6px 0;color:#5b5347">Anggaran</td><td style="padding:6px 0">${escapeHtml(budget)}</td></tr>
        <tr><td style="padding:6px 0;color:#5b5347">Target Waktu</td><td style="padding:6px 0">${escapeHtml(timeline)}</td></tr>
      </table>
      <div style="background:#f5f1e9;border:1px solid #d6cdbd;border-radius:8px;padding:14px 16px;font-size:14px;white-space:pre-wrap">${escapeHtml(lead.message)}</div>
    </div>
  `;

  return { subject, text, html };
}

export function isServerMailerConfigured(): boolean {
  const to = (process.env.ORDER_NOTIFY_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();
  if (!to) return false;
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasSmtp = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());
  return hasResend || hasSmtp;
}

/**
 * Mengirim salinan permintaan project ke email resmi Codeverse Labs.
 * Mendukung Resend API (RESEND_API_KEY) maupun SMTP standar (SMTP_USER/SMTP_PASS).
 */
export async function sendLeadNotificationEmail(lead: LeadEmailPayload): Promise<{ sent: boolean; reason?: string }> {
  const to = (process.env.ORDER_NOTIFY_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();
  if (!to) return { sent: false, reason: "no_recipient" };

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const { subject, text, html } = formatLeadEmail(lead);

  if (resendKey) {
    try {
      const from = (process.env.EMAIL_FROM || "Codeverse Labs <onboarding@resend.dev>").trim();
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: lead.email,
          subject,
          text,
          html,
        }),
      });
      if (!res.ok) {
        const body = await res.text();
        console.error(`[mailer] Resend gagal (${res.status}): ${body}`);
        return { sent: false, reason: "resend_failed" };
      }
      return { sent: true };
    } catch (error) {
      console.error("[mailer] Resend error:", error);
      return { sent: false, reason: "resend_error" };
    }
  }

  if (smtpUser && smtpPass) {
    try {
      const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
      const port = Number(process.env.SMTP_PORT || "465");
      const from = (process.env.EMAIL_FROM || `Codeverse Labs <${smtpUser}>`).trim();

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from,
        to,
        replyTo: lead.email,
        subject,
        text,
        html,
      });
      return { sent: true };
    } catch (error) {
      console.error("[mailer] SMTP error:", error);
      return { sent: false, reason: "smtp_error" };
    }
  }

  return { sent: false, reason: "unconfigured" };
}

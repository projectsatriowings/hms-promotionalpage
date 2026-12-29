import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Enquiry / Book a Demo form -> sales inbox.
 *
 * Server only. Credentials come from environment variables only
 * (see .env.example / README) — never hardcode a password here.
 * If the env vars are missing, returns 503 "Email not configured"
 * instead of crashing, so the site still runs without them.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PLANS = [
  "Clinic Standard",
  "Clinic Premium",
  "Hospital Standard",
  "Hospital Premium",
  "Custom",
] as const;

// Simple in-memory rate limit: 5 enquiries per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatIst(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("day")}/${get("month")}/${get("year")} ${get("hour")}:${get("minute")} ${get("dayPeriod").toUpperCase()} IST`;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const hospital = clean(body.hospital, 160);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 32);
  const planRaw = clean(body.plan, 32);
  const plan = (PLANS as readonly string[]).includes(planRaw) ? planRaw : "";
  const message = clean(body.message, 3000);

  const digits = phone.replace(/\D/g, "");
  if (
    name.length < 2 ||
    hospital.length < 2 ||
    !plan ||
    (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) ||
    digits.length < 10 ||
    digits.length > 15
  ) {
    return NextResponse.json(
      { ok: false, error: "Please check your name, hospital, phone, email and plan." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const portRaw = Number.parseInt(process.env.SMTP_PORT || "465", 10);
  const port = Number.isFinite(portRaw) && portRaw > 0 ? portRaw : 465;
  const secureRaw = (process.env.SMTP_SECURE || "").trim().toLowerCase();
  const secure =
    secureRaw === "true" ? true : secureRaw === "false" ? false : port === 465;
  const user = process.env.SMTP_USER;
  const pass =
    process.env.SMTP_APP_PASSWORD || process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
  const to = process.env.ENQUIRY_TO_EMAIL || "sales@atriowings.in";
  const from = process.env.SMTP_FROM || user;
  if (!user || !pass) {
    return NextResponse.json(
      { ok: false, error: "Email not configured." },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const rows: Array<[string, string]> = [
    ["Inquiry Type", "Demo Request"],
    ["Customer Name", name],
    ["Hospital / Clinic", hospital],
    ["Mobile Number", phone],
    ["Email Address", email || "—"],
    ["Plan of Interest", plan],
    ["Message / Demo Focus", message || "—"],
    ["Enquiry Submission Date and Time", formatIst(new Date())],
  ];

  const text = [
    "Atriowings HMS — Demo Request",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Sent via the Atriowings HMS website enquiry form.",
  ].join("\n");

  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const valueHtml = (k: string, v: string): string => {
    const esc = escapeHtml(v).replaceAll("\n", "<br>");
    if (k === "Plan of Interest") {
      return `<span style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#d5ffff;border:1px solid #5dc1b9;font-weight:bold;color:#005954;">${esc}</span>`;
    }
    if (k === "Mobile Number") {
      return `<a href="${escapeHtml(telHref)}" style="color:#005954;font-weight:bold;text-decoration:none;">${esc}</a>`;
    }
    if (k === "Email Address") {
      return `<a href="mailto:${escapeHtml(email)}" style="color:#005954;font-weight:bold;text-decoration:none;word-break:break-all;">${esc}</a>`;
    }
    if (k === "Customer Name" || k === "Hospital / Clinic") {
      return `<span style="font-weight:bold;">${esc}</span>`;
    }
    return esc;
  };

  const htmlRows = rows
    .map(
      ([k, v], i) => `
                <tr>
                  <td class="lbl" style="padding:15px 24px 15px 36px;border-bottom:1px solid #9ce0db;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.45;font-weight:bold;letter-spacing:0.2px;color:#005954;vertical-align:top;width:40%;">${escapeHtml(k)}</td>
                  <td class="val" style="padding:15px 36px 15px 8px;border-bottom:1px solid #9ce0db;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#005954;vertical-align:top;${i === rows.length - 1 ? "white-space:nowrap;" : ""}">${valueHtml(k, v)}</td>
                </tr>`,
    )
    .join("");

  const logoPath = path.join(process.cwd(), "public", "logo-icon.png");
  const hasLogo = fs.existsSync(logoPath);
  const logoAttachments = hasLogo
    ? [
        {
          filename: "logo-icon.png",
          path: logoPath,
          cid: "atriowings-logo",
          contentDisposition: "inline" as const,
        },
      ]
    : [];

  const headerLogoHtml = hasLogo
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
                <tr>
                  <td style="background-color:#FFFFFF;border-radius:10px;padding:5px 8px;vertical-align:middle;">
                    <img src="cid:atriowings-logo" alt="Atriowings HMS" width="49" height="28" style="display:block;border:0;outline:none;width:49px;height:28px;" />
                  </td>
                  <td style="padding-left:12px;vertical-align:middle;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:bold;letter-spacing:0.2px;color:#FFFFFF;">Atriowings HMS</td>
                </tr>
              </table>
              `
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  @media only screen and (max-width:600px){
    .wrap{padding:18px 10px !important;}
    .head{padding:20px 22px 16px !important;}
    .title{font-size:19px !important;}
    .lbl{padding:12px 10px 12px 20px !important;font-size:13px !important;width:38% !important;}
    .val{padding:12px 20px 12px 6px !important;font-size:14px !important;white-space:normal !important;}
    .foot{padding:16px 22px 22px !important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#d5ffff;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#d5ffff;background-image:linear-gradient(180deg,#d5ffff 0%,#d5ffff 55%,#ffffff 100%);">
    <tr>
      <td class="wrap" align="center" style="padding:36px 16px 40px;">
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background-color:#FFFFFF;border:1px solid #9ce0db;border-radius:18px;overflow:hidden;box-shadow:0 18px 45px rgba(0,89,84,0.16);">
          <tr>
            <td class="head" style="background-color:#005954;background-image:linear-gradient(120deg,#005954 0%,#005954 55%,#338b85 100%);padding:26px 36px 20px;">
              ${headerLogoHtml}<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.4;font-weight:bold;letter-spacing:2.5px;color:#5dc1b9;">NEW ENQUIRY</div>
              <div class="title" style="font-family:Arial,Helvetica,sans-serif;font-size:23px;line-height:1.3;font-weight:bold;color:#FFFFFF;padding-top:6px;">Atriowings HMS — Demo Request</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#d5ffff;padding-top:6px;">Hospital Management Software for Clinics and Hospitals</div>
            </td>
          </tr>
          <tr>
            <td style="height:5px;line-height:5px;font-size:0;background-color:#5dc1b9;background-image:linear-gradient(90deg,#005954 0%,#5dc1b9 35%,#d5ffff 50%,#5dc1b9 65%,#338b85 100%);">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:16px 0 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${htmlRows}
              </table>
            </td>
          </tr>
          <tr>
            <td class="foot" style="padding:18px 36px 26px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#338b85;">Sent via the Atriowings HMS website enquiry form.<br>Reply to this email to reach the customer directly.</td>
          </tr>
        </table>
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#338b85;padding-top:16px;">Atriowings HMS &middot; Enterprise Hospital Management Software</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
  try {
    await transporter.sendMail({
      from: `"Atriowings HMS Website" <${from}>`,
      to,
      ...(email ? { replyTo: email } : {}),
      subject: `Demo request — Atriowings HMS (${plan})`,
      text,
      html,
      attachments: logoAttachments,
    });
  } catch (err) {
    // Debug aid in the server terminal only — never logs the password.
    const e = err as { code?: string; responseCode?: number; message?: string };
    console.error(
      `[enquiry] SMTP send failed host=${host} port=${port} secure=${secure} ` +
        `code=${e.code ?? "?"} responseCode=${e.responseCode ?? "?"}: ${e.message ?? String(err)}`,
    );
    return NextResponse.json(
      { ok: false, error: "Email could not be sent. Please email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

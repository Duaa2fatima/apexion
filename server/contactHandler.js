const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_FORM_FILL_MS = 1200;
const MAX_BODY_BYTES = 20 * 1024;

const rateLimitStore = new Map();

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(value = "") {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return JSON.parse(req.body);
  }

  return new Promise((resolve, reject) => {
    let raw = "";
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("PAYLOAD_TOO_LARGE"));
        req.destroy();
        return;
      }
      raw += chunk.toString("utf8");
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

function validateSubmission(payload) {
  const name = stripHeaderBreaks(payload.name || "");
  const email = stripHeaderBreaks(payload.email || "");
  const subject = stripHeaderBreaks(
    payload.subject || payload.challenge || ""
  );
  const phone = stripHeaderBreaks(payload.phone || "");
  const company = stripHeaderBreaks(payload.company || "");
  const message = String(payload.message || "").trim();
  const nda = Boolean(payload.nda);
  const honeypot = String(payload.website || "").trim();
  const formStartedAt = Number(payload.formStartedAt || 0);

  // Silent spam trap for bots filling hidden fields
  if (honeypot.length > 0) {
    return { spam: true };
  }

  if (formStartedAt > 0 && Date.now() - formStartedAt < MIN_FORM_FILL_MS) {
    return {
      error: "Please take a moment to review your message before submitting.",
      status: 400,
    };
  }

  if (name.length < 2 || name.length > 120) {
    return { error: "Please enter your name (2-120 characters).", status: 400 };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { error: "Please provide a valid email address.", status: 400 };
  }

  if (subject.length < 3 || subject.length > 200) {
    return {
      error: "Please include a brief subject or goal (3-200 characters).",
      status: 400,
    };
  }

  if (message.length < 5 || message.length > 5000) {
    return {
      error: "Please enter a message between 5 and 5000 characters.",
      status: 400,
    };
  }

  if (phone.length > 40 || company.length > 150) {
    return { error: "Phone or company field exceeds allowed length.", status: 400 };
  }

  return {
    data: { name, email, subject, phone, company, nda, message },
  };
}

function buildEmailContent({ name, email, subject, phone, company, nda, message }) {
  const mailSubject = `[Apexion Contact] ${subject} — ${name}`;
  const text = [
    "New Contact Form Submission — Apexion Website",
    "================================================",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${subject}`,
    phone ? `Phone:   ${phone}` : null,
    company ? `Company: ${company}` : null,
    `NDA Req: ${nda ? "Yes" : "No"}`,
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: Poppins, Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #0b0d13; color: #f8fafc; border-radius: 14px; overflow: hidden; border: 1px solid #1e293b;">
      <div style="background: linear-gradient(90deg, #0f1a75, #000000); padding: 24px 28px;">
        <h2 style="margin: 0; font-size: 20px; color: #ffffff;">New Contact Form Inquiry</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">Submitted via Apexion Website</p>
      </div>
      <div style="padding: 24px 28px; font-size: 14px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <tr><td style="padding: 6px 0; color: #94a3b8; width: 110px;">Name</td><td style="padding: 6px 0; color: #ffffff; font-weight: 600;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #94a3b8;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #7b96ff;">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #94a3b8;">Subject</td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(subject)}</td></tr>
          ${phone ? `<tr><td style="padding: 6px 0; color: #94a3b8;">Phone</td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(phone)}</td></tr>` : ""}
          ${company ? `<tr><td style="padding: 6px 0; color: #94a3b8;">Company</td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(company)}</td></tr>` : ""}
          <tr><td style="padding: 6px 0; color: #94a3b8;">NDA First</td><td style="padding: 6px 0; color: #ffffff;">${nda ? "Requested" : "No"}</td></tr>
        </table>
        <div style="background: #111827; border: 1px solid #1f2937; border-radius: 10px; padding: 16px;">
          <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8;">Message</p>
          <p style="margin: 0; white-space: pre-wrap; color: #e2e8f0;">${escapeHtml(message)}</p>
        </div>
      </div>
    </div>
  `;

  return { mailSubject, text, html };
}

async function sendViaResend({ toEmail, replyTo, mailSubject, text, html }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Apexion Website <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: replyTo,
      subject: mailSubject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errText}`);
  }

  return true;
}

async function sendViaSmtp({ toEmail, replyTo, mailSubject, text, html }) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return false;

  let nodemailer;
  try {
    const mod = await import("nodemailer");
    nodemailer = mod.default || mod;
  } catch {
    throw new Error("NODEMAILER_NOT_INSTALLED");
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const fromAddress = process.env.CONTACT_FROM_EMAIL || `Apexion Website <${user}>`;

  await transporter.sendMail({
    from: fromAddress,
    to: toEmail,
    replyTo,
    subject: mailSubject,
    text,
    html,
  });

  return true;
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

export async function handleContactRequest(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { ok: false, error: "Method not allowed." });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return sendJson(res, 429, {
      ok: false,
      error: "Too many submissions from your connection. Please try again in a few minutes.",
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err.message === "PAYLOAD_TOO_LARGE") {
      return sendJson(res, 413, { ok: false, error: "Submission is too large." });
    }
    return sendJson(res, 400, { ok: false, error: "Invalid request payload." });
  }

  const validation = validateSubmission(body);
  if (validation.spam) {
    return sendJson(res, 200, {
      ok: true,
      message: "Thank you! Your message has been received.",
    });
  }
  if (validation.error) {
    return sendJson(res, validation.status || 400, {
      ok: false,
      error: validation.error,
    });
  }

  const submission = validation.data;
  const toEmail = process.env.CONTACT_TO_EMAIL || "apexion.space@gmail.com";
  const { mailSubject, text, html } = buildEmailContent(submission);

  try {
    const sent =
      (await sendViaResend({
        toEmail,
        replyTo: submission.email,
        mailSubject,
        text,
        html,
      })) ||
      (await sendViaSmtp({
        toEmail,
        replyTo: submission.email,
        mailSubject,
        text,
        html,
      }));

    if (!sent) {
      return sendJson(res, 503, {
        ok: false,
        error:
          "Email delivery service is not configured on the server yet. Please contact us directly at apexion.space@gmail.com.",
      });
    }

    return sendJson(res, 200, {
      ok: true,
      message: "Thank you! Your message has been sent successfully. Our team will get back to you shortly.",
    });
  } catch (err) {
    console.error("Contact email delivery error:", err);
    return sendJson(res, 500, {
      ok: false,
      error:
        "We could not send your message right now. Please try again shortly or email apexion.space@gmail.com.",
    });
  }
}

import { NextResponse } from "next/server";
import { brandConfig } from "@/config/brand";
import { contactConfig } from "@/config/contact";
import {
  hasContactErrors,
  validateContactInquiry,
  type ContactInquiryInput,
} from "@/lib/validation";

type ContactPayload = ContactInquiryInput;

interface DeliveryResult {
  channel: string;
  ok: boolean;
}

function buildInquirySummary(body: ContactPayload): string {
  const lines = [
    `*${brandConfig.name} — New Project Inquiry*`,
    `Name: ${body.name?.trim()}`,
    `Company: ${body.company?.trim() || "N/A"}`,
    `Email: ${body.email?.trim()}`,
    `Phone: ${body.phone?.trim() || "N/A"}`,
    `Project Type: ${body.projectType || "Other"}`,
    `Preferred Stack: ${body.technologies?.trim() || "N/A"}`,
    `Budget Scope: ${body.budget || "To be discussed"}`,
    `Timeline: ${body.timeline || "Flexible"}`,
    "",
    "Description:",
    body.description?.trim() || "",
  ];
  return lines.join("\n");
}

async function sendViaCallMeBot(message: string): Promise<DeliveryResult | null> {
  const apiKey = process.env.CALLMEBOT_APIKEY;
  if (!apiKey) return null;

  const phone = (process.env.CALLMEBOT_PHONE || contactConfig.whatsappNumber).replace(
    /[^\d]/g,
    ""
  );
  if (!phone) return null;

  const url = new URL("https://api.callmebot.com/whatsapp.php");
  url.searchParams.set("phone", phone);
  url.searchParams.set("text", message);
  url.searchParams.set("apikey", apiKey);

  try {
    const res = await fetch(url.toString(), { method: "GET" });
    return { channel: "whatsapp-callmebot", ok: res.ok };
  } catch {
    return { channel: "whatsapp-callmebot", ok: false };
  }
}

async function sendViaMetaWhatsApp(
  message: string
): Promise<DeliveryResult | null> {
  const token = process.env.WHATSAPP_CLOUD_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_CLOUD_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) return null;

  const recipient = (
    process.env.WHATSAPP_RECIPIENT_NUMBER || contactConfig.whatsappNumber
  ).replace(/[^\d]/g, "");
  if (!recipient) return null;

  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        to: recipient,
        type: "template",
        template: {
          name: templateName,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en_US" },
          components: [
            {
              type: "body",
              parameters: [{ type: "text", text: message.slice(0, 1000) }],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        to: recipient,
        type: "text",
        text: { body: message },
      };

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );
    return { channel: "whatsapp-cloud", ok: res.ok };
  } catch {
    return { channel: "whatsapp-cloud", ok: false };
  }
}

async function sendViaTwilioWhatsApp(
  message: string
): Promise<DeliveryResult | null> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  if (!accountSid || !authToken || !from) return null;

  const rawTo = (
    process.env.TWILIO_WHATSAPP_TO || contactConfig.whatsappNumber
  ).replace(/[^\d]/g, "");
  if (!rawTo) return null;

  const to = `whatsapp:+${rawTo}`;
  const formattedFrom = from.startsWith("whatsapp:") ? from : `whatsapp:${from}`;

  const form = new URLSearchParams({
    From: formattedFrom,
    To: to,
    Body: message,
  });

  try {
    const credentials = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      }
    );
    return { channel: "whatsapp-twilio", ok: res.ok };
  } catch {
    return { channel: "whatsapp-twilio", ok: false };
  }
}

async function sendViaWebhook(
  body: ContactPayload,
  message: string
): Promise<DeliveryResult | null> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) return null;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studio: brandConfig.name,
        receivedAt: new Date().toISOString(),
        targetWhatsApp: contactConfig.whatsappNumber,
        targetEmail: contactConfig.email,
        whatsappMessage: message,
        inquiry: {
          name: body.name?.trim(),
          company: body.company?.trim() || null,
          email: body.email?.trim(),
          phone: body.phone?.trim() || null,
          projectType: body.projectType || "Other",
          technologies: body.technologies?.trim() || null,
          budget: body.budget || null,
          timeline: body.timeline || null,
          description: body.description?.trim(),
        },
      }),
    });
    return { channel: "webhook", ok: res.ok };
  } catch {
    return { channel: "webhook", ok: false };
  }
}

async function sendViaResend(
  body: ContactPayload,
  message: string
): Promise<DeliveryResult | null> {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) return null;

  const toEmail = process.env.CONTACT_TO_EMAIL || contactConfig.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: body.email?.trim(),
        subject: `[${brandConfig.name}] New Project Inquiry from ${body.name?.trim()}`,
        text: message,
      }),
    });
    return { channel: "resend-email", ok: res.ok };
  } catch {
    return { channel: "resend-email", ok: false };
  }
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validationErrors = validateContactInquiry(body);
  if (hasContactErrors(validationErrors)) {
    const firstError =
      validationErrors.name ||
      validationErrors.email ||
      validationErrors.description ||
      "Invalid inquiry fields.";
    return NextResponse.json(
      { delivered: false, message: firstError, errors: validationErrors },
      { status: 400 }
    );
  }

  const message = buildInquirySummary(body);

  const attempts = (
    await Promise.all([
      sendViaMetaWhatsApp(message),
      sendViaCallMeBot(message),
      sendViaTwilioWhatsApp(message),
      sendViaWebhook(body, message),
      sendViaResend(body, message),
    ])
  ).filter((res): res is DeliveryResult => res !== null);

  if (attempts.length === 0) {
    // Honest unconfigured state: never pretend a background WhatsApp/email message was sent
    return NextResponse.json(
      {
        delivered: false,
        configured: false,
        message:
          "Background WhatsApp/email delivery is not configured on the server yet (add CALLMEBOT_APIKEY, Meta WhatsApp Cloud credentials, CONTACT_WEBHOOK_URL, or RESEND_API_KEY). Use WhatsApp (Prefilled) or Open Email Draft below—your entered details are ready.",
      },
      { status: 501 }
    );
  }

  const succeeded = attempts.filter((a) => a.ok).map((a) => a.channel);
  if (succeeded.length === 0) {
    return NextResponse.json(
      {
        delivered: false,
        configured: true,
        message:
          "Background delivery provider returned an error. Please use WhatsApp (Prefilled) or Open Email Draft below.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    delivered: true,
    configured: true,
    channels: succeeded,
    message:
      "Thank you! Your project inquiry has been delivered in the background to our team.",
  });
}

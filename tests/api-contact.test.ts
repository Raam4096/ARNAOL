import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleContactPost as POST } from "@/lib/contactHandler";

const ENV_KEYS = [
  "CALLMEBOT_APIKEY",
  "CALLMEBOT_PHONE",
  "WHATSAPP_CLOUD_ACCESS_TOKEN",
  "WHATSAPP_CLOUD_PHONE_NUMBER_ID",
  "TWILIO_ACCOUNT_SID",
  "TWILIO_AUTH_TOKEN",
  "TWILIO_WHATSAPP_FROM",
  "CONTACT_WEBHOOK_URL",
  "RESEND_API_KEY",
  "CONTACT_TO_EMAIL",
];

describe("POST /api/contact", () => {
  const originalEnv: Record<string, string | undefined> = {};

  beforeEach(() => {
    for (const key of ENV_KEYS) {
      originalEnv[key] = process.env[key];
      delete process.env[key];
    }
  });

  afterEach(() => {
    for (const key of ENV_KEYS) {
      if (originalEnv[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = originalEnv[key];
      }
    }
    vi.restoreAllMocks();
  });

  it("returns 400 for invalid JSON payload", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      body: "not-json",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("returns 400 when required inquiry fields fail validation", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "A",
        email: "bad-email",
        description: "too short",
      }),
    });
    const res = await POST(req);
    const data = (await res.json()) as { delivered: boolean };
    expect(res.status).toBe(400);
    expect(data.delivered).toBe(false);
  });

  it("returns 501 honestly when no background provider env vars are configured", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Client",
        email: "client@example.com",
        projectType: "Web Application",
        description: "Looking to build a custom ERP and workflow portal.",
      }),
    });
    const res = await POST(req);
    const data = (await res.json()) as {
      delivered: boolean;
      configured: boolean;
    };
    expect(res.status).toBe(501);
    expect(data.delivered).toBe(false);
    expect(data.configured).toBe(false);
  });

  it("delivers in background via CallMeBot when CALLMEBOT_APIKEY is configured", async () => {
    process.env.CALLMEBOT_APIKEY = "demo-api-key";
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("OK", { status: 200 }));

    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Client",
        email: "client@example.com",
        projectType: "Workflow Automation",
        description: "We need an automated workflow for client onboarding.",
      }),
    });

    const res = await POST(req);
    const data = (await res.json()) as {
      delivered: boolean;
      configured: boolean;
      channels: string[];
    };

    expect(res.status).toBe(200);
    expect(data.delivered).toBe(true);
    expect(data.configured).toBe(true);
    expect(data.channels).toEqual(["whatsapp-callmebot"]);
    expect(fetchMock).toHaveBeenCalledOnce();
    const calledUrl = String(fetchMock.mock.calls[0][0]);
    expect(calledUrl).toContain("https://api.callmebot.com/whatsapp.php");
    expect(calledUrl).toContain("phone=918008397100");
  });

  it("returns 502 when configured webhook provider fails", async () => {
    process.env.CONTACT_WEBHOOK_URL = "https://example.com/webhook";
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("Upstream error", { status: 500 })
    );

    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Client",
        email: "client@example.com",
        description: "Testing webhook failure handling on inquiry route.",
      }),
    });

    const res = await POST(req);
    const data = (await res.json()) as {
      delivered: boolean;
      configured: boolean;
    };

    expect(res.status).toBe(502);
    expect(data.delivered).toBe(false);
    expect(data.configured).toBe(true);
  });
});

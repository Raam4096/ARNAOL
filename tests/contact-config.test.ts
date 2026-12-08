import { describe, expect, it } from "vitest";
import {
  buildMailtoUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
  contactConfig,
} from "@/config/contact";
import { brandConfig } from "@/config/brand";

describe("contactConfig and URL builders", () => {
  it("uses the configured studio Gmail and phone/WhatsApp number", () => {
    expect(contactConfig.email).toBe("janakirampedireddi@gmail.com");
    expect(contactConfig.whatsappNumber).toBe("918008397100");
    expect(contactConfig.phoneNumber).toBe("+918008397100");
    expect(contactConfig.isEmailPlaceholder).toBe(false);
    expect(contactConfig.isWhatsAppPlaceholder).toBe(false);
  });

  it("exposes LinkedIn profiles only and no GitHub links", () => {
    expect(contactConfig.socialLinks).toHaveLength(3);
    for (const link of contactConfig.socialLinks) {
      expect(link.platform).toBe("linkedin");
      expect(link.href).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
      expect(link.href.toLowerCase()).not.toContain("github.com");
    }
  });

  it("builds valid tel, WhatsApp, and mailto URLs with prefilled details", () => {
    expect(buildPhoneUrl()).toBe("tel:+918008397100");

    const waUrl = buildWhatsAppUrl({
      name: "Sam",
      projectType: "AI Agent",
      description: "Need log triage agent",
    });
    expect(waUrl.startsWith("https://wa.me/918008397100?text=")).toBe(true);
    expect(decodeURIComponent(waUrl)).toContain(brandConfig.name);
    expect(decodeURIComponent(waUrl)).toContain("Sam");
    expect(decodeURIComponent(waUrl)).toContain("AI Agent");

    const mailUrl = buildMailtoUrl({
      name: "Sam",
      projectType: "Web Application",
    });
    expect(mailUrl.startsWith(`mailto:${contactConfig.email}?subject=`)).toBe(true);
    expect(decodeURIComponent(mailUrl)).toContain(`[${brandConfig.name}]`);
    expect(decodeURIComponent(mailUrl)).toContain("Web Application");
  });
});

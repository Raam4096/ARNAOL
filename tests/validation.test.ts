import { describe, expect, it } from "vitest";
import { hasContactErrors, validateContactInquiry } from "@/lib/validation";

describe("validateContactInquiry", () => {
  it("flags empty and whitespace-only required fields", () => {
    const errors = validateContactInquiry({
      name: " ",
      email: "",
      description: "   ",
    });

    expect(hasContactErrors(errors)).toBe(true);
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.description).toBeDefined();
  });

  it("enforces minimum lengths and valid email format", () => {
    const errors = validateContactInquiry({
      name: "A",
      email: "not-an-email",
      description: "Too short",
    });

    expect(errors.name).toContain("at least 2 characters");
    expect(errors.email).toContain("valid email");
    expect(errors.description).toContain("at least 15 characters");
  });

  it("accepts exact boundary lengths after trimming", () => {
    const errors = validateContactInquiry({
      name: "  JR  ",
      email: "  client@example.com  ",
      description: "  123456789012345  ",
    });

    expect(hasContactErrors(errors)).toBe(false);
    expect(errors).toEqual({});
  });
});

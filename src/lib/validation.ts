export interface ContactInquiryInput {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  technologies?: string;
  budget?: string;
  timeline?: string;
  description?: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  description?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates required contact inquiry fields consistently across both
 * the client form and the POST /api/contact route handler.
 */
export function validateContactInquiry(
  input: ContactInquiryInput
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const description = input.description?.trim() ?? "";

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address in the format you@example.com.";
  }

  if (description.length < 15) {
    errors.description =
      "Please share a short project description (at least 15 characters).";
  }

  return errors;
}

export function hasContactErrors(errors: ContactFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

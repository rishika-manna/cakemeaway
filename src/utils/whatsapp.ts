import { BAKERY_CONFIG } from '../config/bakeryConfig';

export interface EnquiryFormInput {
  name: string;
  contactNumber: string;
  occasion: string;
  cakeType: string;
  approxSize: string;
  preferredDate: string;
  inspiration: string;
  additionalNotes: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  contactNumber?: string;
  occasion?: string;
  cakeType?: string;
  preferredDate?: string;
}

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateEnquiryForm(input: EnquiryFormInput): {
  valid: boolean;
  errors: EnquiryValidationErrors;
} {
  const errors: EnquiryValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const digits = sanitizePhoneDigits(input.contactNumber);
  if (digits.length < 10 || digits.length > 15) {
    errors.contactNumber = 'Please enter a valid 10–15 digit contact number.';
  }

  if (!input.occasion.trim()) {
    errors.occasion = 'Tell us what occasion we are celebrating.';
  }

  if (!input.cakeType.trim()) {
    errors.cakeType = 'Please choose a cake style (Customised, Bento, or Celebration).';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select your preferred celebration date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(message?: string): string {
  const text = (message ?? BAKERY_CONFIG.contact.defaultPrefillMessage).trim();
  const encoded = encodeURIComponent(text);
  return `${BAKERY_CONFIG.contact.whatsappBaseUrl}?text=${encoded}`;
}

export function buildStyleEnquiryUrl(cakeTitle: string, categoryLabel: string): string {
  const msg = [
    `Hi Cake Me Away! I'd love to enquire about a 100% vegetarian, egg-free cake inspired by "${cakeTitle}" (${categoryLabel}).`,
    'Could we discuss design ideas, availability, flavours, and pricing for my pre-order?',
  ].join('\n');
  return buildWhatsAppUrl(msg);
}

export function formatEnquiryMessage(input: EnquiryFormInput): string {
  const lines = [
    `Hi Cake Me Away! I'd love to enquire about a 100% vegetarian cake pre-order.`,
    ``,
    `• Name: ${input.name.trim()}`,
    `• Contact Number: ${input.contactNumber.trim()}`,
    `• Occasion: ${input.occasion.trim()}`,
    `• Cake Type: ${input.cakeType.trim()}`,
  ];

  if (input.approxSize.trim()) {
    lines.push(`• Approximate Size / Servings Note: ${input.approxSize.trim()}`);
  }

  lines.push(`• Preferred Date: ${input.preferredDate.trim()}`);

  if (input.inspiration.trim()) {
    lines.push(`• Design Inspiration / Reference: ${input.inspiration.trim()}`);
  }

  if (input.additionalNotes.trim()) {
    lines.push(`• Additional Notes: ${input.additionalNotes.trim()}`);
  }

  lines.push(``);
  lines.push(`Looking forward to discussing availability, flavours, and pricing with you!`);

  return lines.join('\n');
}

export function buildEnquiryWhatsAppUrl(input: EnquiryFormInput): string {
  return buildWhatsAppUrl(formatEnquiryMessage(input));
}

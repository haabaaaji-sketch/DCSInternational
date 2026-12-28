import { siteConfig } from '../config/siteConfig';

export const ENQUIRY_CATEGORIES = [
  'International Business Representation',
  'Strategic Sourcing',
  'India Market Entry',
  'Business Development',
  'Consulting & Advisory',
  'Manufacturing Partnerships',
  'Sustainable Ventures',
  'Other',
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number];

export interface EnquiryPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  phoneNumber: string;
  natureOfEnquiry: EnquiryCategory | '';
  industry: string;
  message: string;
  /** Hidden spam-protection honeypot field — must remain empty */
  website?: string;
}

export interface ValidationErrors {
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  country?: string;
  phoneNumber?: string;
  natureOfEnquiry?: string;
  industry?: string;
  message?: string;
}

export interface EnquirySubmissionResult {
  ok: boolean;
  delivered: boolean;
  referenceCode?: string;
  statusMessage: string;
  errorMessage?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{6,22}$/;

export function validateEnquiry(data: EnquiryPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!data.companyName.trim() || data.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or organisation name.';
  }

  if (!data.businessEmail.trim() || !EMAIL_PATTERN.test(data.businessEmail.trim())) {
    errors.businessEmail = 'Please enter a valid business email address.';
  }

  if (!data.country.trim() || data.country.trim().length < 2) {
    errors.country = 'Please specify your country.';
  }

  if (data.phoneNumber.trim() && !PHONE_PATTERN.test(data.phoneNumber.trim())) {
    errors.phoneNumber = 'Please enter a valid telephone number (include country code if applicable).';
  }

  if (!data.natureOfEnquiry) {
    errors.natureOfEnquiry = 'Please select the nature of your enquiry.';
  }

  if (!data.industry.trim() || data.industry.trim().length < 2) {
    errors.industry = 'Please specify your industry or sector.';
  }

  if (!data.message.trim() || data.message.trim().length < 20) {
    errors.message = 'Please provide at least 20 characters outlining your business requirement.';
  }

  return errors;
}

export async function submitEnquiry(
  data: EnquiryPayload,
  formLoadedAtMs: number,
): Promise<EnquirySubmissionResult> {
  // Honeypot spam protection
  if (data.website && data.website.trim().length > 0) {
    return {
      ok: false,
      delivered: false,
      errorMessage: 'Automated submission rejected.',
      statusMessage: 'Submission rejected by spam protection.',
    };
  }

  // Time-based bot guard (< 1.5s between mount and submit)
  if (Date.now() - formLoadedAtMs < 1500) {
    return {
      ok: false,
      delivered: false,
      errorMessage: 'Please review your details before submitting.',
      statusMessage: 'Please wait a moment and submit again.',
    };
  }

  const endpoint = siteConfig.integrations.enquiryApiEndpoint;

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: data.fullName.trim(),
          companyName: data.companyName.trim(),
          businessEmail: data.businessEmail.trim(),
          country: data.country.trim(),
          phoneNumber: data.phoneNumber.trim(),
          natureOfEnquiry: data.natureOfEnquiry,
          industry: data.industry.trim(),
          message: data.message.trim(),
          submittedAt: new Date().toISOString(),
        }),
      });

      let responseJson: { ok?: boolean; referenceCode?: string; error?: string } | null = null;
      try {
        responseJson = await response.json();
      } catch {
        responseJson = null;
      }

      if (!response.ok || (responseJson && responseJson.ok === false)) {
        return {
          ok: false,
          delivered: false,
          statusMessage: 'Enquiry service returned an error.',
          errorMessage:
            responseJson?.error ||
            `Unable to transmit enquiry (HTTP ${response.status}). Please try again or use our configured direct contact details.`,
        };
      }

      const referenceCode =
        responseJson?.referenceCode || `DCS-${Date.now().toString(36).toUpperCase()}`;
      return {
        ok: true,
        delivered: true,
        referenceCode,
        statusMessage: 'Your enquiry has been submitted to DCS International LLP.',
      };
    } catch {
      return {
        ok: false,
        delivered: false,
        statusMessage: 'Network transmission error.',
        errorMessage:
          'Unable to reach the configured enquiry server. Please verify your connection or copy your enquiry summary below.',
      };
    }
  }

  // Backend endpoint not yet provisioned: validate honestly without claiming delivery
  const referenceCode = `DRAFT-${Date.now().toString(36).toUpperCase()}`;
  return {
    ok: true,
    delivered: false,
    referenceCode,
    statusMessage:
      'Enquiry validated locally. Live email and CRM delivery will activate once backend contact routing is connected.',
  };
}

export function formatEnquirySummary(data: EnquiryPayload): string {
  return [
    'DCS INTERNATIONAL LLP — BUSINESS ENQUIRY SUMMARY',
    `Full Name: ${data.fullName}`,
    `Company Name: ${data.companyName}`,
    `Business Email: ${data.businessEmail}`,
    `Country: ${data.country}`,
    `Phone Number: ${data.phoneNumber || 'Not provided'}`,
    `Nature of Enquiry: ${data.natureOfEnquiry}`,
    `Industry: ${data.industry}`,
    `Message:\n${data.message}`,
  ].join('\n');
}

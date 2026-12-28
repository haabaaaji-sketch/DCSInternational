export interface ContactDetailsConfig {
  isConfigured: boolean;
  email: string;
  phone: string;
  registeredAddress: string;
  businessHours: string;
}

export interface SocialLinksConfig {
  linkedinUrl: string | null;
  whatsappBusinessNumber: string | null;
}

export interface IntegrationConfig {
  enquiryApiEndpoint: string | null;
  crmWebhookEnabled: boolean;
  analyticsMeasurementId: string | null;
}

export interface SiteConfig {
  companyName: string;
  tagline: string;
  supportingStatement: string;
  copyrightYear: number;
  leadershipPhotoUrl: string | null;
  contact: ContactDetailsConfig;
  social: SocialLinksConfig;
  integrations: IntegrationConfig;
}

/**
 * Central site configuration for DCS International LLP.
 * Update these fields when official contact details, portrait assets,
 * or backend/CRM endpoints are provisioned.
 */
export const siteConfig: SiteConfig = {
  companyName: 'DCS INTERNATIONAL LLP',
  tagline: 'Connecting Global Opportunities with Indian Capabilities',
  supportingStatement: 'International Business | Sourcing | Representation | Consulting',
  copyrightYear: 2026,
  leadershipPhotoUrl: import.meta.env.VITE_LEADERSHIP_PHOTO_URL || '/assets/shrinivas-modak.jpg',
  contact: {
    isConfigured: Boolean(import.meta.env.VITE_CONTACT_EMAIL),
    email: import.meta.env.VITE_CONTACT_EMAIL || '[Configurable: Official Business Email]',
    phone: import.meta.env.VITE_CONTACT_PHONE || '[Configurable: Business Telephone]',
    registeredAddress:
      import.meta.env.VITE_REGISTERED_ADDRESS || '[Configurable: Registered Office Address, India]',
    businessHours: 'Monday – Friday, 09:30 – 18:30 IST',
  },
  social: {
    linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || null,
    whatsappBusinessNumber: import.meta.env.VITE_WHATSAPP_NUMBER || null,
  },
  integrations: {
    enquiryApiEndpoint: import.meta.env.VITE_ENQUIRY_API_ENDPOINT || null,
    crmWebhookEnabled: false,
    analyticsMeasurementId: import.meta.env.VITE_ANALYTICS_ID || null,
  },
};

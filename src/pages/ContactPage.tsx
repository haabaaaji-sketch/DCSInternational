import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroConnectivityBackdrop } from '../components/CorporateVisuals';
import { siteConfig } from '../config/siteConfig';
import {
  ENQUIRY_CATEGORIES,
  EnquiryCategory,
  EnquiryPayload,
  EnquirySubmissionResult,
  ValidationErrors,
  formatEnquirySummary,
  submitEnquiry,
  validateEnquiry,
} from '../services/enquiryService';

const INITIAL_FORM: EnquiryPayload = {
  fullName: '',
  companyName: '',
  businessEmail: '',
  country: '',
  phoneNumber: '',
  natureOfEnquiry: '',
  industry: '',
  message: '',
  website: '',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<EnquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const formLoadedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    const preselectedCategory = searchParams.get('category');
    if (
      preselectedCategory &&
      (ENQUIRY_CATEGORIES as readonly string[]).includes(preselectedCategory)
    ) {
      setForm((prev) => ({
        ...prev,
        natureOfEnquiry: preselectedCategory as EnquiryCategory,
      }));
    }
  }, [searchParams]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);

    const validationErrors = validateEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const submissionResult = await submitEnquiry(form, formLoadedAtRef.current);
      setResult(submissionResult);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopySummary() {
    const summary = formatEnquirySummary(form);
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setResult(null);
    setCopiedSummary(false);
    formLoadedAtRef.current = Date.now();
  }

  const { contact, social } = siteConfig;

  return (
    <>
      <PageMeta
        title="Contact Us | DCS International LLP"
        description="Connect with DCS International LLP for international business representation, strategic sourcing, India market entry, and industrial consulting."
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F36] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#009C95]">Contact Us</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Let&apos;s Explore Opportunities Together
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Whether you are an international company exploring India, an Indian manufacturer
              seeking global opportunities, or a business looking for strategic consulting, we
              would be pleased to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Enquiry Form */}
            <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-6 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#102A43]">Business Enquiry</h2>
              <p className="mt-2 text-sm text-[#344054]">
                Please complete the fields below. Fields marked with{' '}
                <span className="text-[#E58A32]">*</span> are required.
              </p>

              {/* Submission Outcome Banner */}
              {result && result.ok && (
                <div
                  role="status"
                  className={`mt-6 rounded-lg border p-5 ${
                    result.delivered
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-[#2877A5]/30 bg-[#F4F7FA] text-[#102A43]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {result.delivered ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <Info className="h-5 w-5 text-[#2877A5] shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-2 text-sm">
                      <p className="font-semibold">
                        {result.delivered
                          ? 'Enquiry Submitted Successfully'
                          : 'Enquiry Validated (Preview Mode — Not Yet Transmitted)'}
                      </p>
                      <p>{result.statusMessage}</p>
                      {result.referenceCode && (
                        <p className="text-xs text-slate-600 tabular-nums">
                          Reference: <span className="font-semibold">{result.referenceCode}</span>
                        </p>
                      )}
                      <div className="pt-2 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-slate-50 transition-colors"
                        >
                          {copiedSummary ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#009C95]" />
                              <span>Copied Summary</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Enquiry Summary</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-slate-50 transition-colors"
                        >
                          <span>Start New Enquiry</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {result && !result.ok && (
                <div
                  role="alert"
                  className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900 flex items-start gap-3"
                >
                  <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Unable to Submit Enquiry</p>
                    <p className="mt-1">{result.errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Spam Protection Honeypot (Hidden from users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#102A43]"
                    >
                      Full Name <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-sm font-semibold text-[#102A43]"
                    >
                      Company Name <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Organisation name"
                      aria-invalid={Boolean(errors.companyName)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                        errors.companyName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="businessEmail"
                      className="block text-sm font-semibold text-[#102A43]"
                    >
                      Business Email <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="businessEmail"
                      name="businessEmail"
                      type="email"
                      required
                      value={form.businessEmail}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.businessEmail)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                        errors.businessEmail ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.businessEmail && (
                      <p className="mt-1 text-xs text-red-600">{errors.businessEmail}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="block text-sm font-semibold text-[#102A43]"
                    >
                      Country <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="country"
                      name="country"
                      type="text"
                      required
                      value={form.country}
                      onChange={handleChange}
                      placeholder="e.g., Germany, India, Singapore"
                      aria-invalid={Boolean(errors.country)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                        errors.country ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.country && (
                      <p className="mt-1 text-xs text-red-600">{errors.country}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-[#102A43]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      placeholder="+Country Code Number"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                        errors.phoneNumber ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-xs text-red-600">{errors.phoneNumber}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="industry"
                      className="block text-sm font-semibold text-[#102A43]"
                    >
                      Industry <span className="text-[#E58A32]">*</span>
                    </label>
                    <input
                      id="industry"
                      name="industry"
                      type="text"
                      required
                      value={form.industry}
                      onChange={handleChange}
                      placeholder="e.g., Specialty Chemicals, Polymers"
                      aria-invalid={Boolean(errors.industry)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                        errors.industry ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.industry && (
                      <p className="mt-1 text-xs text-red-600">{errors.industry}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="natureOfEnquiry"
                    className="block text-sm font-semibold text-[#102A43]"
                  >
                    Nature of Enquiry <span className="text-[#E58A32]">*</span>
                  </label>
                  <select
                    id="natureOfEnquiry"
                    name="natureOfEnquiry"
                    required
                    value={form.natureOfEnquiry}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.natureOfEnquiry)}
                    className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#102A43] focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                      errors.natureOfEnquiry ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    <option value="">Select nature of enquiry</option>
                    {ENQUIRY_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errors.natureOfEnquiry && (
                    <p className="mt-1 text-xs text-red-600">{errors.natureOfEnquiry}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#102A43]">
                    Message <span className="text-[#E58A32]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Outline your business objectives, target products or markets, and timeline."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-sm text-[#102A43] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#009C95] ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E58A32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#cf7824] disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Processing...' : 'Submit Enquiry'}</span>
                  </button>

                  {!siteConfig.integrations.enquiryApiEndpoint && (
                    <p className="text-xs text-slate-500">
                      Form validation active · Backend delivery endpoint configurable
                    </p>
                  )}
                </div>
              </form>
            </div>

            {/* Right Column: Configurable Corporate Contact Details */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-lg border border-slate-200 bg-white p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Corporate Office &amp; Channels
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#102A43]">
                  DCS International LLP
                </h2>
                <p className="mt-2 text-sm text-[#344054] leading-relaxed">
                  International Business | Sourcing | Representation | Consulting
                </p>

                <dl className="mt-6 space-y-5 border-t border-slate-200 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#2877A5] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#102A43]">Business Email</dt>
                      <dd className="mt-0.5 text-[#344054]">
                        {contact.isConfigured ? (
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-[#2877A5] hover:underline"
                          >
                            {contact.email}
                          </a>
                        ) : (
                          <span>{contact.email}</span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#2877A5] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#102A43]">Telephone</dt>
                      <dd className="mt-0.5 text-[#344054]">{contact.phone}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#2877A5] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#102A43]">Registered Address</dt>
                      <dd className="mt-0.5 text-[#344054]">{contact.registeredAddress}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#2877A5] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#102A43]">Business Hours</dt>
                      <dd className="mt-0.5 text-[#344054]">{contact.businessHours}</dd>
                    </div>
                  </div>
                </dl>

                {/* Social & Messaging Channels */}
                <div className="mt-7 border-t border-slate-200 pt-6 space-y-3">
                  <p className="text-xs font-semibold tracking-wide text-[#102A43]">
                    Direct Channels
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {social.linkedinUrl ? (
                      <a
                        href={social.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50 transition-colors"
                      >
                        <Linkedin className="h-4 w-4 text-[#2877A5]" />
                        <span>LinkedIn Profile</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-[#F4F7FA] px-3.5 py-2 text-xs font-medium text-slate-600">
                        <Linkedin className="h-4 w-4 text-[#2877A5]" />
                        <span>LinkedIn: [Configurable]</span>
                      </span>
                    )}

                    {social.whatsappBusinessNumber ? (
                      <a
                        href={`https://wa.me/${social.whatsappBusinessNumber.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#102A43] hover:bg-slate-50 transition-colors"
                      >
                        <MessageSquare className="h-4 w-4 text-[#009C95]" />
                        <span>WhatsApp Business</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-[#F4F7FA] px-3.5 py-2 text-xs font-medium text-slate-600">
                        <MessageSquare className="h-4 w-4 text-[#009C95]" />
                        <span>WhatsApp Business: [Configurable]</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {!contact.isConfigured && (
                <div className="rounded-lg border border-slate-200 bg-white p-6 text-xs text-slate-600 leading-relaxed">
                  <p className="font-semibold text-[#102A43]">Configuration Notice</p>
                  <p className="mt-1.5">
                    Official email, telephone, registered office address, social links, and live
                    enquiry routing are centrally configurable via environment variables and{' '}
                    <code className="font-mono text-[#102A43]">siteConfig</code> without modifying
                    page components.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

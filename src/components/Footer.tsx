import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Ventures', to: '/ventures' },
  { label: 'Contact', to: '/contact' },
];

const BUSINESS_AREAS = [
  { label: 'International Business', to: '/services#international-representation' },
  { label: 'Strategic Sourcing', to: '/services#strategic-sourcing' },
  { label: 'Business Development', to: '/services#business-development' },
  { label: 'Consulting & Advisory', to: '/services#consulting-advisory' },
  { label: 'Entrepreneurial Ventures', to: '/ventures' },
];

export function Footer() {
  const { contact, social, copyrightYear } = siteConfig;

  return (
    <footer className="bg-[#0B1F36] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block font-display text-lg font-extrabold tracking-tight text-white"
            >
              DCS INTERNATIONAL LLP
            </Link>
            <p className="text-sm font-medium text-[#009C95] leading-relaxed">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {siteConfig.supportingStatement}
            </p>

            {/* Configurable Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {social.linkedinUrl ? (
                <a
                  href={social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="DCS International LLP on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:border-[#009C95] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  title="LinkedIn profile configurable in site settings"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:border-[#009C95] hover:text-white transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#009C95]" />
                  <span>LinkedIn (Configurable)</span>
                </Link>
              )}

              {social.whatsappBusinessNumber && (
                <a
                  href={`https://wa.me/${social.whatsappBusinessNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact via WhatsApp Business"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:border-[#009C95] hover:text-white transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#009C95]" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Areas */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Business Areas
            </h2>
            <ul className="mt-4 space-y-2.5">
              {BUSINESS_AREAS.map((area) => (
                <li key={area.label}>
                  <Link
                    to={area.to}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Configurable Contact Information */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#009C95] shrink-0 mt-0.5" />
                {contact.isConfigured ? (
                  <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                    {contact.email}
                  </a>
                ) : (
                  <span className="text-slate-300">{contact.email}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#009C95] shrink-0 mt-0.5" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#009C95] shrink-0 mt-0.5" />
                <span>{contact.registeredAddress}</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md bg-[#E58A32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#cf7824] transition-colors"
              >
                Submit a Business Enquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {copyrightYear} DCS International LLP. All Rights Reserved.</p>
          <p>India-Based International Business, Sourcing &amp; Advisory Firm</p>
        </div>
      </div>
    </footer>
  );
}

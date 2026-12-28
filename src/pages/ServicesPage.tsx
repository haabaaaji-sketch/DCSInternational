import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Globe2,
  Handshake,
  PackageSearch,
  TrendingUp,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroConnectivityBackdrop } from '../components/CorporateVisuals';
import { Reveal } from '../components/Reveal';
import type { EnquiryCategory } from '../services/enquiryService';

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  details: string[];
  enquiryCategory: EnquiryCategory;
  icon: typeof Globe2;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'international-representation',
    code: '01',
    title: 'International Representation',
    summary:
      'Represent overseas companies, products, technologies and interests in India and selected markets.',
    details: [
      'Dedicated in-market commercial representation for overseas principals',
      'Product, technology, and capability positioning with Indian industrial buyers',
      'Ongoing customer engagement, account coordination, and commercial follow-through',
    ],
    enquiryCategory: 'International Business Representation',
    icon: Globe2,
  },
  {
    id: 'strategic-sourcing',
    code: '02',
    title: 'Strategic Sourcing',
    summary:
      'Supplier identification, qualification, procurement support and supply-chain development.',
    details: [
      'Structured identification and commercial screening of Indian manufacturers',
      'Capability and reliability assessment aligned with international buyer expectations',
      'Supply-chain coordination, commercial negotiation, and continuity support',
    ],
    enquiryCategory: 'Strategic Sourcing',
    icon: PackageSearch,
  },
  {
    id: 'business-development',
    code: '03',
    title: 'Business Development',
    summary:
      'Market mapping, customer identification, sales development and commercial partnerships.',
    details: [
      'Target sector mapping and commercial opportunity qualification',
      'Qualified customer identification and structured outreach',
      'Sales pipeline building and long-term commercial relationship development',
    ],
    enquiryCategory: 'Business Development',
    icon: TrendingUp,
  },
  {
    id: 'consulting-advisory',
    code: '04',
    title: 'Consulting & Advisory',
    summary:
      'Business strategy, market-entry planning, sales organisation and commercial process support.',
    details: [
      'India market-entry strategy and commercial feasibility evaluation',
      'Sales organisation structuring and go-to-market execution frameworks',
      'Operations, supply-chain consulting, and senior-level strategic advisory',
    ],
    enquiryCategory: 'Consulting & Advisory',
    icon: Briefcase,
  },
  {
    id: 'technical-commercial-solutions',
    code: '05',
    title: 'Technical-Commercial Solutions',
    summary:
      'Support across chemicals, materials, process products, industrial technologies and related equipment.',
    details: [
      'Techno-commercial evaluation bridging engineering specifications and commercial viability',
      'Support for specialty chemicals, catalysts, polymers, and process materials',
      'Alignment of industrial technologies and related equipment with application needs',
    ],
    enquiryCategory: 'India Market Entry',
    icon: Cpu,
  },
  {
    id: 'partnership-development',
    code: '06',
    title: 'Partnership Development',
    summary:
      'Facilitate collaborations, outsourcing, toll manufacturing and business alliances.',
    details: [
      'Identification and evaluation of credible Indian manufacturing and tolling partners',
      'Structuring outsourcing and collaborative commercial arrangements',
      'Long-term alliance building anchored in mutual transparency and accountability',
    ],
    enquiryCategory: 'Manufacturing Partnerships',
    icon: Handshake,
  },
];

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Our Services | DCS International LLP"
        description="International representation, strategic sourcing, business development, consulting & advisory, technical-commercial solutions, and partnership development."
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F36] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#009C95]">Our Services</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              A Flexible Platform Across the Commercial Value Chain
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Our role is to identify, connect, evaluate and help execute opportunities — not
              merely introduce contacts.
            </p>
          </div>
        </div>
      </section>

      {/* Core Positioning Statement Strip */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display text-base sm:text-lg font-semibold text-[#102A43]">
            &ldquo;A trusted partner can bridge the gap between opportunity, technical
            understanding and successful execution.&rdquo;
          </p>
          <Link
            to="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2877A5] hover:text-[#102A43] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Explore Industries &amp; Value Chain</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Six Service Sections */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-7 sm:p-9 transition-colors hover:border-[#2877A5]/50"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#F4F7FA] border border-slate-200 text-[#009C95]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-display text-sm font-bold text-[#2877A5] tabular-nums">
                          Service {service.code}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-2xl font-bold text-[#102A43]">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base text-[#344054] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between gap-6 lg:border-l lg:border-slate-200 lg:pl-8">
                      <div>
                        <h3 className="text-xs font-semibold tracking-wide text-[#009C95]">
                          Key Engagement Scope
                        </h3>
                        <ul className="mt-4 list-disc pl-5 space-y-3 text-sm sm:text-base text-[#344054] marker:text-[#009C95]">
                          {service.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <Link
                          to={`/contact?category=${encodeURIComponent(service.enquiryCategory)}`}
                          className="inline-flex items-center gap-2 rounded-md bg-[#E58A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#cf7824] transition-colors whitespace-nowrap"
                        >
                          <span>Discuss This Requirement</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

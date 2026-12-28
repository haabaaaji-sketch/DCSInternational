import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Handshake, ShieldCheck, TrendingUp } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroConnectivityBackdrop } from '../components/CorporateVisuals';
import { Reveal } from '../components/Reveal';

const GLOBAL_LANDSCAPE = [
  {
    title: 'Supply-chain diversification',
    description:
      'Businesses seek alternative sourcing destinations, resilient suppliers and dependable local partners.',
  },
  {
    title: 'Market access',
    description:
      'Entering a new geography requires local knowledge, customer relationships and commercial execution.',
  },
  {
    title: 'Specialised expertise',
    description:
      'Technical products demand partners who understand both product performance and commercial realities.',
  },
];

const RECOGNIZED_GAPS = [
  {
    title: 'Local market intelligence',
    description: 'Understand the market, industry structure, customers and competitive landscape.',
  },
  {
    title: 'Trusted relationships',
    description: 'Identify credible manufacturers, customers and business partners.',
  },
  {
    title: 'Technical-commercial evaluation',
    description: 'Assess suitability, quality, cost, capability and commercial terms.',
  },
  {
    title: 'Business development & execution',
    description: 'Convert initial discussions into structured opportunities and sustainable business.',
  },
];

const PRINCIPLES = [
  {
    number: '01',
    title: 'Experience-led',
    description:
      'Build on decades of techno-commercial experience across sales, marketing, sourcing, supply chain, production and business leadership.',
  },
  {
    number: '02',
    title: 'Opportunity-driven',
    description:
      'Identify meaningful business opportunities and develop them into practical, commercially viable engagements.',
  },
  {
    number: '03',
    title: 'Relationship-focused',
    description:
      'Create trusted long-term relationships between overseas companies and Indian businesses.',
  },
];

const VALUES = [
  {
    name: 'Trust',
    description: 'Build relationships founded on integrity, transparency and long-term value.',
    icon: ShieldCheck,
  },
  {
    name: 'Partnership',
    description: "Work as an extension of our clients' commercial and business-development teams.",
    icon: Handshake,
  },
  {
    name: 'Growth',
    description: 'Create sustainable business opportunities that benefit all partners.',
    icon: TrendingUp,
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us | DCS International LLP"
        description="The vision, purpose, and business rationale behind DCS International LLP — connecting global opportunities with Indian capabilities."
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F36] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#009C95]">
              About DCS International LLP
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Built on Experience. Driven by Opportunity. Focused on Partnerships.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              DCS was formed to bridge international businesses with Indian industrial capabilities
              — through a combination of experience, market understanding and execution.
            </p>
          </div>
        </div>
      </section>

      {/* The Global Business Landscape */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                The Global Business Landscape
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Companies Are Rethinking How They Access Markets, Capabilities &amp; Supply Chains
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {GLOBAL_LANDSCAPE.map((item, idx) => (
                <div key={item.title} className="border-t-2 border-[#102A43] pt-5">
                  <span className="font-display text-xs font-bold text-[#009C95] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#102A43]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#344054] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-lg border border-slate-200 bg-[#F4F7FA] p-6 sm:p-8">
              <p className="font-display text-lg sm:text-xl font-semibold text-[#102A43] leading-relaxed">
                The opportunity is not simply to connect buyers and sellers — it is to make
                international business easier, faster and more reliable through experienced local
                execution.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Gap We Recognised */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                The Gap We Recognised
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                International Companies Often Need More Than a Supplier List or a Sales Agent
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {RECOGNIZED_GAPS.map((gap) => (
                <div key={gap.title} className="rounded-lg border border-slate-200 bg-white p-7">
                  <h3 className="font-display text-lg font-bold text-[#102A43]">{gap.title}</h3>
                  <p className="mt-2 text-sm sm:text-base text-[#344054] leading-relaxed">
                    {gap.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 font-display text-base sm:text-lg font-semibold text-[#102A43]">
              The missing link: experienced, accountable local representation with the ability to
              think strategically and execute commercially.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Three Founding Principles */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                Why DCS International Was Created
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                To Convert Experience, Relationships &amp; Opportunities Into a Structured Platform
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-lg border border-slate-200 bg-[#F4F7FA]/60 p-7 sm:p-8"
                >
                  <span className="font-display text-sm font-bold text-[#009C95] tabular-nums">
                    {principle.number}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#102A43]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#344054] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm sm:text-base font-medium text-[#344054]">
              DCS is designed to be agile, entrepreneurial and built around the needs of its
              business partners.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Vision */}
      <section className="bg-[#0B1F36] py-16 lg:py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/5 text-[#009C95]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold tracking-wide text-[#009C95]">Our Vision</p>
          <blockquote className="mt-4 font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-white leading-relaxed">
            &ldquo;To become a trusted international business partner connecting global companies
            with India&apos;s industrial strengths and emerging opportunities.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">Our Values</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Principles That Guide Every Engagement
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {VALUES.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.name}
                    className="rounded-lg border border-slate-200 bg-[#F4F7FA]/60 p-7"
                  >
                    <Icon className="h-5 w-5 text-[#2877A5]" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-xl font-bold text-[#102A43]">
                      {value.name}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#344054] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4 pt-8 border-t border-slate-200">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1F36] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/leadership"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50 transition-colors"
              >
                <span>Meet Our Leadership</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

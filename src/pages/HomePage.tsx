import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  Handshake,
  Layers,
  Leaf,
  Network,
  PackageSearch,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import {
  HeroConnectivityBackdrop,
  HeroGlobalNetworkComposition,
  IndiaIndustrialVisual,
  LeadershipPortrait,
  SustainableVenturesVisual,
} from '../components/CorporateVisuals';
import { siteConfig } from '../config/siteConfig';

const LANDSCAPE_DRIVERS = [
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

const CREDENTIAL_HIGHLIGHTS = [
  '30+ Years – Business Experience',
  'Former Head – Asia Pacific South – Evonik',
  'Chemicals, Catalysts, Polymers & Industrial Materials',
  'Global Sales & Strategic Sourcing',
  'India, Southeast Asia & ANZ',
];

const LEADERSHIP_EXPERTISE = [
  'Business expansion and market entry',
  'Sales and marketing leadership',
  'Strategic sourcing and supply-chain development',
  'Supplier development and cost optimisation',
  'Cross-cultural negotiation',
  'International business',
];

const LEADERSHIP_QUALIFICATIONS = [
  'Post Graduate in Chemistry, UDC, Mumbai',
  'Independent Director, MCA certified',
  'Certified Career Mentor',
];

const PILLARS = [
  {
    number: '01',
    title: 'International Business',
    icon: Globe2,
    items: [
      'International representation',
      'Strategic sourcing',
      'Market access',
      'Business development',
      'Strategic partnerships',
    ],
    to: '/services#international-representation',
  },
  {
    number: '02',
    title: 'Consulting & Advisory',
    icon: Briefcase,
    items: [
      'Business strategy',
      'Sales development',
      'Supply-chain consulting',
      'Operations and management',
      'Strategic advisory',
    ],
    to: '/services#consulting-advisory',
  },
  {
    number: '03',
    title: 'Entrepreneurial Ventures',
    icon: Sprout,
    items: [
      'Sustainable products',
      'Health-oriented manufacturing',
      'Product development',
      'Commercialisation',
    ],
    to: '/ventures',
  },
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'International Representation',
    description:
      'Represent overseas companies, products, technologies and business interests in India and selected markets.',
    icon: Globe2,
    to: '/services#international-representation',
  },
  {
    number: '02',
    title: 'Strategic Sourcing',
    description:
      'Supplier identification, qualification, procurement support and supply-chain development.',
    icon: PackageSearch,
    to: '/services#strategic-sourcing',
  },
  {
    number: '03',
    title: 'Business Development',
    description:
      'Market mapping, customer identification, sales development and commercial partnerships.',
    icon: TrendingUp,
    to: '/services#business-development',
  },
  {
    number: '04',
    title: 'Consulting & Advisory',
    description:
      'Business strategy, market-entry planning, sales organisation and commercial process support.',
    icon: Briefcase,
    to: '/services#consulting-advisory',
  },
  {
    number: '05',
    title: 'Technical-Commercial Solutions',
    description:
      'Support across chemicals, materials, process products, industrial technologies and related equipment.',
    icon: Cpu,
    to: '/services#technical-commercial-solutions',
  },
  {
    number: '06',
    title: 'Partnership Development',
    description:
      'Facilitate collaborations, outsourcing, toll manufacturing and business alliances.',
    icon: Handshake,
    to: '/services#partnership-development',
  },
];

const INDIA_HIGHLIGHTS = [
  'Chemical and specialty chemical industries',
  'Catalysts and polymers',
  'Engineering and industrial materials',
  'Manufacturing capabilities',
  'Technical and commercial talent',
  'Supplier and partnership opportunities',
];

const DIFFERENTIATORS = [
  {
    title: 'Techno-commercial depth',
    description:
      'Understand products, processes, applications, customers and commercial drivers.',
    icon: Layers,
  },
  {
    title: 'Leadership experience',
    description:
      'Experience managing business, sales teams, strategic accounts and growth initiatives.',
    icon: ShieldCheck,
  },
  {
    title: 'Cross-functional perspective',
    description:
      'Exposure to sales, sourcing, supply chain, R&D, production and business management.',
    icon: Compass,
  },
  {
    title: 'International orientation',
    description:
      'Experience engaging across geographies, cultures and business environments.',
    icon: Globe2,
  },
  {
    title: 'Industry network and relationships',
    description:
      'Industry connections and the ability to build meaningful business relationships.',
    icon: Network,
  },
  {
    title: 'Agile operating model',
    description:
      'Flexible, focused and cost-effective support aligned to partner requirements.',
    icon: Zap,
  },
];

const VALUE_PROCESS = [
  {
    step: '01',
    title: 'Understand the Opportunity',
    detail: 'Clarify strategic objectives, technical specifications, and commercial drivers.',
  },
  {
    step: '02',
    title: 'Identify Suitable Partners',
    detail: 'Screen credible manufacturers, customers, and collaborators in India and abroad.',
  },
  {
    step: '03',
    title: 'Evaluate Technical and Commercial Capabilities',
    detail: 'Assess quality, cost competitiveness, reliability, and operational fit.',
  },
  {
    step: '04',
    title: 'Develop Business Relationships',
    detail: 'Align stakeholders across cultures and commercial expectations.',
  },
  {
    step: '05',
    title: 'Support Commercial Execution',
    detail: 'Guide agreements, onboarding, and ongoing supply-chain or market momentum.',
  },
];

const VENTURE_HIGHLIGHTS = [
  'Sustainable health-oriented products',
  'Specialty formulations',
  'Product development',
  'Manufacturing capabilities',
  'Responsible commercialisation',
];

export function HomePage() {
  return (
    <>
      <PageMeta
        title="DCS International LLP | Global Business Advisory, Sourcing & India Market Access"
        description="Bridging global ambitions with India's industrial strength through international representation, strategic sourcing, market access, and commercial partnerships."
      />

      {/* SECTION 1: PREMIUM HERO SECTION (85-90% initial desktop viewport) */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#0B1F36] text-white pt-24 pb-16 sm:pt-28 sm:pb-20">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side */}
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#009C95]">
                DCS INTERNATIONAL LLP | GLOBAL BUSINESS PARTNERS
              </p>
              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.1]">
                Bridging Global Ambitions with India&apos;s Industrial Strength.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                We help international businesses navigate India through strategic representation,
                industrial sourcing, market access and commercial partnerships.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E58A32] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#cf7824] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F36]"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-white/15 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009C95]"
                >
                  <span>Let&apos;s Build a Partnership</span>
                </Link>
              </div>
            </div>

            {/* Right Side Visual Composition */}
            <div className="lg:col-span-6">
              <HeroGlobalNetworkComposition />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTRODUCING DCS (Concise positioning band directly preceding Leadership Spotlight) */}
      <section className="bg-[#F4F7FA] py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-slate-200">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Introducing DCS International LLP
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43] leading-tight">
                  Your Strategic Partner for Global Business Opportunities
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base text-[#344054] leading-relaxed">
                  DCS bridges international companies with India&apos;s industrial capabilities
                  through experience, market understanding, trusted relationships and disciplined
                  commercial execution — going far beyond introductions.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              {LANDSCAPE_DRIVERS.map((item, idx) => (
                <div key={item.title} className="space-y-2.5">
                  <span className="font-display text-xs font-bold text-[#2877A5] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">{item.title}</h3>
                  <p className="text-sm text-[#344054] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: LEADERSHIP SPOTLIGHT – PROMINENT ON HOMEPAGE */}
      <section id="leadership-spotlight" className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                Leadership Spotlight
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43]">
                Leadership Built on Global Experience and Industry Expertise
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Large Portrait on the Left */}
              <div className="lg:col-span-5">
                <LeadershipPortrait
                  photoUrl={siteConfig.leadershipPhotoUrl}
                  name="SHRINIVAS Y. MODAK"
                  role="Designated Partner – DCS International LLP"
                  size="large"
                />

                {/* Qualifications Box */}
                <div className="mt-6 rounded-lg border border-slate-200 bg-[#F4F7FA] p-6">
                  <div className="flex items-center gap-2 text-[#102A43]">
                    <Award className="h-4 w-4 text-[#009C95]" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold">Qualifications</h3>
                  </div>
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-[#344054] marker:text-[#009C95]">
                    {LEADERSHIP_QUALIFICATIONS.map((qual) => (
                      <li key={qual}>{qual}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Name, Designation, Executive Bio, Highlights & Expertise */}
              <div className="lg:col-span-7 space-y-8">
                <div className="border-b border-slate-200 pb-6">
                  <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                    Designated Partner – DCS International LLP
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43]">
                    Shrinivas Y. Modak
                  </h3>
                  <div className="mt-5 space-y-4 text-base text-[#344054] leading-relaxed">
                    <p>
                      A seasoned business leader with 30+ years of experience in global sales,
                      strategic sourcing and industrial markets across chemicals, materials and
                      engineering products.
                    </p>
                    <p>
                      Former Head – Asia Pacific South at Evonik, managing multi-million-euro
                      business portfolios across India, Southeast Asia and ANZ.
                    </p>
                  </div>
                </div>

                {/* Highlight Credentials */}
                <div>
                  <h4 className="font-display text-sm font-bold text-[#102A43]">
                    Executive Credentials
                  </h4>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CREDENTIAL_HIGHLIGHTS.map((cred) => (
                      <div
                        key={cred}
                        className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-[#F4F7FA]/70 px-4 py-3"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#009C95] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#102A43]">{cred}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Expertise */}
                <div>
                  <h4 className="font-display text-sm font-bold text-[#102A43]">Core Expertise</h4>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#344054]">
                    {LEADERSHIP_EXPERTISE.map((exp) => (
                      <li key={exp} className="flex items-start gap-2">
                        <span className="text-[#E58A32] font-bold" aria-hidden="true">
                          &ndash;
                        </span>
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    to="/leadership"
                    className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B1F36] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Leadership Profile</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E58A32] hover:text-[#cf7824] transition-colors whitespace-nowrap"
                  >
                    <span>Connect Directly</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: THREE BUSINESS PILLARS (Dark Navy Architectural Contrast) */}
      <section className="bg-[#0B1F36] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  An Integrated Business Platform
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                  Three Strategic Business Pillars
                </h2>
              </div>
              <p className="text-sm font-medium text-slate-300 max-w-sm">
                Innovation as thought, execution as steel in ground.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex flex-col justify-between rounded-lg border border-white/15 bg-[#102A43]/75 p-7 sm:p-8 transition-colors duration-200 hover:border-[#009C95]/60"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/10 pb-5">
                        <span className="font-display text-sm font-bold text-[#009C95] tabular-nums">
                          {pillar.number}.
                        </span>
                        <Icon className="h-5 w-5 text-[#E58A32]" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-white">
                        {pillar.title}
                      </h3>
                      <ul className="mt-5 list-disc pl-5 space-y-2.5 text-sm text-slate-200 marker:text-[#009C95]">
                        {pillar.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-5 border-t border-white/10">
                      <Link
                        to={pillar.to}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#009C95] hover:text-white transition-colors"
                      >
                        <span>Explore Pillar</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: OUR BUSINESS CAPABILITIES (Editorial 2-column numbered directory) */}
      <section id="capabilities" className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Our Business Capabilities
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43]">
                  Practical Execution Across the Commercial Value Chain
                </h2>
              </div>
              <p className="text-sm sm:text-base font-medium text-[#344054] max-w-md">
                Our role is to identify, connect, evaluate and help execute opportunities — not
                merely introduce contacts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-12">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="group py-8 border-b border-slate-200 flex items-start gap-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F4F7FA] text-[#102A43] transition-colors group-hover:border-[#009C95] group-hover:text-[#009C95]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-xs font-bold text-[#2877A5] tabular-nums">
                          {cap.number}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#102A43]">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm sm:text-base text-[#344054] leading-relaxed">
                        {cap.description}
                      </p>
                      <Link
                        to={cap.to}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2877A5] hover:text-[#E58A32] transition-colors"
                      >
                        <span>Explore More</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: INDIA – A STRATEGIC BUSINESS OPPORTUNITY */}
      <section className="bg-[#102A43] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                    India: A Strategic Business Opportunity
                  </p>
                  <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                    India Is More Than a Market. It Is an Industrial Opportunity.
                  </h2>
                  <p className="mt-4 text-base text-slate-200 leading-relaxed">
                    India offers more than competitive supply. It offers technical capabilities,
                    manufacturing depth, market potential and opportunities for long-term
                    partnerships. DCS helps international companies navigate this ecosystem with
                    confidence.
                  </p>

                  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/15 pt-6">
                    {INDIA_HIGHLIGHTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-100"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#009C95] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    to="/industries"
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                  >
                    <span>Explore Industries &amp; Capabilities</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <IndiaIndustrialVisual />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: WHY DCS INTERNATIONAL? */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Why DCS International?
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43]">
                  Our Differentiating Strengths
                </h2>
              </div>
              <p className="font-display text-sm sm:text-base font-semibold text-[#102A43] max-w-md">
                &ldquo;DCS combines senior-level perspective with hands-on commercial
                engagement.&rdquo;
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {DIFFERENTIATORS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border-t-2 border-[#102A43] pt-5"
                  >
                    <div className="flex items-center gap-2.5 text-[#009C95]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold text-[#102A43]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm text-[#344054] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: HOW WE CREATE BUSINESS VALUE (Horizontal Desktop / Vertical Mobile Process) */}
      <section className="bg-[#F4F7FA] py-20 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                Our Commercial Process
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43]">
                How We Create Business Value
              </h2>
            </div>

            {/* Desktop Horizontal Process / Mobile Vertical Timeline */}
            <div className="relative mt-12">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-slate-300"
              />
              <ol className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
                {VALUE_PROCESS.map((item) => (
                  <li
                    key={item.step}
                    className="relative pl-10 lg:pl-0 lg:pt-12 border-l border-slate-300 lg:border-l-0"
                  >
                    <span className="absolute left-[-13px] top-0 lg:left-0 lg:top-1 flex h-7 w-7 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-[#102A43] font-display text-xs lg:text-sm font-bold text-white tabular-nums ring-4 ring-[#F4F7FA]">
                      {item.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#102A43] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#344054] leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9: SUSTAINABLE VENTURES */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6">
                <SustainableVenturesVisual />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#009C95]">
                  <Leaf className="h-4 w-4" aria-hidden="true" />
                  <span>Sustainable Ventures</span>
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#102A43] leading-tight">
                  Building Opportunities Through Responsible Innovation
                </h2>
                <p className="mt-4 text-base text-[#344054] leading-relaxed">
                  Exploring manufacturing opportunities aligned with health, sustainability and
                  responsible innovation — anchored in real customer needs, credible technology and
                  sustainable economics.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-6">
                  {VENTURE_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#102A43]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#009C95] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to="/ventures"
                    className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B1F36] transition-colors"
                  >
                    <span>Explore Sustainable Ventures</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10: FINAL CALL TO ACTION */}
      <section className="bg-[#0B1F36] py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Start a Conversation
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                  Let&apos;s Turn Business Opportunities into Lasting Partnerships.
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
                  Whether you are entering India, exploring strategic sourcing or developing new
                  industrial partnerships, DCS International is ready to start a conversation.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E58A32] px-7 py-4 text-sm sm:text-base font-semibold text-white hover:bg-[#cf7824] transition-colors whitespace-nowrap"
                >
                  <span>Connect With DCS</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

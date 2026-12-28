import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroConnectivityBackdrop, LeadershipPortrait } from '../components/CorporateVisuals';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../config/siteConfig';

const CORE_EXPERTISE = [
  'Business expansion & market entry (India, SEA, ANZ)',
  'Sales & marketing leadership (Techno-commercial)',
  'Strategic sourcing & supply-chain development',
  'Supplier development & cost optimisation',
  'Cross-cultural negotiation & international business',
];

const EXPERIENCE_SNAPSHOT = [
  '28+ years across chemicals, catalysts, polymers & industrial materials',
  'Leadership roles across India & Asia-Pacific',
  'Strong global customer & supplier ecosystem experience',
];

const QUALIFICATIONS = [
  'Post Graduate in Chemistry, UDC, Mumbai',
  'Independent Director, MCA certified',
  'Certified Career Mentor',
];

const ADVISORY_PILLARS = [
  {
    title: 'Independent Strategic Perspective',
    description:
      'Independent perspective on strategic decisions and business challenges.',
    icon: Compass,
  },
  {
    title: 'Governance & Risk Awareness',
    description:
      'Corporate governance, risk awareness, accountability and transparency.',
    icon: ShieldCheck,
  },
  {
    title: 'Strategy & Performance Oversight',
    description:
      'Business strategy, growth opportunities and performance oversight.',
    icon: Briefcase,
  },
  {
    title: 'Board-Level & Independent Director Engagements',
    description:
      'Board-level discussions and independent director engagements, subject to applicable qualifications and regulatory requirements.',
    icon: Scale,
  },
];

export function LeadershipPage() {
  return (
    <>
      <PageMeta
        title="Leadership & Strategic Oversight | DCS International LLP"
        description="Executive profile of Shrinivas Y. Modak, Designated Partner at DCS International LLP, and our Advisory & Strategic Oversight capabilities."
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F36] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#009C95]">Leadership</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Experienced Industrial Leadership &amp; Governance Perspective
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
              A trusted partner can bridge the gap between opportunity, technical understanding and
              successful execution.
            </p>
          </div>
        </div>
      </section>

      {/* Executive Editorial Profile */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Portrait & Qualifications */}
              <div className="lg:col-span-4 space-y-6">
                <LeadershipPortrait
                  photoUrl={siteConfig.leadershipPhotoUrl}
                  name="SHRINIVAS Y. MODAK"
                  role="Designated Partner – DCS International LLP"
                  size="large"
                />

                <div className="rounded-lg border border-slate-200 bg-[#F4F7FA] p-6">
                  <div className="flex items-center gap-2 text-[#102A43]">
                    <Award className="h-4 w-4 text-[#009C95]" aria-hidden="true" />
                    <h2 className="font-display text-sm font-bold tracking-wide">
                      Qualifications
                    </h2>
                  </div>
                  <ul className="mt-4 list-disc pl-5 space-y-3 text-sm text-[#344054] marker:text-[#009C95]">
                    {QUALIFICATIONS.map((qual) => (
                      <li key={qual}>{qual}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Biography, Snapshot & Core Expertise */}
              <div className="lg:col-span-8 space-y-10">
                <div className="border-b border-slate-200 pb-8">
                  <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                    Designated Partner – DCS International LLP
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43]">
                    Shrinivas Y. Modak
                  </h2>

                  <div className="mt-6 space-y-4 text-base sm:text-lg text-[#344054] leading-relaxed">
                    <p>
                      Seasoned business leader with 30+ years of experience in global sales,
                      strategic sourcing and industrial markets across chemicals, materials and
                      engineering products.
                    </p>
                    <p>
                      Former Head – Asia Pacific South at Evonik, managing multi-million-euro
                      business portfolios across India, Southeast Asia and ANZ.
                    </p>
                  </div>
                </div>

                {/* Experience Snapshot */}
                <div>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">
                    Experience Snapshot
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-3">
                    {EXPERIENCE_SNAPSHOT.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#F4F7FA]/60 px-5 py-4"
                      >
                        <CheckCircle2
                          className="h-5 w-5 text-[#009C95] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-sm sm:text-base font-medium text-[#102A43]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Expertise */}
                <div>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">Core Expertise</h3>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CORE_EXPERTISE.map((expertise, index) => (
                      <div
                        key={expertise}
                        className="rounded-lg border border-slate-200 bg-white p-5 flex items-start gap-3.5"
                      >
                        <span className="font-display text-xs font-bold text-[#2877A5] tabular-nums mt-0.5">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span className="text-sm sm:text-base font-medium text-[#102A43]">
                          {expertise}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Advisory & Strategic Oversight */}
      <section className="bg-[#F4F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                Strategic Oversight · Independent Thinking · Responsible Leadership
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Advisory &amp; Strategic Oversight
              </h2>
              <p className="mt-3 text-base text-[#344054] leading-relaxed">
                To convert industry experience, relationships and market opportunities into a
                structured business platform.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {ADVISORY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-lg border border-slate-200 bg-white p-7"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#F4F7FA] border border-slate-200 text-[#009C95]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#102A43]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#344054] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-slate-200 bg-[#102A43] p-7 sm:p-8 text-white">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-bold text-white">
                  Interested in Strategic Advisory or Business Representation?
                </h3>
                <p className="mt-2 text-sm text-slate-200">
                  Connect with DCS International LLP to discuss your market objectives or advisory
                  requirements.
                </p>
              </div>
              <Link
                to="/contact?category=Consulting%20%26%20Advisory"
                className="inline-flex items-center gap-2 rounded-md bg-[#E58A32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#cf7824] transition-colors whitespace-nowrap"
              >
                <span>Schedule a Discussion</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

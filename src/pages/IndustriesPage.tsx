import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  Cog,
  Factory,
  FlaskConical,
  Layers,
  Settings,
  Wrench,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroConnectivityBackdrop } from '../components/CorporateVisuals';
import { Reveal } from '../components/Reveal';

const INDUSTRIES = [
  {
    title: 'Chemicals and specialty chemicals',
    description:
      'Commercial representation, market access, and strategic sourcing across industrial, intermediate, and specialty chemical value chains.',
    icon: FlaskConical,
  },
  {
    title: 'Catalysts and polymers',
    description:
      'Techno-commercial market development, customer qualification, and supply partnerships in performance catalysts and polymer materials.',
    icon: Atom,
  },
  {
    title: 'Industrial materials',
    description:
      'Sourcing, supplier evaluation, and cross-border business development for specialized industrial inputs and raw materials.',
    icon: Layers,
  },
  {
    title: 'Engineering products',
    description:
      'Supporting overseas engineering product businesses and Indian manufacturers with commercial alignment and market entry.',
    icon: Cog,
  },
  {
    title: 'Process industries',
    description:
      'Cross-functional commercial and supply-chain advisory across continuous and batch process industrial operations.',
    icon: Settings,
  },
  {
    title: 'Manufacturing and sourcing',
    description:
      'Supplier identification, outsourcing, toll manufacturing partnerships, and procurement development across India’s manufacturing base.',
    icon: Factory,
  },
  {
    title: 'Industrial technologies and equipment',
    description:
      'Representation and techno-commercial evaluation for process technologies, industrial equipment, and application-focused systems.',
    icon: Wrench,
  },
];

const VALUE_CHAIN_STEPS = [
  {
    step: '01',
    title: 'Understand the Opportunity',
    summary:
      'Assessing demand drivers, regulatory and commercial dynamics, competitive landscape, and addressable industrial segments.',
    focus: 'Sector mapping · Demand profiling · Entry feasibility',
  },
  {
    step: '02',
    title: 'Identify Suitable Partners',
    summary:
      'Screening and shortlisting credible Indian or international manufacturers, distributors, customers, and technical collaborators.',
    focus: 'Capability screening · Reliability assessment · Cultural fit',
  },
  {
    step: '03',
    title: 'Evaluate Technical and Commercial Capabilities',
    summary:
      'Bridging technical specifications, quality expectations, cost structures, and commercial terms to verify genuine viability.',
    focus: 'Specification alignment · Cost economics · Risk review',
  },
  {
    step: '04',
    title: 'Develop Business Relationships',
    summary:
      'Structuring market engagement, customer outreach, qualification workflows, and cross-cultural negotiations.',
    focus: 'Customer engagement · Pipeline building · Negotiation',
  },
  {
    step: '05',
    title: 'Support Commercial Execution',
    summary:
      'Supporting contractual alignment, supply-chain onboarding, ongoing coordination, and long-term commercial continuity.',
    focus: 'Commercial launch · Supply coordination · Long-term growth',
  },
];

export function IndustriesPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = VALUE_CHAIN_STEPS[activeStepIndex];

  return (
    <>
      <PageMeta
        title="Industries & Capabilities | DCS International LLP"
        description="Industry exposure and techno-commercial support across chemicals, specialty chemicals, catalysts, polymers, industrial materials, engineering products, and process industries."
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F36] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#009C95]">
              Industries &amp; Capabilities
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Domain Experience Across Industrial &amp; Process Sectors
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Our capabilities are built on decades of direct commercial, sourcing, and leadership
              exposure across global industrial markets. The sectors below represent our areas of
              experience, representation, and advisory support.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Sectors Grid */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Areas of Experience &amp; Support
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                  Industrial Sectors We Serve
                </h2>
              </div>
              <p className="text-sm text-[#344054] max-w-md">
                DCS International LLP provides international representation, sourcing, business
                development, and advisory support across these sectors.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {INDUSTRIES.map((industry) => {
                const Icon = industry.icon;
                return (
                  <div
                    key={industry.title}
                    className="rounded-lg border border-slate-200 bg-[#F4F7FA]/50 p-6 sm:p-7"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white border border-slate-200 text-[#2877A5]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#102A43]">
                      {industry.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#344054] leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Understanding the Complete Commercial Value Chain */}
      <section className="bg-[#F4F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">How We Work</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Understanding the Complete Commercial Value Chain
              </h2>
              <p className="mt-3 text-base text-[#344054] leading-relaxed">
                Select any stage below to see how DCS International LLP bridges initial opportunity
                understanding with commercial execution.
              </p>
            </div>

            {/* Interactive 5-Stage Progression */}
            <div
              role="tablist"
              aria-label="Commercial Value Chain Stages"
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            >
              {VALUE_CHAIN_STEPS.map((stage, idx) => {
                const isSelected = idx === activeStepIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`text-left rounded-lg border p-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#009C95] ${
                      isSelected
                        ? 'border-[#102A43] bg-[#102A43] text-white'
                        : 'border-slate-200 bg-white text-[#102A43] hover:border-[#2877A5]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-xs font-bold tabular-nums ${
                          isSelected ? 'text-[#009C95]' : 'text-[#2877A5]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      {idx < VALUE_CHAIN_STEPS.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className={`hidden lg:block h-3.5 w-3.5 ${
                            isSelected ? 'text-slate-300' : 'text-slate-400'
                          }`}
                        />
                      )}
                    </div>
                    <p className="mt-2 font-display text-sm font-bold leading-snug">
                      {stage.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Panel */}
            <div
              role="tabpanel"
              className="mt-6 rounded-lg border border-slate-200 bg-white p-7 sm:p-9"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#009C95] tabular-nums">
                    Stage {activeStep.step} · Commercial Value Chain
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#102A43]">
                    {activeStep.title}
                  </h3>
                  <p className="mt-3 text-base text-[#344054] leading-relaxed">
                    {activeStep.summary}
                  </p>
                  <p className="mt-4 text-xs font-medium text-[#2877A5]">{activeStep.focus}</p>
                </div>
                <div className="shrink-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#E58A32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#cf7824] transition-colors whitespace-nowrap"
                  >
                    <span>Discuss Your Sector Requirement</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FlaskConical, Leaf, ShieldCheck, Target } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import {
  HeroConnectivityBackdrop,
  SustainableVenturesVisual,
} from '../components/CorporateVisuals';
import { Reveal } from '../components/Reveal';

const VENTURE_FOCUS_AREAS = [
  {
    number: '01',
    title: 'Sustainable Health-Oriented Products',
    description: 'Developing sustainable health-oriented products.',
    icon: Leaf,
  },
  {
    number: '02',
    title: 'Specialty Formulations & Differentiation',
    description: 'Exploring specialty formulations and differentiated products.',
    icon: FlaskConical,
  },
  {
    number: '03',
    title: 'Manufacturing, R&D & Quality Systems',
    description: 'Building manufacturing, product development and quality capabilities.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Disciplined Commercialisation',
    description:
      'Commercialising products based on customer needs, credible technology and sustainable economics.',
    icon: Target,
  },
];

export function VenturesPage() {
  return (
    <>
      <PageMeta
        title="Ventures & Sustainability | DCS International LLP"
        description="Exploring manufacturing opportunities aligned with health, sustainability, credible technology, and responsible innovation."
      />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-[#0B1F36] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
        <HeroConnectivityBackdrop />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#009C95]">
              Ventures &amp; Sustainability
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Entrepreneurial Ventures &amp; Sustainable Manufacturing
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              Exploring Manufacturing Opportunities Aligned with Health, Sustainability and
              Responsible Innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Strategic Overview + Visual */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wide text-[#009C95]">
                  Venture Philosophy
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#102A43] leading-snug">
                  Grounded Product Innovation Built on Real Customer Needs
                </h2>
                <p className="mt-4 text-base text-[#344054] leading-relaxed">
                  Alongside international representation, sourcing, and consulting, DCS
                  International LLP evaluates entrepreneurial ventures in sustainable and
                  health-oriented manufacturing.
                </p>
                <p className="mt-4 text-base text-[#344054] leading-relaxed">
                  Every initiative is approached with technical rigour, realistic commercial
                  economics, and a commitment to quality-focused development.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-6 text-sm text-[#102A43] font-medium">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#009C95] shrink-0" aria-hidden="true" />
                    <span>Market-validated customer utility</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#009C95] shrink-0" aria-hidden="true" />
                    <span>Credible formulation and process technology</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#009C95] shrink-0" aria-hidden="true" />
                    <span>Sustainable unit and lifecycle economics</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SustainableVenturesVisual />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Focus Areas */}
      <section className="bg-[#F4F7FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#009C95]">Key Focus Areas</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                How We Evaluate &amp; Build Venture Opportunities
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {VENTURE_FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.number}
                    className="rounded-lg border border-slate-200 bg-white p-7 sm:p-8"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <span className="font-display text-sm font-bold text-[#009C95] tabular-nums">
                        {area.number}.
                      </span>
                      <Icon className="h-5 w-5 text-[#2877A5]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#102A43]">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-base text-[#344054] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 rounded-lg border border-slate-200 bg-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-bold text-[#102A43]">
                  Exploring Technical or Manufacturing Collaborations?
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#344054]">
                  We welcome discussions with formulation specialists, technology partners, and
                  sustainability-focused manufacturers.
                </p>
              </div>
              <Link
                to="/contact?category=Sustainable%20Ventures"
                className="inline-flex items-center gap-2 rounded-md bg-[#E58A32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#cf7824] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Connect With Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

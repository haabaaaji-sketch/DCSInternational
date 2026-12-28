import React from 'react';

/**
 * Right-side interactive-grade SVG visual composition for the Homepage Hero:
 * Highlights India as a strategic industrial hub connected to Europe, Middle East,
 * Southeast Asia, and ANZ with subtle animated trade trajectories.
 */
export function HeroGlobalNetworkComposition() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-white/15 bg-[#081729]/90 p-5 sm:p-7 shadow-2xl">
      {/* Subtle architectural coordinate backdrop */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-wider uppercase text-[#009C95]">
            Global Trade &amp; Industrial Connectivity
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-white">
            India Strategic Destination &amp; Partner Network
          </p>
        </div>
        <span className="text-xs font-medium text-slate-300 whitespace-nowrap">
          Europe · India · SEA · ANZ
        </span>
      </div>

      {/* Main SVG Trade Routes & Industrial Topology */}
      <div className="relative mt-4 aspect-[16/11] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0B1F36]">
        <svg
          viewBox="0 0 680 460"
          fill="none"
          className="h-full w-full"
          role="img"
          aria-label="Global trade corridors connecting Europe, Middle East, Southeast Asia and ANZ with India"
        >
          <defs>
            <radialGradient id="indiaGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#009C95" stopOpacity="0.38" />
              <stop offset="65%" stopColor="#2877A5" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0B1F36" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="routeTeal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2877A5" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#009C95" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="routeOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#009C95" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E58A32" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Subtle meridian & parallel grid */}
          <g stroke="#2877A5" strokeOpacity="0.16" strokeWidth="1">
            <line x1="0" y1="92" x2="680" y2="92" />
            <line x1="0" y1="184" x2="680" y2="184" />
            <line x1="0" y1="276" x2="680" y2="276" />
            <line x1="0" y1="368" x2="680" y2="368" />
            <line x1="136" y1="0" x2="136" y2="460" />
            <line x1="272" y1="0" x2="272" y2="460" />
            <line x1="408" y1="0" x2="408" y2="460" />
            <line x1="544" y1="0" x2="544" y2="460" />
          </g>

          {/* Stylized continental silhouettes (abstract architectural geometry) */}
          <path
            d="M 55 110 L 145 85 L 210 118 L 195 168 L 122 175 L 72 150 Z"
            fill="#102A43"
            stroke="#2877A5"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <path
            d="M 185 182 L 265 186 L 288 232 L 236 266 L 175 235 Z"
            fill="#102A43"
            stroke="#2877A5"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          {/* India highlighted silhouette */}
          <path
            d="M 332 162 L 388 158 L 414 205 L 372 308 L 348 308 L 322 232 Z"
            fill="#009C95"
            fillOpacity="0.22"
            stroke="#009C95"
            strokeWidth="1.75"
          />
          {/* Southeast Asia & ANZ */}
          <path
            d="M 448 212 L 520 220 L 538 278 L 478 292 L 442 252 Z"
            fill="#102A43"
            stroke="#2877A5"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <path
            d="M 530 332 L 625 326 L 642 392 L 555 405 L 522 372 Z"
            fill="#102A43"
            stroke="#2877A5"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* Ambient glow centered on India */}
          <circle cx="366" cy="226" r="145" fill="url(#indiaGlow)" />
          <circle
            cx="366"
            cy="226"
            r="98"
            stroke="#009C95"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="366" cy="226" r="54" stroke="#2877A5" strokeOpacity="0.35" strokeWidth="1" />

          {/* Connecting International Trade Corridors */}
          {/* Europe -> India */}
          <path
            d="M 142 128 Q 245 78 366 226"
            stroke="url(#routeTeal)"
            strokeWidth="2"
            strokeDasharray="6 4"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="40"
              to="0"
              dur="4s"
              repeatCount="indefinite"
            />
          </path>

          {/* Middle East -> India */}
          <path
            d="M 244 218 Q 305 198 366 226"
            stroke="#009C95"
            strokeOpacity="0.85"
            strokeWidth="1.75"
          />

          {/* India -> Southeast Asia */}
          <path
            d="M 366 226 Q 430 202 486 248"
            stroke="url(#routeOrange)"
            strokeWidth="2"
            strokeDasharray="6 4"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-40"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </path>

          {/* India -> ANZ */}
          <path
            d="M 366 226 Q 485 278 582 362"
            stroke="#2877A5"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          {/* Corridor Nodes */}
          <g>
            <circle cx="142" cy="128" r="5" fill="#2877A5" />
            <circle cx="142" cy="128" r="10" stroke="#2877A5" strokeOpacity="0.5" strokeWidth="1" />
            <text x="142" y="108" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="600">
              Europe
            </text>
          </g>

          <g>
            <circle cx="244" cy="218" r="4.5" fill="#2877A5" />
            <text x="235" y="205" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="500">
              Middle East
            </text>
          </g>

          <g>
            <circle cx="486" cy="248" r="5" fill="#E58A32" />
            <text x="492" y="232" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="600">
              Southeast Asia
            </text>
          </g>

          <g>
            <circle cx="582" cy="362" r="5" fill="#2877A5" />
            <text x="582" y="346" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="600">
              ANZ
            </text>
          </g>

          {/* Central India Destination Hub */}
          <g>
            <circle cx="366" cy="226" r="7" fill="#009C95" />
            <circle cx="366" cy="226" r="16" stroke="#009C95" strokeOpacity="0.6" strokeWidth="1.5">
              <animate attributeName="r" values="12;20;12" dur="3s" repeatCount="indefinite" />
              <animate
                attributeName="stroke-opacity"
                values="0.7;0.15;0.7"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
            <rect
              x="318"
              y="246"
              width="96"
              height="24"
              rx="4"
              fill="#081729"
              fillOpacity="0.92"
              stroke="#009C95"
              strokeWidth="1"
            />
            <text x="366" y="262" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              INDIA HUB
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Strategic Domain Strip */}
      <div className="mt-4 grid grid-cols-3 gap-3 pt-1">
        <div className="rounded-md border border-white/10 bg-[#0B1F36]/80 p-3">
          <p className="text-[11px] font-semibold text-[#009C95]">Representation</p>
          <p className="mt-0.5 text-xs text-slate-200">Market Access &amp; Sales</p>
        </div>
        <div className="rounded-md border border-white/10 bg-[#0B1F36]/80 p-3">
          <p className="text-[11px] font-semibold text-[#009C95]">Sourcing</p>
          <p className="mt-0.5 text-xs text-slate-200">Qualified Supply Chains</p>
        </div>
        <div className="rounded-md border border-white/10 bg-[#0B1F36]/80 p-3">
          <p className="text-[11px] font-semibold text-[#E58A32]">Advisory</p>
          <p className="mt-0.5 text-xs text-slate-200">Techno-Commercial Depth</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-width background atmosphere for Sub-pages & Hero backdrop.
 */
export function HeroConnectivityBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-[#0B1F36]"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 80% 35%, rgba(40, 119, 165, 0.25) 0%, rgba(16, 42, 67, 0.72) 52%, rgba(11, 31, 54, 0.99) 100%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#2877A5" strokeOpacity="0.28" strokeWidth="1">
          <line x1="200" y1="0" x2="200" y2="600" />
          <line x1="450" y1="0" x2="450" y2="600" />
          <line x1="700" y1="0" x2="700" y2="600" />
          <line x1="950" y1="0" x2="950" y2="600" />
          <line x1="0" y1="150" x2="1200" y2="150" />
          <line x1="0" y1="300" x2="1200" y2="300" />
          <line x1="0" y1="450" x2="1200" y2="450" />
        </g>
        <circle cx="940" cy="280" r="240" stroke="#009C95" strokeOpacity="0.22" strokeWidth="1" />
        <circle
          cx="940" cy="280" r="165"
          stroke="#2877A5"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>
    </div>
  );
}

/**
 * India Industrial Ecosystem visual for Home & Industries pages.
 */
export function IndiaIndustrialVisual() {
  return (
    <div className="group relative h-full min-h-[360px] w-full overflow-hidden rounded-xl border border-white/15 bg-[#081729] p-7 sm:p-9 flex flex-col justify-between text-white">
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-40 pointer-events-none transition-transform duration-500 group-hover:scale-[1.03]"
        viewBox="0 0 600 450"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#2877A5" strokeOpacity="0.32" strokeWidth="1">
          <line x1="0" y1="90" x2="600" y2="90" />
          <line x1="0" y1="180" x2="600" y2="180" />
          <line x1="0" y1="270" x2="600" y2="270" />
          <line x1="0" y1="360" x2="600" y2="360" />
          <line x1="120" y1="0" x2="120" y2="450" />
          <line x1="240" y1="0" x2="240" y2="450" />
          <line x1="360" y1="0" x2="360" y2="450" />
          <line x1="480" y1="0" x2="480" y2="450" />
        </g>
        {/* Architectural process columns & industrial geometry */}
        <rect x="345" y="135" width="38" height="175" stroke="#009C95" strokeOpacity="0.55" strokeWidth="1.5" fill="#102A43" fillOpacity="0.5" />
        <rect x="400" y="105" width="44" height="205" stroke="#2877A5" strokeOpacity="0.65" strokeWidth="1.5" fill="#102A43" fillOpacity="0.5" />
        <rect x="462" y="160" width="36" height="150" stroke="#009C95" strokeOpacity="0.45" strokeWidth="1.5" fill="#102A43" fillOpacity="0.5" />
        <path d="M 320 310 L 530 310" stroke="#009C95" strokeWidth="1.5" />
        <path d="M 110 310 L 345 225 L 400 180 L 520 140" stroke="#E58A32" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="345" cy="225" r="4" fill="#009C95" />
        <circle cx="400" cy="180" r="4.5" fill="#E58A32" />
        <circle cx="520" cy="140" r="4" fill="#FFFFFF" />
      </svg>

      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-wide text-[#009C95]">
          India Industrial Ecosystem
        </p>
        <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white max-w-md">
          Technical Capabilities, Manufacturing Depth &amp; Long-Term Partnerships
        </h3>
      </div>

      <div className="relative z-10 mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6">
        <div>
          <p className="text-xs font-medium text-[#009C95]">Manufacturing Ecosystem</p>
          <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
            Chemicals, polymers, specialty materials &amp; engineering
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-[#009C95]">Technical Talent</p>
          <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
            Skilled engineering teams &amp; commercial depth
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-[#E58A32]">Sourcing &amp; Alliances</p>
          <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
            Suppliers, technology &amp; manufacturing collaborators
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Prominent Leadership Portrait displaying the extracted photograph of Shrinivas Y. Modak
 * from page 2 of the DCS International Company Story PDF.
 */
export function LeadershipPortrait({
  photoUrl,
  name,
  role,
  size = 'large',
}: {
  photoUrl: string | null;
  name: string;
  role: string;
  size?: 'large' | 'standard';
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  if (photoUrl && !imgFailed) {
    return (
      <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-[#0B1F36] shadow-sm">
        <div className={size === 'large' ? 'aspect-[4/3] sm:aspect-[5/4] overflow-hidden' : 'aspect-[4/3] overflow-hidden'}>
          <img
            src={photoUrl}
            alt={`${name} — ${role}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-[50%_18%] scale-[1.04] transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        </div>
        <div className="border-t border-white/10 bg-[#0B1F36] px-6 py-4 text-white">
          <p className="font-display text-lg font-bold tracking-tight text-white">{name}</p>
          <p className="mt-0.5 text-xs font-medium text-[#009C95]">{role}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#102A43] aspect-[4/3] flex flex-col justify-between p-8 text-white">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <span className="text-xs font-semibold tracking-wide text-[#009C95]">
          Executive Profile
        </span>
        <span className="text-xs text-slate-300">DCS International LLP</span>
      </div>
      <div className="my-auto flex flex-col items-center text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#009C95]/50 bg-[#0B1F36]">
          <span className="font-display text-2xl font-bold text-white">SYM</span>
        </div>
      </div>
      <div className="border-t border-white/15 pt-4">
        <p className="font-display text-base font-bold text-white">{name}</p>
        <p className="mt-0.5 text-xs text-[#009C95]">{role}</p>
      </div>
    </div>
  );
}

/**
 * Architectural technical-commercial schematic for Sustainable Ventures.
 */
export function SustainableVenturesVisual() {
  return (
    <div className="group relative h-full min-h-[340px] overflow-hidden rounded-xl border border-slate-200 bg-[#102A43] p-8 flex flex-col justify-between text-white">
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-40 pointer-events-none transition-transform duration-500 group-hover:scale-[1.03]"
        viewBox="0 0 640 420"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="470" cy="210" r="150" stroke="#009C95" strokeWidth="1.25" strokeOpacity="0.55" />
        <circle
          cx="470"
          cy="210"
          r="105"
          stroke="#2877A5"
          strokeWidth="1"
          strokeDasharray="6 6"
          strokeOpacity="0.7"
        />
        <circle cx="470" cy="210" r="55" stroke="#009C95" strokeWidth="1.25" strokeOpacity="0.7" />
        <circle cx="470" cy="60" r="5" fill="#009C95" />
        <circle cx="620" cy="210" r="5" fill="#2877A5" />
        <circle cx="470" cy="360" r="5" fill="#009C95" />
        <circle cx="320" cy="210" r="5" fill="#E58A32" />
        <line x1="320" y1="210" x2="620" y2="210" stroke="#2877A5" strokeOpacity="0.35" />
        <line x1="470" y1="60" x2="470" y2="360" stroke="#2877A5" strokeOpacity="0.35" />
      </svg>

      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-wide text-[#009C95]">
          Responsible Venture Framework
        </p>
        <h3 className="mt-3 font-display text-2xl font-bold text-white max-w-md leading-snug">
          Formulation Integrity, Quality Systems &amp; Sustainable Economics
        </h3>
      </div>

      <div className="relative z-10 mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
        <div>
          <p className="text-xs text-[#009C95]">Evaluation Pillar</p>
          <p className="mt-1 text-sm font-semibold text-white">Credible Technology &amp; Customer Fit</p>
        </div>
        <div>
          <p className="text-xs text-[#E58A32]">Operating Standard</p>
          <p className="mt-1 text-sm font-semibold text-white">Quality-Driven Commercialisation</p>
        </div>
      </div>
    </div>
  );
}

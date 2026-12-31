import { Language } from '../../types/portfolio';

interface HeroInfraDiagramProps {
  lang: Language;
}

/**
 * Clean, minimal, dark-slate/cyan (light-mode adaptive) architectural SVG diagram
 * illustrating Server Rack → Network Topology → Cloud & Security layers.
 * Strictly decorative/conceptual — contains zero fabricated metrics.
 */
export function HeroInfraDiagram({ lang }: HeroInfraDiagramProps) {
  const title =
    lang === 'ar'
      ? 'رسم معماري تجريدي يوضح رفوف الخوادم وطوبولوجيا الشبكة وأمن السحابة'
      : 'Abstract architectural diagram depicting server racks, network topology, and cloud security layers';

  return (
    <div className="w-full overflow-hidden rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]">
      <svg
        viewBox="0 0 440 200"
        className="block h-auto w-full"
        role="img"
        aria-label={title}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id="hero-diag-dots"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="1"
              cy="1"
              r="0.9"
              className="fill-[#CBD5E1] dark:fill-[#1E293B]"
            />
          </pattern>
          <linearGradient id="hero-cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Subtle dotted grid backdrop */}
        <rect x="0" y="0" width="440" height="200" fill="url(#hero-diag-dots)" />
        <rect x="0" y="0" width="440" height="200" fill="url(#hero-cyan-glow)" />

        {/* Connection paths between Server Rack, Network Hub, and Cloud Security */}
        <g fill="none" strokeLinecap="round">
          <path
            d="M126 66 H168 V100 H188"
            className="stroke-[#0284C7]/60 dark:stroke-[#38BDF8]/65"
            strokeWidth="1.5"
          />
          <path
            d="M126 100 H188"
            className="stroke-[#94A3B8] dark:stroke-[#475569]"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <path
            d="M126 134 H168 V100"
            className="stroke-[#0284C7]/45 dark:stroke-[#38BDF8]/50"
            strokeWidth="1.4"
          />
          <path
            d="M252 100 H304"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
          />
          <path
            d="M220 72 V44 H322 V66"
            className="stroke-[#94A3B8]/80 dark:stroke-[#334155]"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          <path
            d="M220 128 V156 H322 V134"
            className="stroke-[#94A3B8]/80 dark:stroke-[#334155]"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
        </g>

        {/* Left: Minimal Server Rack Unit */}
        <g>
          <rect
            x="28"
            y="42"
            width="98"
            height="116"
            rx="8"
            className="fill-[#FFFFFF] dark:fill-[#111827] stroke-[#CBD5E1] dark:stroke-[#334155]"
            strokeWidth="1.4"
          />
          {/* Rack blade 1 */}
          <rect
            x="38"
            y="54"
            width="78"
            height="24"
            rx="4"
            className="fill-[#F1F5F9] dark:fill-[#0B1120] stroke-[#E2E8F0] dark:stroke-[#1E293B]"
            strokeWidth="1"
          />
          <circle cx="48" cy="66" r="2.2" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
          <line x1="58" y1="66" x2="104" y2="66" className="stroke-[#94A3B8] dark:stroke-[#475569]" strokeWidth="1.5" strokeLinecap="round" />

          {/* Rack blade 2 */}
          <rect
            x="38"
            y="88"
            width="78"
            height="24"
            rx="4"
            className="fill-[#F1F5F9] dark:fill-[#0B1120] stroke-[#E2E8F0] dark:stroke-[#1E293B]"
            strokeWidth="1"
          />
          <circle cx="48" cy="100" r="2.2" className="fill-[#0284C7]/70 dark:fill-[#38BDF8]/70" />
          <line x1="58" y1="100" x2="96" y2="100" className="stroke-[#94A3B8] dark:stroke-[#475569]" strokeWidth="1.5" strokeLinecap="round" />

          {/* Rack blade 3 */}
          <rect
            x="38"
            y="122"
            width="78"
            height="24"
            rx="4"
            className="fill-[#F1F5F9] dark:fill-[#0B1120] stroke-[#E2E8F0] dark:stroke-[#1E293B]"
            strokeWidth="1"
          />
          <circle cx="48" cy="134" r="2.2" className="fill-[#94A3B8] dark:fill-[#64748B]" />
          <line x1="58" y1="134" x2="102" y2="134" className="stroke-[#94A3B8] dark:stroke-[#475569]" strokeWidth="1.5" strokeLinecap="round" />

          <text
            x="77"
            y="176"
            textAnchor="middle"
            className="fill-[#64748B] dark:fill-[#94A3B8] text-[9.5px] font-medium"
          >
            {lang === 'ar' ? 'الخوادم والأنظمة' : 'Server Stack'}
          </text>
        </g>

        {/* Center: Network Topology Router Node */}
        <g>
          <rect
            x="188"
            y="72"
            width="64"
            height="56"
            rx="10"
            className="fill-[#FFFFFF] dark:fill-[#111827] stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
          />
          {/* Minimal switch/topology glyph */}
          <circle cx="206" cy="100" r="3" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
          <circle cx="220" cy="88" r="3" className="fill-[#94A3B8] dark:fill-[#64748B]" />
          <circle cx="220" cy="112" r="3" className="fill-[#94A3B8] dark:fill-[#64748B]" />
          <circle cx="234" cy="100" r="3" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
          <line x1="208" y1="98" x2="218" y2="90" className="stroke-[#0284C7]/60 dark:stroke-[#38BDF8]/60" strokeWidth="1.2" />
          <line x1="208" y1="102" x2="218" y2="110" className="stroke-[#0284C7]/60 dark:stroke-[#38BDF8]/60" strokeWidth="1.2" />
          <line x1="222" y1="90" x2="232" y2="98" className="stroke-[#0284C7]/60 dark:stroke-[#38BDF8]/60" strokeWidth="1.2" />
          <line x1="222" y1="110" x2="232" y2="102" className="stroke-[#0284C7]/60 dark:stroke-[#38BDF8]/60" strokeWidth="1.2" />

          <text
            x="220"
            y="176"
            textAnchor="middle"
            className="fill-[#64748B] dark:fill-[#94A3B8] text-[9.5px] font-medium"
          >
            {lang === 'ar' ? 'طوبولوجيا الشبكة' : 'Network Node'}
          </text>
        </g>

        {/* Right: Cloud & Security Shield Enclosure */}
        <g>
          <rect
            x="304"
            y="58"
            width="108"
            height="84"
            rx="12"
            className="fill-[#0284C7]/[0.06] dark:fill-[#38BDF8]/[0.08] stroke-[#0284C7]/55 dark:stroke-[#38BDF8]/55"
            strokeWidth="1.4"
          />
          {/* Cloud silhouette */}
          <path
            d="M337 109h42c7.2 0 13-5.2 13-11.8 0-6-4.7-11-10.9-11.7-2-8.1-9.6-14-18.6-14-10.6 0-19.2 8.2-19.2 18.3v.6c-6 .9-10.6 5.9-10.6 11.9 0 6.6 5.5 6.7 11.9 6.7"
            fill="none"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0, -1)"
          />
          {/* Subtle shield check inside cloud */}
          <path
            d="M358 84l9 3.6v6.4c0 5.4-3.7 10.1-9 11.6-5.3-1.5-9-6.2-9-11.6v-6.4l9-3.6z"
            className="fill-[#FFFFFF] dark:fill-[#0B1120] stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M354.5 94.5l2.5 2.5 4.8-4.8"
            fill="none"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <text
            x="358"
            y="176"
            textAnchor="middle"
            className="fill-[#64748B] dark:fill-[#94A3B8] text-[9.5px] font-medium"
          >
            {lang === 'ar' ? 'السحابة والأمن' : 'Cloud Security'}
          </text>
        </g>

        {/* Subtle node joints */}
        <circle cx="168" cy="100" r="2.5" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
        <circle cx="278" cy="100" r="2.5" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
      </svg>
    </div>
  );
}

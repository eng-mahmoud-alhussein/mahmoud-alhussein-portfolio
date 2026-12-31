import { Language } from '../../types/portfolio';

interface IdsPreviewDiagramProps {
  lang: Language;
}

/**
 * Conceptual visual preview frame for the AI-Assisted Intrusion Detection &
 * Prevention System graduation project: shows network traffic monitoring
 * waveform, inspection pipeline, and anomaly alert callout.
 * Strictly conceptual — no fabricated benchmarks or real-time telemetry claims.
 */
export function IdsPreviewDiagram({ lang }: IdsPreviewDiagramProps) {
  const alt =
    lang === 'ar'
      ? 'مخطط تصوري لمشروع نظام كشف ومنع التسلل يوضح مراقبة حركة الشبكة وتنبيهات الأنشطة المشبوهة'
      : 'Conceptual preview diagram of the AI-Assisted Intrusion Detection & Prevention System showing network traffic monitoring and anomaly alerts';

  return (
    <div className="w-full overflow-hidden rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120]">
      {/* Window header chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
        </div>
        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
          {lang === 'ar' ? 'نموذج مراقبة الشبكة (تصوري)' : 'Traffic & Anomaly Concept View'}
        </span>
      </div>

      {/* Main SVG Preview */}
      <div className="p-4 sm:p-5">
        <svg
          viewBox="0 0 360 225"
          className="block h-auto w-full"
          role="img"
          aria-label={alt}
        >
          <defs>
            <linearGradient id="ids-wave-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Chart Frame */}
          <rect
            x="10"
            y="10"
            width="340"
            height="104"
            rx="6"
            className="fill-[#F8FAFC] dark:fill-[#111827] stroke-[#E2E8F0] dark:stroke-[#1E293B]"
            strokeWidth="1"
          />

          {/* Horizontal reference grid */}
          <g className="stroke-[#E2E8F0] dark:stroke-[#1E293B]" strokeWidth="1" strokeDasharray="3 4">
            <line x1="22" y1="36" x2="338" y2="36" />
            <line x1="22" y1="62" x2="338" y2="62" />
            <line x1="22" y1="88" x2="338" y2="88" />
          </g>

          {/* Subtle traffic area & anomaly spike */}
          <path
            d="M22 86 C52 84, 70 72, 98 76 C126 80, 148 70, 174 74 C194 77, 204 28, 222 28 C240 28, 250 74, 274 76 C300 78, 318 70, 338 72 L338 104 L22 104 Z"
            fill="url(#ids-wave-fill)"
          />
          <path
            d="M22 86 C52 84, 70 72, 98 76 C126 80, 148 70, 174 74 C194 77, 204 28, 222 28 C240 28, 250 74, 274 76 C300 78, 318 70, 338 72"
            fill="none"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Anomaly marker */}
          <line
            x1="222"
            y1="28"
            x2="222"
            y2="104"
            className="stroke-[#F59E0B]/70 dark:stroke-[#FBBF24]/70"
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />
          <circle
            cx="222"
            cy="28"
            r="7"
            className="fill-[#F59E0B]/15 dark:fill-[#FBBF24]/20"
          />
          <circle
            cx="222"
            cy="28"
            r="3.2"
            className="fill-[#D97706] dark:fill-[#FBBF24]"
          />

          {/* Callout tag */}
          <rect
            x="236"
            y="18"
            width="102"
            height="22"
            rx="4"
            className="fill-[#FFFBEB] dark:fill-[#451A03]/60 stroke-[#F59E0B]/50 dark:stroke-[#FBBF24]/40"
            strokeWidth="1"
          />
          <text
            x="287"
            y="32.5"
            textAnchor="middle"
            className="fill-[#92400E] dark:fill-[#FDE68A] text-[9px] font-medium"
          >
            {lang === 'ar' ? 'نشاط مشبوه مرصود' : 'Anomaly Flagged'}
          </text>

          {/* Chart caption */}
          <text
            x="22"
            y="28"
            className="fill-[#64748B] dark:fill-[#94A3B8] text-[9px] font-medium"
          >
            {lang === 'ar' ? 'مراقبة حركة الشبكة' : 'Packet Activity Flow'}
          </text>

          {/* Pipeline Nodes Row */}
          <g transform="translate(0, 134)">
            {/* Flow arrows */}
            <line x1="94" y1="30" x2="122" y2="30" className="stroke-[#94A3B8] dark:stroke-[#475569]" strokeWidth="1.4" />
            <line x1="238" y1="30" x2="266" y2="30" className="stroke-[#0284C7] dark:stroke-[#38BDF8]" strokeWidth="1.4" />

            {/* Node 1: Traffic */}
            <rect
              x="10"
              y="8"
              width="84"
              height="44"
              rx="6"
              className="fill-[#F8FAFC] dark:fill-[#111827] stroke-[#CBD5E1] dark:stroke-[#334155]"
              strokeWidth="1.1"
            />
            <text
              x="52"
              y="27"
              textAnchor="middle"
              className="fill-[#0F172A] dark:fill-[#F8FAFC] text-[9.5px] font-semibold"
            >
              {lang === 'ar' ? 'البيانات' : 'Network'}
            </text>
            <text
              x="52"
              y="40"
              textAnchor="middle"
              className="fill-[#64748B] dark:fill-[#94A3B8] text-[8.5px]"
            >
              {lang === 'ar' ? 'حركة الشبكة' : 'Traffic Input'}
            </text>

            {/* Node 2: AI-IDS */}
            <rect
              x="122"
              y="4"
              width="116"
              height="52"
              rx="8"
              className="fill-[#0284C7]/10 dark:fill-[#38BDF8]/12 stroke-[#0284C7] dark:stroke-[#38BDF8]"
              strokeWidth="1.4"
            />
            <text
              x="180"
              y="26"
              textAnchor="middle"
              className="fill-[#0284C7] dark:fill-[#38BDF8] text-[10.5px] font-bold"
            >
              AI-IDS / IPS
            </text>
            <text
              x="180"
              y="41"
              textAnchor="middle"
              className="fill-[#475569] dark:fill-[#94A3B8] text-[8.5px]"
            >
              {lang === 'ar' ? 'التحليل وكشف الشذوذ' : 'Suspicious Pattern Check'}
            </text>

            {/* Node 3: Alert / Report */}
            <rect
              x="266"
              y="8"
              width="84"
              height="44"
              rx="6"
              className="fill-[#F8FAFC] dark:fill-[#111827] stroke-[#CBD5E1] dark:stroke-[#334155]"
              strokeWidth="1.1"
            />
            <text
              x="308"
              y="27"
              textAnchor="middle"
              className="fill-[#0F172A] dark:fill-[#F8FAFC] text-[9.5px] font-semibold"
            >
              {lang === 'ar' ? 'التنبيه' : 'Alert Log'}
            </text>
            <text
              x="308"
              y="40"
              textAnchor="middle"
              className="fill-[#64748B] dark:fill-[#94A3B8] text-[8.5px]"
            >
              {lang === 'ar' ? 'الإبلاغ والحماية' : 'Report & Review'}
            </text>
          </g>

          {/* Footer conceptual note */}
          <text
            x="180"
            y="214"
            textAnchor="middle"
            className="fill-[#94A3B8] dark:fill-[#64748B] text-[8.5px]"
          >
            {lang === 'ar'
              ? 'رسم توضيحي لمفهوم المشروع الجامعي (بدون بيانات قياس فعلية)'
              : 'Illustrative concept diagram of the academic IDS workflow'}
          </text>
        </svg>
      </div>
    </div>
  );
}

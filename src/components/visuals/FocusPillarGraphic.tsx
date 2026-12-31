import { FocusPillar } from '../../types/portfolio';

interface FocusPillarGraphicProps {
  id: FocusPillar['id'];
}

/**
 * Crisp, consistent technical SVG mini-thumbnails for each Focus Pillar.
 * Automatically adapts between Dark and Light themes via Tailwind classes.
 */
export function FocusPillarGraphic({ id }: FocusPillarGraphicProps) {
  return (
    <div
      aria-hidden="true"
      className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]"
    >
      {id === 'admin' && (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <rect
            x="5"
            y="5"
            width="22"
            height="9"
            rx="2"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
          />
          <rect
            x="5"
            y="18"
            width="22"
            height="9"
            rx="2"
            className="stroke-[#64748B] dark:stroke-[#94A3B8]"
            strokeWidth="1.6"
          />
          <circle cx="9.5" cy="9.5" r="1.4" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
          <line x1="14" y1="9.5" x2="23" y2="9.5" className="stroke-[#94A3B8] dark:stroke-[#64748B]" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9.5" cy="22.5" r="1.4" className="fill-[#64748B] dark:fill-[#94A3B8]" />
          <line x1="14" y1="22.5" x2="21" y2="22.5" className="stroke-[#94A3B8] dark:stroke-[#64748B]" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}

      {id === 'network' && (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <circle
            cx="16"
            cy="8"
            r="3"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
          />
          <circle
            cx="7"
            cy="24"
            r="3"
            className="stroke-[#64748B] dark:stroke-[#94A3B8]"
            strokeWidth="1.6"
          />
          <circle
            cx="16"
            cy="24"
            r="3"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
          />
          <circle
            cx="25"
            cy="24"
            r="3"
            className="stroke-[#64748B] dark:stroke-[#94A3B8]"
            strokeWidth="1.6"
          />
          <path
            d="M16 11v10M16 15H7v6M16 15h9v6"
            className="stroke-[#0284C7]/75 dark:stroke-[#38BDF8]/75"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {id === 'security' && (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <path
            d="M16 4l10 4v7.5c0 6.2-4.2 11.4-10 13-5.8-1.6-10-6.8-10-13V8l10-4z"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M11.8 16l2.8 2.8 5.6-5.8"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {id === 'cloud' && (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <path
            d="M9.5 21.5h13.8a5 5 0 0 0 .8-9.9 7.2 7.2 0 0 0-13.9-1.5A4.6 4.6 0 0 0 9.5 21.5z"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="26" r="1.4" className="fill-[#64748B] dark:fill-[#94A3B8]" />
          <circle cx="16" cy="26" r="1.4" className="fill-[#0284C7] dark:fill-[#38BDF8]" />
          <circle cx="20" cy="26" r="1.4" className="fill-[#64748B] dark:fill-[#94A3B8]" />
          <path d="M16 21.5V24.5" className="stroke-[#0284C7]/70 dark:stroke-[#38BDF8]/70" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

import { UI_COPY, VOLUNTEERING } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface VolunteeringSectionProps {
  lang: Language;
}

export function VolunteeringSection({ lang }: VolunteeringSectionProps) {
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="volunteering"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F1F5F9]/55 dark:bg-[#0B1120]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="06"
          title={copy.volunteeringTitle}
          subtitle={copy.volunteeringSubtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VOLUNTEERING.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/88 backdrop-blur-sm p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 dark:hover:border-[#38BDF8]/35"
            >
              <div>
                <p className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                  {item.period[lang]}
                </p>
                <h3 className="mt-2.5 font-display text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {item.role[lang]}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#0284C7] dark:text-[#38BDF8]">
                  {item.organization[lang]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {item.description[lang]}
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-[#F1F5F9] dark:border-[#1E293B] text-xs text-[#64748B] dark:text-[#94A3B8]">
                {item.field[lang]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

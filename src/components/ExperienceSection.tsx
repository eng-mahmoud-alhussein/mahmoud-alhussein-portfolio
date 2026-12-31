import { UI_COPY, WORK_EXPERIENCE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="experience"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F1F5F9]/55 dark:bg-[#0B1120]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="02"
          title={copy.experienceTitle}
          subtitle={copy.experienceSubtitle}
        />

        {/* Clean vertical timeline using single 1px hairline */}
        <div className="relative space-y-8 before:absolute before:top-3 before:bottom-3 before:start-[7px] before:w-px before:bg-[#CBD5E1] dark:before:bg-[#1E293B]">
          {WORK_EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="relative ps-8 sm:ps-10"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute start-0 top-6 h-[15px] w-[15px] rounded-full border-2 ${
                  item.current
                    ? 'border-[#0284C7] dark:border-[#38BDF8] bg-[#F8FAFC] dark:bg-[#0B1120]'
                    : 'border-[#94A3B8] dark:border-[#475569] bg-[#F8FAFC] dark:bg-[#0B1120]'
                }`}
              />

              <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/88 backdrop-blur-sm p-6 sm:p-7 transition-all duration-200 hover:border-[#0284C7]/40 dark:hover:border-[#38BDF8]/35">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {item.role[lang]}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#0284C7] dark:text-[#38BDF8]">
                      {item.organization[lang]}
                      {item.employmentType && (
                        <span className="text-[#64748B] dark:text-[#94A3B8] font-normal">
                          {' '}· {item.employmentType[lang]}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="text-xs sm:text-[13px] text-[#64748B] dark:text-[#94A3B8] sm:text-end shrink-0 space-y-0.5">
                    <p className="font-mono tabular-nums text-[#334155] dark:text-[#CBD5E1]">
                      {item.period[lang]}
                    </p>
                    <p>{item.location[lang]}</p>
                  </div>
                </div>

                {item.summary && (
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {item.summary[lang]}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                  <div className={item.outcomes ? 'md:col-span-7' : 'md:col-span-12'}>
                    <h4 className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                      {copy.responsibilitiesLabel}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {item.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-[#64748B] dark:bg-[#94A3B8] shrink-0"
                          />
                          <span>{resp[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.outcomes && (
                    <div className="md:col-span-5 md:border-s md:border-[#E2E8F0] dark:md:border-[#1E293B] md:ps-6">
                      <h4 className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                        {copy.outcomesLabel}
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {item.outcomes.map((outcome, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 rounded-full bg-[#0284C7] dark:bg-[#38BDF8] shrink-0"
                            />
                            <span>{outcome[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

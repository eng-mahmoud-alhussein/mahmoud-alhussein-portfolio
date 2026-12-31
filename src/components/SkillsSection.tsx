import { Compass } from 'lucide-react';
import { SKILL_GROUPS, UI_COPY } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface SkillsSectionProps {
  lang: Language;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();

  const coreGroups = SKILL_GROUPS.filter((g) => !g.isFocus);
  const focusGroup = SKILL_GROUPS.find((g) => g.isFocus);

  return (
    <section
      id="skills"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="03"
          title={copy.skillsTitle}
          subtitle={copy.skillsSubtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreGroups.map((group) => (
            <article
              key={group.id}
              className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/88 backdrop-blur-sm p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 dark:hover:border-[#38BDF8]/35"
            >
              <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC] pb-4 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                {group.title[lang]}
              </h3>
              <ul className="mt-4 divide-y divide-[#F1F5F9] dark:divide-[#1E293B]/60">
                {group.skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="py-2.5 text-sm text-[#334155] dark:text-[#CBD5E1] first:pt-1 last:pb-0"
                  >
                    {skill[lang]}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Distinct highlight row for Career Focus / Currently Developing */}
        {focusGroup && (
          <article className="mt-6 rounded-xl border border-[#0284C7]/35 dark:border-[#38BDF8]/35 bg-[#0284C7]/[0.04] dark:bg-[#38BDF8]/[0.05] p-6 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-md">
                <div className="flex items-center gap-2.5 text-[#0284C7] dark:text-[#38BDF8]">
                  <Compass className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {focusGroup.title[lang]}
                  </h3>
                </div>
                {focusGroup.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {focusGroup.description[lang]}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 shrink-0">
                {focusGroup.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="border-t sm:border-t-0 sm:border-s border-[#0284C7]/25 dark:border-[#38BDF8]/25 pt-3 sm:pt-0 sm:ps-4"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#0284C7] dark:text-[#38BDF8]">
                      0{idx + 1}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {skill[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

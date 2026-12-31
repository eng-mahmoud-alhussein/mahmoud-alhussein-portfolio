import { ACHIEVEMENTS, UI_COPY } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface AchievementsSectionProps {
  lang: Language;
}

export function AchievementsSection({ lang }: AchievementsSectionProps) {
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="achievements"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="07"
          title={copy.achievementsTitle}
          subtitle={copy.achievementsSubtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <article
              key={item.id}
              className="border-t border-[#E2E8F0] dark:border-[#1E293B] pt-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                  {item.context[lang]}
                </p>
                <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                {item.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {item.description[lang]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

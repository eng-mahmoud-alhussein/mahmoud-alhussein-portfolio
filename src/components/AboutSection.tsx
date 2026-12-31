import { ABOUT_PARAGRAPHS, FOCUS_PILLARS, UI_COPY } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { FocusPillarGraphic } from './visuals/FocusPillarGraphic';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="01"
          title={copy.aboutTitle}
          subtitle={copy.aboutSubtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-5">
            {ABOUT_PARAGRAPHS[lang].map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] sm:text-base leading-[1.75] text-[#334155] dark:text-[#CBD5E1]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FOCUS_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/88 backdrop-blur-sm p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/45 dark:hover:border-[#38BDF8]/40"
              >
                <FocusPillarGraphic id={pillar.id} />
                <h3 className="mt-4 font-display text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {pillar.description[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

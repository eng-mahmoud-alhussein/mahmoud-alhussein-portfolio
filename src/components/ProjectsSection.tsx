import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Presentation } from 'lucide-react';
import { PROJECTS, UI_COPY } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { IdsPreviewDiagram } from './visuals/IdsPreviewDiagram';

interface ProjectsSectionProps {
  lang: Language;
}

const IDS_PREVIEW_IMAGE = '/src/assets/images/ids_security_network_1798685557495.jpg';

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="projects"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#F1F5F9]/55 dark:bg-[#0B1120]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="04"
          title={copy.projectsTitle}
          subtitle={copy.projectsSubtitle}
        />

        <div className="space-y-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/90 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-[#0284C7]/45 dark:hover:border-[#38BDF8]/40"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Project Content */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{project.category[lang]}</span>
                      <span aria-hidden="true" className="text-[#94A3B8] dark:text-[#475569]">
                        ·
                      </span>
                      <span className="text-[#64748B] dark:text-[#94A3B8] font-normal">
                        {project.timeline[lang]}
                      </span>
                    </p>

                    <h3 className="mt-3 font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight leading-snug text-[#0F172A] dark:text-[#F8FAFC] [text-wrap:balance]">
                      {project.title[lang]}
                    </h3>

                    <p className="mt-4 text-[15px] sm:text-base leading-[1.75] text-[#334155] dark:text-[#CBD5E1]">
                      {project.description[lang]}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                      <h4 className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                        {copy.focusAreasLabel}
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                        {project.focusAreas.map((area, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 rounded-full bg-[#0284C7] dark:bg-[#38BDF8] shrink-0"
                            />
                            <span>{area[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Links / Honest Pending States */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {project.slidesUrl ? (
                      <a
                        href={project.slidesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0284C7] dark:bg-[#38BDF8] px-4 text-sm font-semibold text-white dark:text-[#0B1120] hover:bg-[#0369A1] dark:hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Presentation className="h-4 w-4" aria-hidden="true" />
                        <span>{project.formatLabel[lang]}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-[#CBD5E1] dark:border-[#334155] px-4 text-sm font-medium text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap shrink-0">
                        <Presentation className="h-4 w-4" aria-hidden="true" />
                        <span>{copy.slidesPending}</span>
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] px-4 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0284C7] dark:hover:border-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                        {copy.slidesHint}
                      </span>
                    )}
                  </div>
                </div>

                {/* Sharp Visual Preview Frame with High-Res IDS Render + SVG Fallback */}
                <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-s border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120]/80 p-5 sm:p-7 flex flex-col justify-center">
                  {imgFailed ? (
                    <IdsPreviewDiagram lang={lang} />
                  ) : (
                    <div className="overflow-hidden rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0B1120]">
                      {/* Subtle frame header */}
                      <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-4 py-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                          <span className="h-2 w-2 rounded-full bg-[#CBD5E1] dark:bg-[#334155]" />
                        </div>
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
                          {lang === 'ar'
                            ? 'مراقبة الشبكة وكشف الشذوذ (تصوري)'
                            : 'Traffic Monitoring & Anomaly Inspection'}
                        </span>
                      </div>

                      <div className="relative aspect-[16/9] overflow-hidden bg-[#0B1120]">
                        <img
                          src={IDS_PREVIEW_IMAGE}
                          alt={
                            lang === 'ar'
                              ? 'تصور ثلاثي الأبعاد لنظام كشف ومنع التسلل يعرض فحص حركة الشبكة وعزل النشاط المشبوه'
                              : 'Isometric 3D visualization of an intrusion detection system inspecting network traffic layers and isolating an anomaly node'
                          }
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setImgFailed(true)}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/60 via-transparent to-transparent"
                        />
                      </div>

                      <div className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-4 py-2.5 text-[11px] text-[#475569] dark:text-[#94A3B8] flex flex-wrap items-center justify-between gap-2">
                        <span>
                          {lang === 'ar'
                            ? 'تحليل الشبكة · عزل الشذوذ · تقارير التنبيه'
                            : 'Traffic Inspection · Anomaly Isolation · Alert Reporting'}
                        </span>
                        <span className="font-mono text-[#0284C7] dark:text-[#38BDF8]">
                          AI-IDS
                        </span>
                      </div>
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

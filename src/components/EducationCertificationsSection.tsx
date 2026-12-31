import { useState } from 'react';
import { Award, Check, Copy, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, UI_COPY } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { CertificationCategory, Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface EducationCertificationsSectionProps {
  lang: Language;
  copiedId: string | null;
  onCopyCredentialId: (id: string) => void;
}

export function EducationCertificationsSection({
  lang,
  copiedId,
  onCopyCredentialId,
}: EducationCertificationsSectionProps) {
  const [filter, setFilter] = useState<CertificationCategory>('all');
  const copy = UI_COPY[lang].sections;
  const { ref, visible } = useReveal<HTMLDivElement>();

  const filteredCerts =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  const filterOptions: { key: CertificationCategory; label: string }[] = [
    { key: 'all', label: copy.filterAll },
    { key: 'cybersecurity', label: copy.filterCyber },
    { key: 'communication', label: copy.filterComm },
  ];

  return (
    <section
      id="certifications"
      className="py-16 md:py-24 border-b border-[#E2E8F0] dark:border-[#1E293B]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal-ready ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="05"
          title={copy.certificationsTitle}
          subtitle={copy.certificationsSubtitle}
        />

        {/* Education Block */}
        <div id="education" className="mb-12">
          <h3 className="text-sm font-semibold text-[#64748B] dark:text-[#94A3B8] mb-4 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>{copy.educationTitle}</span>
          </h3>
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 sm:p-7"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <h4 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {edu.degree[lang]}
                  </h4>
                  <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#0284C7] dark:text-[#38BDF8]">
                    {edu.institution[lang]}
                    <span className="text-[#64748B] dark:text-[#94A3B8] font-normal">
                      {' '}· {edu.location[lang]}
                    </span>
                  </p>
                </div>

                <p className="text-xs sm:text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1] shrink-0">
                  {edu.expectedGraduation[lang]}
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {edu.note[lang]}
              </p>
            </article>
          ))}
        </div>

        {/* Interactive Category Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h3 className="text-sm font-semibold text-[#64748B] dark:text-[#94A3B8] flex items-center gap-2">
            <Award className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>
              {copy.certificationsTitle} ({filteredCerts.length})
            </span>
          </h3>

          <div
            role="tablist"
            aria-label={copy.certificationsTitle}
            className="inline-flex items-center gap-1 rounded-lg bg-[#E2E8F0]/70 dark:bg-[#1E293B]/70 p-1 self-start sm:self-auto"
          >
            {filterOptions.map((option) => {
              const active = filter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] shadow-sm'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCerts.map((cert) => {
            const isCopied = cert.credentialId && copiedId === cert.credentialId;
            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/90 dark:bg-[#111827]/88 backdrop-blur-sm p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0284C7]/40 dark:hover:border-[#38BDF8]/35"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-base font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                      {cert.title[lang]}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8] shrink-0 pt-0.5">
                      {cert.issued[lang]}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
                    {cert.issuer[lang]}
                    {cert.note && (
                      <span className="text-[#0284C7] dark:text-[#38BDF8] font-medium">
                        {' '}· {cert.note[lang]}
                      </span>
                    )}
                  </p>
                </div>

                {cert.credentialId && (
                  <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] dark:border-[#1E293B] flex items-center justify-between gap-3">
                    <p className="min-w-0 text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                      <span>{copy.credentialIdLabel}: </span>
                      <span
                        dir="ltr"
                        className="font-mono tabular-nums text-[#334155] dark:text-[#CBD5E1]"
                      >
                        {cert.credentialId}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onCopyCredentialId(cert.credentialId!)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0284C7] dark:text-[#38BDF8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.copiedId}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{copy.copyId}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

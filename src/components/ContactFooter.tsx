import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG, UI_COPY } from '../data/portfolio';
import { Language } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

interface ContactFooterProps {
  lang: Language;
  emailCopied: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ lang, emailCopied, onCopyEmail }: ContactFooterProps) {
  const copy = UI_COPY[lang];
  const currentYear = new Date().getFullYear();
  const cvRequestSubject = encodeURIComponent(
    lang === 'en' ? 'CV Request — Mahmoud Al Hussein' : 'طلب السيرة الذاتية — محمود الحسين'
  );

  return (
    <footer id="contact" className="bg-[#F1F5F9]/70 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-12 md:pt-24 md:pb-14">
        <SectionHeader
          index="08"
          title={copy.sections.contactTitle}
          subtitle={copy.sections.contactSubtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Email Card */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>{copy.sections.emailLabel}</span>
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                dir="ltr"
                className="mt-3 block font-mono text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] break-all transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-[#1E293B]">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.hero.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Location & Availability Card */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>{copy.sections.locationLabel}</span>
              </p>
              <p className="mt-3 text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {SITE_CONFIG.location[lang]}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-[#1E293B]">
              {SITE_CONFIG.cvUrl ? (
                <a
                  href={SITE_CONFIG.cvUrl}
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.hero.downloadCv}</span>
                </a>
              ) : (
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=${cvRequestSubject}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline"
                >
                  <span>{copy.sections.requestCv}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Social Profiles Card */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {copy.sections.socialLabel}
              </p>
              <div className="mt-3 space-y-3">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                    <span>{copy.sections.viewLinkedin}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                {SITE_CONFIG.githubUrl ? (
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                    <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copy.sections.githubPending}</span>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-[#1E293B] text-xs text-[#64748B] dark:text-[#94A3B8]">
              {SITE_CONFIG.githubUrl
                ? `${SITE_CONFIG.linkedinFollowers} LinkedIn`
                : copy.sections.githubComingSoonNote}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 pt-6 border-t border-[#E2E8F0] dark:border-[#1E293B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <p>
            © <span className="tabular-nums">{currentYear}</span> {copy.footer.copyright}
          </p>
          <p>{copy.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Cloud,
  Copy,
  Download,
  Mail,
  MapPin,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { HERO_TAGLINE, QUICK_FACTS, SITE_CONFIG, UI_COPY } from '../data/portfolio';
import { Language } from '../types/portfolio';
import { ProfileAvatar } from './ProfileAvatar';
import { HeroInfraDiagram } from './visuals/HeroInfraDiagram';

interface HeroSectionProps {
  lang: Language;
  emailCopied: boolean;
  onCopyEmail: () => void;
}

const LAYER_ICONS = [Server, Network, ShieldCheck, Cloud];
const HERO_INFRA_IMAGE = '/src/assets/images/hero_enterprise_infra_1798685558746.jpg';

export function HeroSection({ lang, emailCopied, onCopyEmail }: HeroSectionProps) {
  const copy = UI_COPY[lang];
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E293B] bg-infra-grid"
    >
      {/* Subtle executive gradient mesh + fading scrim (adapts seamlessly to Light & Dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/72 via-[#F8FAFC]/92 to-[#F8FAFC] dark:from-[#0B1120]/65 dark:via-[#0B1120]/88 dark:to-[#0B1120]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-mesh" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Primary Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-5 sm:gap-6">
              <ProfileAvatar lang={lang} size="lg" priority />
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#0284C7] dark:text-[#38BDF8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.location[lang]}</span>
                </p>

                <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-[#0F172A] dark:text-[#F8FAFC] [text-wrap:balance]">
                  {SITE_CONFIG.fullName[lang]}
                </h1>
              </div>
            </div>

            <p className="mt-6 text-lg sm:text-[1.35rem] font-medium tracking-tight text-[#1E293B] dark:text-[#E2E8F0] [text-wrap:balance]">
              {SITE_CONFIG.primaryTitle[lang]}
            </p>

            <p className="mt-4 max-w-[60ch] text-[15px] sm:text-base leading-[1.75] text-[#475569] dark:text-[#94A3B8]">
              {HERO_TAGLINE[lang]}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0284C7] dark:bg-[#38BDF8] px-5 text-sm font-semibold text-white dark:text-[#0B1120] hover:bg-[#0369A1] dark:hover:bg-[#7DD3FC] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 shadow-sm shadow-[#0284C7]/20 dark:shadow-[#38BDF8]/15"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{copy.hero.contactCta}</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#FFFFFF]/85 dark:bg-[#111827]/85 backdrop-blur-sm px-5 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0284C7] dark:hover:border-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Check className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" aria-hidden="true" />
                    <span>{copy.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.hero.copyEmail}</span>
                  </>
                )}
              </button>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-transparent px-4 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:text-[#0284C7] dark:hover:text-[#38BDF8] hover:bg-[#E2E8F0]/60 dark:hover:bg-[#1E293B]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.linkedinCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {SITE_CONFIG.githubUrl && (
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-transparent px-4 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:text-[#0284C7] dark:hover:text-[#38BDF8] hover:bg-[#E2E8F0]/60 dark:hover:bg-[#1E293B]/60 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {SITE_CONFIG.cvUrl && (
                <a
                  href={SITE_CONFIG.cvUrl}
                  download
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-transparent px-4 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0284C7] dark:hover:border-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.downloadCv}</span>
                </a>
              )}
            </div>

            {!SITE_CONFIG.cvUrl && (
              <p className="mt-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
                <span dir="ltr" className="font-mono">
                  {SITE_CONFIG.email}
                </span>{' '}
                · {copy.hero.cvNote}
              </p>
            )}
          </div>

          {/* Right Column: Elevated Glassmorphic Infrastructure Card with High-Res Visual */}
          <div className="lg:col-span-5 flex">
            <div className="group w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF]/88 dark:bg-[#111827]/85 backdrop-blur-md p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-300 hover:border-[#0284C7]/45 dark:hover:border-[#38BDF8]/40 shadow-sm dark:shadow-none">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.hero.diagramTitle}
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8] shrink-0">
                  B.Eng. 2027
                </span>
              </div>

              {heroImgFailed ? (
                <HeroInfraDiagram lang={lang} />
              ) : (
                <div className="relative overflow-hidden rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] bg-[#0B1120] aspect-[16/9]">
                  <img
                    src={HERO_INFRA_IMAGE}
                    alt={
                      lang === 'ar'
                        ? 'تصور ثلاثي الأبعاد لبنية الخوادم الحديثة وطوبولوجيا الشبكات وأمن السحابة'
                        : 'Isometric 3D visualization of modern enterprise server infrastructure, network topology, and cloud security'
                    }
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Measured edge scrim for crisp blending in both themes */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/55 via-transparent to-transparent"
                  />
                </div>
              )}

              <ol className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                {copy.hero.diagramLayers.map((layer, idx) => {
                  const Icon = LAYER_ICONS[idx];
                  const isNext = idx === copy.hero.diagramLayers.length - 1;
                  return (
                    <li
                      key={layer.label}
                      className="flex items-center gap-3.5 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-md border shrink-0 transition-colors ${
                          isNext
                            ? 'border-[#0284C7]/40 dark:border-[#38BDF8]/40 text-[#0284C7] dark:text-[#38BDF8] bg-[#0284C7]/5 dark:bg-[#38BDF8]/10'
                            : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#0B1120]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                          {layer.label}
                        </p>
                        <p className="text-xs sm:text-[13px] font-medium text-[#0F172A] dark:text-[#F8FAFC] truncate">
                          {layer.value}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        {/* Full-width Factual Summary Strip */}
        <div className="mt-12 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#E2E8F0] dark:bg-[#1E293B]">
          {QUICK_FACTS.map((fact) => (
            <div
              key={fact.id}
              className="bg-[#FFFFFF]/90 dark:bg-[#111827]/90 backdrop-blur-sm px-5 py-5 sm:px-6 transition-colors hover:bg-[#FFFFFF] dark:hover:bg-[#131C30]"
            >
              <p className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                {fact.value}
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8]">
                {fact.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

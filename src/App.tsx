import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationCertificationsSection } from './components/EducationCertificationsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { VolunteeringSection } from './components/VolunteeringSection';
import { SITE_CONFIG, UI_COPY } from './data/portfolio';
import { Language, ThemeMode } from './types/portfolio';

const STORAGE_THEME_KEY = 'mahmoud-portfolio-theme';
const STORAGE_LANG_KEY = 'mahmoud-portfolio-lang';

function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(STORAGE_LANG_KEY) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [emailCopied, setEmailCopied] = useState(false);
  const [copiedCredentialId, setCopiedCredentialId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'محمود الحسين — مسؤول تكنولوجيا المعلومات والبنية التحتية'
        : 'Mahmoud Al Hussein — IT Administrator & Infrastructure';
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleToggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(SITE_CONFIG.email);
    if (ok) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    }
  }, []);

  const handleCopyCredentialId = useCallback(async (id: string) => {
    const ok = await copyTextToClipboard(id);
    if (ok) {
      setCopiedCredentialId(id);
      window.setTimeout(() => {
        setCopiedCredentialId((current) => (current === id ? null : current));
      }, 2200);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F8FAFC] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#0284C7] dark:focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:text-[#0B1120]"
      >
        {UI_COPY[lang].skipToContent}
      </a>

      <Navbar
        lang={lang}
        theme={theme}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content">
        <HeroSection
          lang={lang}
          emailCopied={emailCopied}
          onCopyEmail={handleCopyEmail}
        />
        <AboutSection lang={lang} />
        <ExperienceSection lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection lang={lang} />
        <EducationCertificationsSection
          lang={lang}
          copiedId={copiedCredentialId}
          onCopyCredentialId={handleCopyCredentialId}
        />
        <VolunteeringSection lang={lang} />
        <AchievementsSection lang={lang} />
      </main>

      <ContactFooter
        lang={lang}
        emailCopied={emailCopied}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}

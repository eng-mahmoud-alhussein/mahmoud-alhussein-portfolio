import { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_CONFIG, UI_COPY } from '../data/portfolio';
import { Language, ThemeMode } from '../types/portfolio';

interface NavbarProps {
  lang: Language;
  theme: ThemeMode;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

export function Navbar({ lang, theme, onToggleLanguage, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#about', label: copy.nav.about },
    { href: '#experience', label: copy.nav.experience },
    { href: '#skills', label: copy.nav.skills },
    { href: '#projects', label: copy.nav.projects },
    { href: '#certifications', label: copy.nav.certifications },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8FAFC]/92 dark:bg-[#0B1120]/92 backdrop-blur-md border-[#E2E8F0] dark:border-[#1E293B]'
          : 'bg-[#F8FAFC] dark:bg-[#0B1120] border-[#E2E8F0]/70 dark:border-[#1E293B]/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="font-display text-base font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.shortBrand[lang]}
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#475569] dark:text-[#94A3B8]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:start-0 after:h-[1.5px] after:w-0 after:bg-[#0284C7] dark:after:bg-[#38BDF8] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={copy.controls.switchLanguageLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-3 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0284C7]/60 dark:hover:border-[#38BDF8]/60 hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.controls.switchLanguage}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0284C7]/60 dark:hover:border-[#38BDF8]/60 hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.controls.closeMenu : copy.controls.openMenu}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] text-[#0F172A] dark:text-[#F8FAFC] shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] px-5 py-4"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]/60 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

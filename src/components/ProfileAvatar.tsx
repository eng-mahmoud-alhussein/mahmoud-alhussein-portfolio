import { useState } from 'react';
import { SITE_CONFIG } from '../data/portfolio';
import { Language } from '../types/portfolio';

interface ProfileAvatarProps {
  lang: Language;
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
}

const SIZE_CLASSES = {
  sm: 'h-12 w-12 text-sm',
  md: 'h-20 w-20 text-xl',
  lg: 'h-24 w-24 sm:h-28 sm:w-28 text-2xl',
} as const;

export function ProfileAvatar({ lang, size = 'md', priority = false }: ProfileAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(SITE_CONFIG.avatarUrl) && !imgError;
  const initials = lang === 'ar' ? 'م ح' : 'MA';

  return (
    <div
      className={`relative rounded-full border-2 border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] ring-1 ring-[#0284C7]/20 dark:ring-[#38BDF8]/25 overflow-hidden shrink-0 ${SIZE_CLASSES[size]}`}
    >
      {showImage ? (
        <img
          src={SITE_CONFIG.avatarUrl!}
          alt={SITE_CONFIG.avatarAlt[lang]}
          width={112}
          height={112}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div
          role="img"
          aria-label={SITE_CONFIG.avatarAlt[lang]}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0284C7]/15 via-[#E2E8F0]/40 to-[#FFFFFF] dark:from-[#38BDF8]/20 dark:via-[#1E293B] dark:to-[#0B1120] font-display font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]"
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export type Language = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';
export type CertificationCategory = 'all' | 'cybersecurity' | 'communication';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface SiteConfig {
  fullName: LocalizedText;
  shortBrand: LocalizedText;
  primaryTitle: LocalizedText;
  location: LocalizedText;
  email: string;
  linkedinUrl: string;
  linkedinFollowers: string;
  /** Set to your full GitHub profile URL when ready (e.g. "https://github.com/username") */
  githubUrl: string | null;
  /** Place your PDF in /public/cv.pdf and set this to "/cv.pdf" to enable direct CV download */
  cvUrl: string | null;
  /** Profile portrait image path (falls back to initials monogram if null or unavailable) */
  avatarUrl: string | null;
  avatarAlt: LocalizedText;
}

export interface FocusPillar {
  id: 'admin' | 'network' | 'security' | 'cloud';
  title: LocalizedText;
  description: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  employmentType?: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  current: boolean;
  summary?: LocalizedText;
  responsibilities: LocalizedText[];
  outcomes?: LocalizedText[];
}

export interface VolunteerItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  field: LocalizedText;
  description: LocalizedText;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  timeline: LocalizedText;
  description: LocalizedText;
  focusAreas: LocalizedText[];
  formatLabel: LocalizedText;
  /** Paste the shareable Google Slides presentation URL when ready */
  slidesUrl: string | null;
  /** Paste the GitHub repository URL when ready */
  githubUrl: string | null;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  isFocus?: boolean;
  skills: LocalizedText[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  location: LocalizedText;
  status: LocalizedText;
  expectedGraduation: LocalizedText;
  note: LocalizedText;
}

export interface CertificationItem {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  issued: LocalizedText;
  credentialId?: string;
  category: Exclude<CertificationCategory, 'all'>;
  note?: LocalizedText;
}

export interface AchievementItem {
  id: string;
  title: LocalizedText;
  context: LocalizedText;
  description: LocalizedText;
}

export interface QuickFact {
  id: string;
  value: string;
  label: LocalizedText;
}

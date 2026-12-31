import {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FocusPillar,
  Language,
  ProjectItem,
  QuickFact,
  SiteConfig,
  SkillGroup,
  VolunteerItem,
} from '../types/portfolio';

/**
 * SINGLE SOURCE OF TRUTH — Mahmoud Al Hussein Portfolio Content
 * Derived strictly from approved `portfolio_content.md`.
 *
 * How to update future items:
 * 1. Add your GitHub link: set `SITE_CONFIG.githubUrl` to your full profile URL.
 * 2. Enable CV download: drop `cv.pdf` into `/public/cv.pdf` and set `SITE_CONFIG.cvUrl = "/cv.pdf"`.
 * 3. Add Google Slides link: set `PROJECTS[0].slidesUrl` to your shareable Google Slides URL.
 * 4. Add new experience, projects, skills, or certifications directly to the arrays below.
 */

export const SITE_CONFIG: SiteConfig = {
  fullName: {
    en: 'Mahmoud Al Hussein',
    ar: 'محمود الحسين',
  },
  shortBrand: {
    en: 'Mahmoud Al Hussein',
    ar: 'محمود الحسين',
  },
  primaryTitle: {
    en: 'IT Administrator | IT Support & Infrastructure',
    ar: 'مسؤول تكنولوجيا المعلومات | دعم وبنية تحتية',
  },
  location: {
    en: 'Aleppo, Syria',
    ar: 'حلب، سوريا',
  },
  email: 'Engmahmoud041@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/engmahmood',
  linkedinFollowers: '11,421+',
  githubUrl: 'https://github.com/engmahmoud041-ship-it',
  cvUrl: null,
  avatarUrl: '/images/mahmoud-avatar.webp',
  avatarAlt: {
    en: 'Portrait of Mahmoud Al Hussein, IT Administrator',
    ar: 'صورة شخصية لمحمود الحسين، مسؤول تكنولوجيا المعلومات',
  },
};

export const HERO_TAGLINE: Record<Language, string> = {
  en: 'Hands-on experience in enterprise server administration, network troubleshooting, access security, and technical coordination — advancing toward Cloud Computing, Cybersecurity, and smart AI integration.',
  ar: 'خبرة عملية في إدارة الخوادم واستكشاف أعطال الشبكات وأمن الصلاحيات والتنسيق التقني — مع توجه مهني واضح نحو الحوسبة السحابية والأمن السيبراني والتكامل الذكي للذكاء الاصطناعي.',
};

export const QUICK_FACTS: QuickFact[] = [
  {
    id: 'linkedin',
    value: '11,421+',
    label: { en: 'LinkedIn followers', ar: 'متابع على لينكدإن' },
  },
  {
    id: 'certs',
    value: '7',
    label: { en: 'Licenses & certifications', ar: 'شهادة ودورة تدريبية' },
  },
  {
    id: 'roles',
    value: '3',
    label: { en: 'IT & support roles', ar: 'خبرات عمل تقنية' },
  },
  {
    id: 'graduation',
    value: 'Feb 2027',
    label: { en: 'Expected B.Eng. graduation', ar: 'التخرج المتوقع' },
  },
];

export const ABOUT_PARAGRAPHS: Record<Language, string[]> = {
  en: [
    'IT Administrator with hands-on experience in enterprise IT operations, server and network administration, infrastructure stability, access security, and cross-team technical coordination. Experienced in troubleshooting multi-site technical issues, maintaining system continuity, and raising staff security awareness.',
    'Currently pursuing a degree in Informatics Engineering at Al-Shahbaa Private University (expected graduation: February 2027), with a clear career direction focused on gradually transitioning into Cloud Computing, advancing in Cybersecurity, and building secure, cloud-integrated technical solutions leveraging smart AI integration.',
  ],
  ar: [
    'مسؤول تكنولوجيا معلومات بخبرة عملية في عمليات تقنية المعلومات للمؤسسات، وإدارة الخوادم والشبكات، واستقرار البنية التحتية، وأمن صلاحيات الوصول، والتنسيق التقني بين الفرق. أتمتع بخبرة في تشخيص وحل المشكلات التقنية عبر مواقع متعددة، والحفاظ على استمرارية الأنظمة، ورفع الوعي الأمني لدى الموظفين.',
    'أدرس حالياً الهندسة المعلوماتية في جامعة الشهباء الخاصة (التخرج المتوقع: شباط/فبراير 2027)، مع مسار مهني واضح يركز على الانتقال التدريجي إلى الحوسبة السحابية، والتقدم في مجال الأمن السيبراني، وبناء حلول تقنية آمنة ومتكاملة سحابياً توظّف الذكاء الاصطناعي بذكاء.',
  ],
};

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'admin',
    title: {
      en: 'IT Administration',
      ar: 'إدارة أنظمة المعلومات',
    },
    description: {
      en: 'Server stability, system continuity, backup workflows, access permissions security, and routine infrastructure health checks.',
      ar: 'استقرار الخوادم واستمرارية الأنظمة، وإدارة النسخ الاحتياطي، وتأمين صلاحيات الوصول، والفحوصات الدورية للبنية التحتية.',
    },
  },
  {
    id: 'network',
    title: {
      en: 'Networking & MikroTik Monitoring',
      ar: 'الشبكات ومراقبة MikroTik',
    },
    description: {
      en: 'Multi-site troubleshooting across hardware, software, and connectivity issues, including MikroTik device monitoring.',
      ar: 'حل المشكلات التقنية للأجهزة والبرمجيات والاتصال عبر مواقع متعددة، مع خبرة في مراقبة أجهزة MikroTik.',
    },
  },
  {
    id: 'security',
    title: {
      en: 'Cybersecurity & IDS',
      ar: 'الأمن السيبراني وأنظمة IDS',
    },
    description: {
      en: 'Access control discipline, staff security awareness, cyber ops fundamentals, and university research in intrusion detection.',
      ar: 'ضبط صلاحيات الوصول، ورفع الوعي الأمني، وأساسيات عمليات الأمن السيبراني، والبحث الأكاديمي في أنظمة كشف التسلل.',
    },
  },
  {
    id: 'cloud',
    title: {
      en: 'Cloud & Smart AI Focus',
      ar: 'السحابة والذكاء الاصطناعي الذكي',
    },
    description: {
      en: 'Building toward cloud computing infrastructure and secure, cloud-integrated solutions supported by practical AI workflows.',
      ar: 'التوجه نحو بنية الحوسبة السحابية وتطوير حلول آمنة ومتكاملة سحابياً تستفيد من تطبيقات الذكاء الاصطناعي العملية.',
    },
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'bazercan',
    role: {
      en: 'IT Administrator',
      ar: 'مسؤول تكنولوجيا المعلومات',
    },
    organization: {
      en: 'Bazercan Group',
      ar: 'مجموعة بازركان التجارية',
    },
    employmentType: {
      en: 'Part-time · Remote',
      ar: 'دوام جزئي · عن بُعد',
    },
    period: {
      en: 'Oct 2025 – Present',
      ar: 'تشرين الأول 2025 – حتى الآن',
    },
    location: {
      en: 'Aleppo, Syria (Remote)',
      ar: 'حلب، سوريا (عن بُعد)',
    },
    current: true,
    summary: {
      en: 'Serving as the technical lead for Bazercan Commercial Group.',
      ar: 'العمل كمسؤول تقني رئيسي لمجموعة بازركان التجارية.',
    },
    responsibilities: [
      {
        en: 'Server administration and infrastructure stability.',
        ar: 'إدارة الخوادم والحفاظ على استقرار البنية التحتية.',
      },
      {
        en: 'Network troubleshooting and connectivity maintenance.',
        ar: 'استكشاف أعطال الشبكات والحفاظ على استقرار الاتصال.',
      },
      {
        en: 'Backup management and system continuity.',
        ar: 'إدارة النسخ الاحتياطي وضمان استمرارية الأنظمة.',
      },
      {
        en: 'Access permissions security and user access control.',
        ar: 'تأمين صلاحيات الوصول والتحكم بوصول المستخدمين.',
      },
    ],
  },
  {
    id: 'sarc',
    role: {
      en: 'Information Technology Support Specialist',
      ar: 'أخصائي دعم تكنولوجيا المعلومات',
    },
    organization: {
      en: 'Syrian Arab Red Crescent (SARC)',
      ar: 'الهلال الأحمر العربي السوري (SARC)',
    },
    period: {
      en: 'Sep 2026 – Present',
      ar: 'أيلول 2026 – حتى الآن',
    },
    location: {
      en: 'Aleppo, Syria',
      ar: 'حلب، سوريا',
    },
    current: true,
    responsibilities: [
      {
        en: 'Troubleshooting hardware, software, and connectivity issues.',
        ar: 'تشخيص وحل أعطال العتاد والبرمجيات ومشكلات الاتصال.',
      },
      {
        en: 'Supporting ongoing IT operations and system reliability.',
        ar: 'دعم عمليات تكنولوجيا المعلومات اليومية وموثوقية الأنظمة.',
      },
    ],
  },
  {
    id: 'arena-mall',
    role: {
      en: 'IT Support',
      ar: 'دعم تكنولوجيا المعلومات',
    },
    organization: {
      en: 'Arena Mall',
      ar: 'أرينا مول',
    },
    period: {
      en: 'Jul 2025 – Oct 2026',
      ar: 'تموز 2025 – تشرين الأول 2026',
    },
    location: {
      en: 'Aleppo, Syria',
      ar: 'حلب، سوريا',
    },
    current: false,
    responsibilities: [
      {
        en: "Managed the commercial group's server, network troubleshooting, backups, and IT infrastructure.",
        ar: 'إدارة خادم المجموعة التجارية واستكشاف أعطال الشبكة والنسخ الاحتياطي والبنية التحتية التقنية.',
      },
      {
        en: 'Secured access permissions and performed routine system health checks.',
        ar: 'تأمين صلاحيات الوصول وإجراء الفحوصات الدورية لسلامة الأنظمة.',
      },
      {
        en: 'Monitored MikroTik network devices and usage.',
        ar: 'مراقبة أجهزة شبكة MikroTik ومتابعة الاستخدام.',
      },
    ],
    outcomes: [
      {
        en: 'Reduced recurring technical issues through proactive maintenance.',
        ar: 'تقليل الأعطال التقنية المتكررة عبر الصيانة الاستباقية.',
      },
      {
        en: 'Improved staff security awareness to prevent permission misuse.',
        ar: 'رفع الوعي الأمني لدى الموظفين لمنع إساءة استخدام الصلاحيات.',
      },
      {
        en: 'Maintained a strong professional relationship with management.',
        ar: 'الحفاظ على علاقة مهنية متميزة مع الإدارة.',
      },
    ],
  },
];

export const VOLUNTEERING: VolunteerItem[] = [
  {
    id: 'domain-sy',
    role: {
      en: 'IT Volunteer',
      ar: 'متطوع تقنية معلومات',
    },
    organization: {
      en: 'Domain.sy',
      ar: 'Domain.sy',
    },
    period: {
      en: 'Oct 2026 – Present',
      ar: 'تشرين الأول 2026 – حتى الآن',
    },
    field: {
      en: 'Science and Technology',
      ar: 'العلوم والتكنولوجيا',
    },
    description: {
      en: 'Assisting students with technical issues and basic IT troubleshooting.',
      ar: 'مساعدة الطلاب في حل المشكلات التقنية وإجراءات استكشاف الأعطال الأساسية.',
    },
  },
  {
    id: 'solaris',
    role: {
      en: 'Administrative Assistant',
      ar: 'مساعد إداري',
    },
    organization: {
      en: 'Solaris Bildungsorganisation',
      ar: 'Solaris Bildungsorganisation',
    },
    period: {
      en: 'Nov 2026 – Present',
      ar: 'تشرين الثاني 2026 – حتى الآن',
    },
    field: {
      en: 'Science and Technology',
      ar: 'العلوم والتكنولوجيا',
    },
    description: {
      en: 'Coordinating daily tasks, sprints, and deadlines for a remote team.',
      ar: 'تنسيق المهام اليومية ودورات العمل (Sprints) والمواعيد النهائية لفريق يعمل عن بُعد.',
    },
  },
  {
    id: 'saic',
    role: {
      en: 'Volunteer Team Member',
      ar: 'عضو فريق متطوع',
    },
    organization: {
      en: 'Syrian AI Community (SAIC)',
      ar: 'المجتمع السوري للذكاء الاصطناعي (SAIC)',
    },
    period: {
      en: 'Dec 2026 – Present',
      ar: 'كانون الأول 2026 – حتى الآن',
    },
    field: {
      en: 'Science and Technology',
      ar: 'العلوم والتكنولوجيا',
    },
    description: {
      en: 'Contributing as a volunteer team member within the Syrian AI community.',
      ar: 'المساهمة كعضو فريق متطوع ضمن المجتمع السوري للذكاء الاصطناعي.',
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-ids-ips',
    title: {
      en: 'AI-Assisted Intrusion Detection & Prevention System',
      ar: 'نظام كشف ومنع التسلل بمساعدة الذكاء الاصطناعي',
    },
    category: {
      en: 'Cybersecurity · Graduation Project',
      ar: 'الأمن السيبراني · مشروع تخرج',
    },
    timeline: {
      en: 'Completed end of Summer 2026',
      ar: 'أُنجز في نهاية صيف 2026',
    },
    description: {
      en: 'A university cybersecurity project focused on Intrusion Detection Systems (IDS), exploring how suspicious network activity is detected and reported to help protect network infrastructure.',
      ar: 'مشروع تخرج جامعي في مجال الأمن السيبراني يركز على أنظمة كشف التسلل (IDS)، ويبحث في كيفية رصد الأنشطة الشبكية المشبوهة والإبلاغ عنها للمساعدة في حماية البنية التحتية للشبكة.',
    },
    focusAreas: [
      { en: 'Intrusion Detection Systems (IDS)', ar: 'أنظمة كشف التسلل (IDS)' },
      { en: 'Network Activity Monitoring', ar: 'مراقبة نشاط الشبكة' },
      { en: 'Suspicious Event Reporting', ar: 'الإبلاغ عن الأحداث المشبوهة' },
      { en: 'Infrastructure Protection Concepts', ar: 'مفاهيم حماية البنية التحتية' },
    ],
    formatLabel: {
      en: 'Google Slides Presentation',
      ar: 'عرض تقديمي (Google Slides)',
    },
    slidesUrl: null,
    githubUrl: null,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'systems',
    title: {
      en: 'Systems & IT Administration',
      ar: 'الأنظمة وإدارة تكنولوجيا المعلومات',
    },
    skills: [
      { en: 'Server Administration', ar: 'إدارة الخوادم' },
      { en: 'System Continuity', ar: 'استمرارية الأنظمة' },
      { en: 'Access Permissions & Security', ar: 'صلاحيات الوصول والأمن' },
      { en: 'Backup Management', ar: 'إدارة النسخ الاحتياطي' },
      { en: 'Hardware/Software Troubleshooting', ar: 'تشخيص أعطال العتاد والبرمجيات' },
      { en: 'Multi-site IT Support', ar: 'الدعم التقني لعدة مواقع' },
    ],
  },
  {
    id: 'networking',
    title: {
      en: 'Networking & Infrastructure',
      ar: 'الشبكات والبنية التحتية',
    },
    skills: [
      { en: 'Network Administration & Troubleshooting', ar: 'إدارة الشبكات واستكشاف الأعطال' },
      { en: 'Connectivity Issues', ar: 'معالجة مشكلات الاتصال' },
      { en: 'MikroTik Monitoring', ar: 'مراقبة أجهزة MikroTik' },
    ],
  },
  {
    id: 'cybersecurity',
    title: {
      en: 'Cybersecurity',
      ar: 'الأمن السيبراني',
    },
    skills: [
      { en: 'Security Awareness', ar: 'الوعي الأمني' },
      { en: 'Intrusion Detection Systems (IDS)', ar: 'أنظمة كشف التسلل (IDS)' },
      { en: 'Cyber Ops Fundamentals', ar: 'أساسيات عمليات الأمن السيبراني' },
      { en: 'CEH v12 Coursework (Attendance)', ar: 'محتوى دورة CEH v12 (حضور فقط)' },
    ],
  },
  {
    id: 'coordination',
    title: {
      en: 'Coordination & Soft Skills',
      ar: 'التنسيق والمهارات المهنية',
    },
    skills: [
      { en: 'Remote Team Coordination', ar: 'تنسيق الفرق عن بُعد' },
      { en: 'Task & Sprint Coordination', ar: 'تنسيق المهام ودورات العمل' },
      { en: 'Technical Training Delivery', ar: 'تقديم التدريب التقني' },
      {
        en: 'Business & Email Communication in English',
        ar: 'التواصل المهني وكتابة البريد الإلكتروني بالإنجليزية',
      },
    ],
  },
  {
    id: 'focus',
    title: {
      en: 'Currently Developing / Career Focus',
      ar: 'مسارات التطوير والتركيز المهني الحالي',
    },
    description: {
      en: 'Strategic areas actively guiding ongoing learning and next career roles.',
      ar: 'مجالات استراتيجية توجه التعلم المستمر والخطوات المهنية القادمة.',
    },
    isFocus: true,
    skills: [
      { en: 'Cloud Computing', ar: 'الحوسبة السحابية' },
      { en: 'Advanced Cybersecurity', ar: 'الأمن السيبراني المتقدم' },
      { en: 'Smart AI Integration', ar: 'التكامل الذكي للذكاء الاصطناعي' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'shahbaa',
    degree: {
      en: 'B.Eng. in Informatics Engineering',
      ar: 'بكالوريوس في الهندسة المعلوماتية',
    },
    institution: {
      en: 'Al-Shahbaa Private University',
      ar: 'جامعة الشهباء الخاصة',
    },
    location: {
      en: 'Aleppo, Syria',
      ar: 'حلب، سوريا',
    },
    status: {
      en: 'In progress',
      ar: 'قيد الإنجاز',
    },
    expectedGraduation: {
      en: 'Expected graduation: February 2027 (First Semester 2027)',
      ar: 'التخرج المتوقع: شباط/فبراير 2027 (الفصل الأول 2027)',
    },
    note: {
      en: 'Senior graduation project completed at the end of Summer 2026; currently completing remaining coursework.',
      ar: 'تم إنجاز مشروع التخرج في نهاية صيف 2026، وحالياً يتم استكمال المقررات الدراسية المتبقية.',
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'chatgpt-cyber',
    title: {
      en: 'Applied ChatGPT for Cybersecurity',
      ar: 'Applied ChatGPT for Cybersecurity',
    },
    issuer: {
      en: 'Infosec Institute',
      ar: 'Infosec Institute',
    },
    issued: {
      en: 'Aug 2024',
      ar: 'آب 2024',
    },
    credentialId: 'T2I7V70GD89N',
    category: 'cybersecurity',
  },
  {
    id: 'edraak-cyber-basics',
    title: {
      en: 'Cyber Security Basics',
      ar: 'أساسيات الأمن السيبراني',
    },
    issuer: {
      en: 'Edraak',
      ar: 'إدراك (Edraak)',
    },
    issued: {
      en: 'Aug 2024',
      ar: 'آب 2024',
    },
    credentialId: '98b280aead6148cc8178235d7ccf2c04',
    category: 'cybersecurity',
  },
  {
    id: 'cyber-ops',
    title: {
      en: 'Cyber Ops – Course Completion',
      ar: 'Cyber Ops – إتمام دورة',
    },
    issuer: {
      en: 'Cyberpedia',
      ar: 'Cyberpedia',
    },
    issued: {
      en: 'Nov 2023',
      ar: 'تشرين الثاني 2023',
    },
    category: 'cybersecurity',
  },
  {
    id: 'ceh-v12',
    title: {
      en: 'CEH v12 Training – Course Completion',
      ar: 'تدريب CEH v12 – إتمام دورة',
    },
    issuer: {
      en: 'Cyberpedia',
      ar: 'Cyberpedia',
    },
    issued: {
      en: 'Aug 2023',
      ar: 'آب 2023',
    },
    category: 'cybersecurity',
    note: {
      en: 'Attendance Only',
      ar: 'حضور فقط',
    },
  },
  {
    id: 'edraak-intro-cyber',
    title: {
      en: 'Introduction to Cyber Security',
      ar: 'مقدمة في الأمن السيبراني',
    },
    issuer: {
      en: 'Edraak',
      ar: 'إدراك (Edraak)',
    },
    issued: {
      en: 'Aug 2023',
      ar: 'آب 2023',
    },
    credentialId: '47b801ef492546fc9b7d6dd368638f03',
    category: 'cybersecurity',
  },
  {
    id: 'gatech-speak-english',
    title: {
      en: 'Speak English',
      ar: 'Speak English',
    },
    issuer: {
      en: 'Georgia Institute of Technology',
      ar: 'معهد جورجيا للتكنولوجيا (Georgia Tech)',
    },
    issued: {
      en: 'May 2023',
      ar: 'أيار 2023',
    },
    credentialId: '3X7JY7AR2V4A',
    category: 'communication',
  },
  {
    id: 'gatech-write-emails',
    title: {
      en: 'Write Professional Emails in English',
      ar: 'Write Professional Emails in English',
    },
    issuer: {
      en: 'Georgia Institute of Technology',
      ar: 'معهد جورجيا للتكنولوجيا (Georgia Tech)',
    },
    issued: {
      en: 'Nov 2022',
      ar: 'تشرين الثاني 2022',
    },
    credentialId: 'GKLZHZ5SBLVC',
    category: 'communication',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'proactive-maintenance',
    title: {
      en: 'Reduced Recurring Technical Issues',
      ar: 'تقليل الأعطال التقنية المتكررة',
    },
    context: {
      en: 'Arena Mall · IT Support',
      ar: 'أرينا مول · دعم تقنية المعلومات',
    },
    description: {
      en: 'Lowered repeat incidents through routine system health checks, proactive maintenance, and structured infrastructure oversight.',
      ar: 'خفض الأعطال المتكررة عبر الفحوصات الدورية لسلامة الأنظمة والصيانة الاستباقية ومتابعة البنية التحتية.',
    },
  },
  {
    id: 'security-awareness',
    title: {
      en: 'Stronger Staff Security Awareness',
      ar: 'تعزيز الوعي الأمني لدى الموظفين',
    },
    context: {
      en: 'Arena Mall · Access Security',
      ar: 'أرينا مول · أمن الصلاحيات',
    },
    description: {
      en: 'Improved internal security awareness to help prevent permission misuse while maintaining a strong professional relationship with management.',
      ar: 'تحسين مستوى الوعي الأمني لمنع إساءة استخدام الصلاحيات مع الحفاظ على علاقة مهنية قوية مع الإدارة.',
    },
  },
  {
    id: 'linkedin-community',
    title: {
      en: '11,421+ LinkedIn Followers',
      ar: 'أكثر من 11,421 متابعاً على لينكدإن',
    },
    context: {
      en: 'Professional Presence & Community',
      ar: 'الحضور المهني والمجتمعي',
    },
    description: {
      en: 'Built an engaged professional network alongside active volunteering with Domain.sy, Solaris Bildungsorganisation, and the Syrian AI Community (SAIC).',
      ar: 'بناء شبكة مهنية واسعة إلى جانب العمل التطوعي النشط مع Domain.sy وSolaris Bildungsorganisation والمجتمع السوري للذكاء الاصطناعي (SAIC).',
    },
  },
  {
    id: 'graduation-project',
    title: {
      en: 'Senior Cybersecurity Project Completed',
      ar: 'إنجاز مشروع التخرج في الأمن السيبراني',
    },
    context: {
      en: 'Al-Shahbaa Private University · Summer 2026',
      ar: 'جامعة الشهباء الخاصة · صيف 2026',
    },
    description: {
      en: 'Completed the university graduation project on AI-assisted Intrusion Detection & Prevention ahead of final coursework completion.',
      ar: 'إتمام مشروع التخرج الجامعي حول أنظمة كشف ومنع التسلل بمساعدة الذكاء الاصطناعي قبل استكمال الفصل الدراسي الأخير.',
    },
  },
];

export const UI_COPY = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      certifications: 'Certifications',
      contact: 'Contact',
    },
    controls: {
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      switchLanguage: 'AR',
      switchLanguageLabel: 'Switch language to Arabic',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      contactCta: 'Contact Me',
      copyEmail: 'Copy Email',
      copied: 'Email Copied',
      linkedinCta: 'LinkedIn',
      downloadCv: 'Download CV',
      cvNote: 'CV available on request',
      diagramTitle: 'Infrastructure & Career Architecture',
      diagramLayers: [
        { label: 'Foundations', value: 'Servers · Backups · Access Control' },
        { label: 'Connectivity', value: 'Multi-Site Support · MikroTik Monitoring' },
        { label: 'Security', value: 'Security Awareness · IDS Research' },
        { label: 'Next Direction', value: 'Cloud Computing · Smart AI Integration' },
      ],
    },
    sections: {
      aboutTitle: 'About',
      aboutSubtitle: 'Professional background, focus areas, and career direction.',
      experienceTitle: 'Experience',
      experienceSubtitle: 'Hands-on employment in IT administration, support, and infrastructure stability.',
      responsibilitiesLabel: 'Key responsibilities',
      outcomesLabel: 'Key outcomes',
      currentLabel: 'Current',
      skillsTitle: 'Technical Skills',
      skillsSubtitle: 'Organized by operational domain and ongoing professional development.',
      projectsTitle: 'Featured Project',
      projectsSubtitle: 'Academic cybersecurity work focused on network monitoring and intrusion detection.',
      focusAreasLabel: 'Core areas explored',
      slidesPending: 'Presentation Link — Coming Soon',
      githubPending: 'GitHub — Coming Soon',
      slidesHint: 'Google Slides link will be attached once shared publicly.',
      viewProjectNotes: 'View Project Summary',
      hideProjectNotes: 'Hide Project Summary',
      educationTitle: 'Education',
      certificationsTitle: 'Licenses & Certifications',
      certificationsSubtitle: 'Verified certificates and completed training programs.',
      filterAll: 'All',
      filterCyber: 'Cybersecurity',
      filterComm: 'English & Communication',
      issuedLabel: 'Issued',
      credentialIdLabel: 'Credential ID',
      copyId: 'Copy ID',
      copiedId: 'Copied',
      volunteeringTitle: 'Volunteering & Community',
      volunteeringSubtitle: 'Technical support, coordination, and community contribution roles.',
      achievementsTitle: 'Achievements & Highlights',
      achievementsSubtitle: 'Documented outcomes from professional work, academia, and community engagement.',
      contactTitle: 'Get in Touch',
      contactSubtitle: 'For professional inquiries regarding IT administration, infrastructure engineering, cybersecurity, and cloud-focused initiatives.',
      emailLabel: 'Email',
      locationLabel: 'Location',
      socialLabel: 'Professional Profiles',
      viewLinkedin: 'View LinkedIn Profile',
      requestCv: 'Request CV via Email',
      githubComingSoonNote: 'GitHub profile will be linked here when ready.',
    },
    footer: {
      copyright: 'Mahmoud Al Hussein',
      note: 'IT Administrator · Aleppo, Syria',
    },
  },
  ar: {
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    nav: {
      about: 'نبذة',
      experience: 'الخبرة',
      skills: 'المهارات',
      projects: 'المشاريع',
      certifications: 'الشهادات',
      contact: 'تواصل',
    },
    controls: {
      switchToLight: 'التبديل إلى الوضع الفاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
      switchLanguage: 'EN',
      switchLanguageLabel: 'تبديل اللغة إلى الإنجليزية',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      contactCta: 'تواصل معي',
      copyEmail: 'نسخ البريد الإلكتروني',
      copied: 'تم النسخ',
      linkedinCta: 'لينكدإن',
      downloadCv: 'تحميل السيرة الذاتية',
      cvNote: 'السيرة الذاتية متاحة عند الطلب',
      diagramTitle: 'بنية الخبرة والمسار المهني',
      diagramLayers: [
        { label: 'الأساسيات', value: 'الخوادم · النسخ الاحتياطي · أمن الصلاحيات' },
        { label: 'الاتصال', value: 'دعم المواقع المتعددة · مراقبة MikroTik' },
        { label: 'الأمن', value: 'الوعي الأمني · أبحاث أنظمة كشف التسلل' },
        { label: 'الاتجاه القادم', value: 'الحوسبة السحابية · تكامل الذكاء الاصطناعي' },
      ],
    },
    sections: {
      aboutTitle: 'نبذة عني',
      aboutSubtitle: 'الخلفية المهنية ومجالات التركيز والتوجه الوظيفي.',
      experienceTitle: 'الخبرات العملية',
      experienceSubtitle: 'خبرة عملية في إدارة تكنولوجيا المعلومات والدعم التقني واستقرار البنية التحتية.',
      responsibilitiesLabel: 'المسؤوليات الرئيسية',
      outcomesLabel: 'أبرز النتائج',
      currentLabel: 'حالي',
      skillsTitle: 'المهارات التقنية',
      skillsSubtitle: 'مرتبة حسب المجال العملي ومجالات التطوير المهني المستمر.',
      projectsTitle: 'المشروع المميز',
      projectsSubtitle: 'عمل أكاديمي في الأمن السيبراني يركز على مراقبة الشبكات وكشف التسلل.',
      focusAreasLabel: 'المحاور الأساسية للمشروع',
      slidesPending: 'رابط العرض التقديمي — قريباً',
      githubPending: 'GitHub — قريباً',
      slidesHint: 'سيُضاف رابط Google Slides عند تجهيزه للمشاركة العامة.',
      viewProjectNotes: 'عرض ملخص المشروع',
      hideProjectNotes: 'إخفاء ملخص المشروع',
      educationTitle: 'التعليم',
      certificationsTitle: 'التراخيص والشهادات',
      certificationsSubtitle: 'شهادات موثقة وبرامج تدريبية مكتملة.',
      filterAll: 'الكل',
      filterCyber: 'الأمن السيبراني',
      filterComm: 'اللغة والتواصل',
      issuedLabel: 'تاريخ الإصدار',
      credentialIdLabel: 'رقم الاعتماد',
      copyId: 'نسخ الرقم',
      copiedId: 'تم النسخ',
      volunteeringTitle: 'العمل التطوعي والمجتمعي',
      volunteeringSubtitle: 'أدوار الدعم التقني والتنسيق والمساهمة في المبادرات المجتمعية.',
      achievementsTitle: 'الإنجازات وأبرز المحطات',
      achievementsSubtitle: 'نتائج موثقة من الخبرة العملية والدراسة الأكاديمية والمشاركة المجتمعية.',
      contactTitle: 'للتواصل المهني',
      contactSubtitle: 'للتواصل والاستفسارات المهنية حول إدارة تكنولوجيا المعلومات وهندسة البنية التحتية والأمن السيبراني والمجالات السحابية.',
      emailLabel: 'البريد الإلكتروني',
      locationLabel: 'الموقع',
      socialLabel: 'الحسابات المهنية',
      viewLinkedin: 'زيارة حساب لينكدإن',
      requestCv: 'طلب السيرة الذاتية عبر البريد',
      githubComingSoonNote: 'سيتم ربط حساب GitHub هنا لاحقاً.',
    },
    footer: {
      copyright: 'محمود الحسين',
      note: 'مسؤول تكنولوجيا المعلومات · حلب، سوريا',
    },
  },
} as const;

import { Locale } from './config';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hello, I\'m',
      title: 'Full-Stack Developer',
      subtitle: 'Building modern web applications with passion and precision',
      cta: 'View My Work',
      contact: 'Get In Touch',
    },
    about: {
      title: 'About Me',
      description: 'I\'m a passionate full-stack developer with expertise in building modern web applications. I love creating elegant solutions to complex problems.',
    },
    projects: {
      title: 'Featured Projects',
      viewProject: 'View Project',
      viewCode: 'View Code',
      allProjects: 'View All Projects',
    },
    skills: {
      title: 'Skills & Technologies',
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Tools & Others',
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Have a project in mind? Let\'s work together!',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent successfully!',
      error: 'Failed to send message. Please try again.',
    },
    footer: {
      rights: 'All rights reserved',
      builtWith: 'Built with',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      projects: 'المشاريع',
      skills: 'المهارات',
      contact: 'تواصل',
    },
    hero: {
      greeting: 'مرحباً، أنا',
      title: 'مطور Full-Stack',
      subtitle: 'بناء تطبيقات ويب حديثة بشغف ودقة',
      cta: 'شاهد أعمالي',
      contact: 'تواصل معي',
    },
    about: {
      title: 'عني',
      description: 'أنا مطور Full-Stack شغوف بخبرة في بناء تطبيقات الويب الحديثة. أحب إنشاء حلول أنيقة للمشاكل المعقدة.',
    },
    projects: {
      title: 'المشاريع المميزة',
      viewProject: 'عرض المشروع',
      viewCode: 'عرض الكود',
      allProjects: 'عرض جميع المشاريع',
    },
    skills: {
      title: 'المهارات والتقنيات',
      frontend: 'الواجهة الأمامية',
      backend: 'الواجهة الخلفية',
      tools: 'الأدوات وأخرى',
    },
    contact: {
      title: 'تواصل معي',
      subtitle: 'لديك مشروع في ذهنك؟ لنعمل معاً!',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      message: 'الرسالة',
      send: 'إرسال الرسالة',
      sending: 'جاري الإرسال...',
      success: 'تم إرسال الرسالة بنجاح!',
      error: 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى.',
    },
    footer: {
      rights: 'جميع الحقوق محفوظة',
      builtWith: 'تم البناء باستخدام',
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.en;
}

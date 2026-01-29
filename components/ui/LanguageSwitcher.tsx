'use client';

import { useI18n } from '@/lib/i18n/context';
import { locales, localeNames } from '@/lib/i18n/config';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => setLocale(loc)}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
            locale === loc
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {localeNames[loc]}
        </button>
      ))}
    </div>
  );
}

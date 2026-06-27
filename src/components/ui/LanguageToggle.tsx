'use client';

import { useI18n } from '@/lib/i18n/context';

export default function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <button
      onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-border hover:border-accent text-sm font-semibold text-slate-300 hover:text-white transition-all duration-200 bg-surface-card hover:bg-surface-hover"
      title={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <span className="text-base leading-none">{lang === 'ar' ? '🇬🇧' : '🇴🇲'}</span>
      <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
    </button>
  );
}

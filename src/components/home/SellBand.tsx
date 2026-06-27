'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';

export default function SellBand() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-accent/10 to-transparent" />
      <div className="absolute end-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-surface-card to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              {t('sell.band.title')}
            </h2>
            <p className="text-slate-400 text-lg">{t('sell.band.subtitle')}</p>
          </div>
          <div className="flex-shrink-0">
            <Link href="/sell" className="btn-accent text-base px-8 py-4 shadow-2xl shadow-accent/20">
              {t('sell.band.cta')}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

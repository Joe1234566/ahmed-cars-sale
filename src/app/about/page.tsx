'use client';

import { useI18n } from '@/lib/i18n/context';

const INSTAGRAM = 'https://www.instagram.com/ahmed_cars_sale/';

export default function AboutPage() {
  const { t, lang } = useI18n();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="section-title">{t('about.title')}</h1>
        <div className="w-12 h-1 bg-accent rounded-full mx-auto mt-3" />
      </div>

      {/* Trust slogan */}
      <blockquote className="text-center text-2xl md:text-3xl font-bold text-white mb-14 bg-surface-card border border-surface-border rounded-2xl px-8 py-10 relative">
        <span className="absolute top-4 start-6 text-6xl text-accent/20 font-serif leading-none">«</span>
        {t('business.trust')}
        <span className="absolute bottom-4 end-6 text-6xl text-accent/20 font-serif leading-none">»</span>
      </blockquote>

      {/* Story */}
      <div className="prose max-w-none mb-16">
        {t('about.story').split('\n\n').map((para, i) => (
          <p key={i} className="text-slate-300 text-lg leading-relaxed mb-6">
            {para}
          </p>
        ))}
      </div>

      {/* Instagram social proof card */}
      <div className="card p-8 mb-12">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}>
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </div>
          <div className="text-center sm:text-start">
            <p className="text-white font-black text-4xl mb-1">1,000,000+</p>
            <p className="text-slate-400 text-lg">
              {lang === 'ar' ? 'متابع على إنستغرام' : 'Instagram followers'}
            </p>
            <p className="text-slate-500 text-sm mt-1">@ahmed_cars_sale</p>
          </div>
          <div className="sm:ms-auto">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent"
            >
              {t('about.instagram')}
            </a>
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center gap-3 justify-center text-slate-400">
        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {t('business.location')}
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import CarCard from '@/components/ui/CarCard';
import { getFeaturedCars } from '@/data/cars';

export default function LatestCars() {
  const { t } = useI18n();
  const featured = getFeaturedCars(6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <h2 className="section-title">{t('home.latestTitle')}</h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-2" />
        </div>
        <Link href="/inventory" className="btn-outline text-sm">
          {t('home.viewAll')}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}

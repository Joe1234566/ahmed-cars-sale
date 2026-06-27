'use client';

import { useI18n } from '@/lib/i18n/context';
import CarCard from '@/components/ui/CarCard';
import type { Car } from '@/types/car';

interface SimilarCarsProps {
  cars: Car[];
}

export default function SimilarCars({ cars }: SimilarCarsProps) {
  const { t } = useI18n();
  if (!cars.length) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="section-title mb-2">{t('car.similarCars')}</h2>
      <div className="w-12 h-1 bg-accent rounded-full mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}

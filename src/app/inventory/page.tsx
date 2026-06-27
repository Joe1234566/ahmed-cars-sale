'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import { cars } from '@/data/cars';
import CarCard from '@/components/ui/CarCard';
import FilterBar, { FilterState, defaultFilters } from '@/components/inventory/FilterBar';

export default function InventoryPage() {
  const { t, lang } = useI18n();
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const filtered = useMemo(() => {
    let result = [...cars];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (c) =>
          c.make.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          String(c.year).includes(q)
      );
    }
    if (filters.make) result = result.filter((c) => c.make === filters.make);
    if (filters.spec) result = result.filter((c) => c.spec === filters.spec);
    if (filters.transmission) result = result.filter((c) => c.transmission === filters.transmission);
    if (filters.fuel) result = result.filter((c) => c.fuel === filters.fuel);
    if (filters.bodyType) result = result.filter((c) => c.bodyType === filters.bodyType);
    if (filters.condition) result = result.filter((c) => c.condition === filters.condition);
    if (filters.minPrice) result = result.filter((c) => c.price >= Number(filters.minPrice));
    if (filters.maxPrice) result = result.filter((c) => c.price <= Number(filters.maxPrice));

    switch (filters.sort) {
      case 'priceLow':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'mileageLow':
        result.sort((a, b) => a.mileage - b.mileage);
        break;
      case 'yearNew':
        result.sort((a, b) => b.year - a.year);
        break;
      default:
        result.sort(
          (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
        );
    }

    return result;
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="section-title">{t('inventory.title')}</h1>
        <p className="section-subtitle mt-1">{t('inventory.subtitle')}</p>
        <div className="w-12 h-1 bg-accent rounded-full mt-3" />
      </div>

      <FilterBar filters={filters} onChange={setFilters} resultCount={filtered.length} />

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🚗</div>
          <h3 className="text-white text-2xl font-bold mb-2">{t('inventory.noResults')}</h3>
          <p className="text-slate-400 mb-8">{t('inventory.noResultsHint')}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setFilters(defaultFilters)}
              className="btn-outline"
            >
              {t('inventory.clearFilters')}
            </button>
            <Link href="/contact" className="btn-whatsapp">
              {t('inventory.contact')}
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}

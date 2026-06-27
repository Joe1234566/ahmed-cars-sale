'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n/context';
import { allMakes } from '@/data/cars';
import type { Spec, Transmission, Fuel, BodyType, Condition } from '@/types/car';

export interface FilterState {
  search: string;
  make: string;
  spec: Spec | '';
  transmission: Transmission | '';
  fuel: Fuel | '';
  bodyType: BodyType | '';
  condition: Condition | '';
  minPrice: string;
  maxPrice: string;
  sort: 'newest' | 'priceLow' | 'priceHigh' | 'mileageLow' | 'yearNew';
}

export const defaultFilters: FilterState = {
  search: '',
  make: '',
  spec: '',
  transmission: '',
  fuel: '',
  bodyType: '',
  condition: '',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
};

interface FilterBarProps {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  resultCount: number;
}

export default function FilterBar({ filters, onChange, resultCount }: FilterBarProps) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);

  const set = (key: keyof FilterState, value: string) =>
    onChange({ ...filters, [key]: value });

  const hasActiveFilters =
    filters.make || filters.spec || filters.transmission || filters.fuel ||
    filters.bodyType || filters.condition || filters.minPrice || filters.maxPrice;

  return (
    <div className="bg-surface-card border border-surface-border rounded-2xl p-5 mb-8">
      {/* Search + sort row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <svg
            className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder={t('filter.search')}
            value={filters.search}
            onChange={(e) => set('search', e.target.value)}
            className="input-field ps-9"
          />
        </div>

        <select
          value={filters.sort}
          onChange={(e) => set('sort', e.target.value)}
          className="select-field sm:w-52"
        >
          <option value="newest">{t('sort.newest')}</option>
          <option value="priceLow">{t('sort.priceLow')}</option>
          <option value="priceHigh">{t('sort.priceHigh')}</option>
          <option value="mileageLow">{t('sort.mileageLow')}</option>
          <option value="yearNew">{t('sort.yearNew')}</option>
        </select>

        <button
          onClick={() => setExpanded(!expanded)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
            expanded || hasActiveFilters
              ? 'border-accent text-accent bg-accent/10'
              : 'border-surface-border text-slate-400 hover:text-white hover:border-slate-500'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {expanded ? t('filter.hideFilters') : t('filter.moreFilters')}
          {hasActiveFilters && (
            <span className="bg-accent text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
              !
            </span>
          )}
        </button>
      </div>

      {/* Expanded filters */}
      {expanded && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-4 border-t border-surface-border animate-fade-in">
          {/* Make */}
          <select value={filters.make} onChange={(e) => set('make', e.target.value)} className="select-field">
            <option value="">{t('filter.allMakes')}</option>
            {allMakes.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>

          {/* Spec */}
          <select value={filters.spec} onChange={(e) => set('spec', e.target.value)} className="select-field">
            <option value="">{t('filter.allSpecs')}</option>
            <option value="gulf">{t('spec.gulf')}</option>
            <option value="oman_agency">{t('spec.oman_agency')}</option>
            <option value="imported">{t('spec.imported')}</option>
          </select>

          {/* Transmission */}
          <select value={filters.transmission} onChange={(e) => set('transmission', e.target.value)} className="select-field">
            <option value="">{t('filter.allTransmissions')}</option>
            <option value="automatic">{t('transmission.automatic')}</option>
            <option value="manual">{t('transmission.manual')}</option>
          </select>

          {/* Fuel */}
          <select value={filters.fuel} onChange={(e) => set('fuel', e.target.value)} className="select-field">
            <option value="">{t('filter.allFuels')}</option>
            <option value="petrol">{t('fuel.petrol')}</option>
            <option value="diesel">{t('fuel.diesel')}</option>
            <option value="hybrid">{t('fuel.hybrid')}</option>
            <option value="electric">{t('fuel.electric')}</option>
          </select>

          {/* Body type */}
          <select value={filters.bodyType} onChange={(e) => set('bodyType', e.target.value)} className="select-field">
            <option value="">{t('filter.allBodyTypes')}</option>
            <option value="sedan">{t('bodyType.sedan')}</option>
            <option value="suv">{t('bodyType.suv')}</option>
            <option value="pickup">{t('bodyType.pickup')}</option>
            <option value="coupe">{t('bodyType.coupe')}</option>
            <option value="hatchback">{t('bodyType.hatchback')}</option>
          </select>

          {/* Condition */}
          <select value={filters.condition} onChange={(e) => set('condition', e.target.value)} className="select-field">
            <option value="">{t('filter.allConditions')}</option>
            <option value="new">{t('car.new')}</option>
            <option value="used">{t('car.used')}</option>
          </select>

          {/* Min Price */}
          <input
            type="number"
            placeholder={t('filter.minPrice')}
            value={filters.minPrice}
            onChange={(e) => set('minPrice', e.target.value)}
            className="input-field"
            min={0}
          />

          {/* Max Price */}
          <input
            type="number"
            placeholder={t('filter.maxPrice')}
            value={filters.maxPrice}
            onChange={(e) => set('maxPrice', e.target.value)}
            className="input-field"
            min={0}
          />
        </div>
      )}

      {/* Results count + clear */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-surface-border">
        <p className="text-slate-400 text-sm">
          <span className="text-white font-bold">{resultCount}</span> {t('inventory.results')}
        </p>
        {hasActiveFilters && (
          <button
            onClick={() => onChange(defaultFilters)}
            className="text-sm text-accent hover:text-accent-light transition-colors font-semibold"
          >
            {t('inventory.clearFilters')}
          </button>
        )}
      </div>
    </div>
  );
}

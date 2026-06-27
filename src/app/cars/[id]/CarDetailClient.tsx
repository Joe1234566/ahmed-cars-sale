'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import { carWhatsappLink } from '@/lib/whatsapp';
import CarGallery from '@/components/car/CarGallery';
import SimilarCars from '@/components/car/SimilarCars';
import type { Car } from '@/types/car';

interface Props {
  car: Car;
  similar: Car[];
}

export default function CarDetailClient({ car, similar }: Props) {
  const { t, lang } = useI18n();

  const priceDisplay =
    lang === 'ar'
      ? `${car.price.toLocaleString('ar-SA')} ${t('car.currency')}`
      : `${t('car.currency')} ${car.price.toLocaleString()}`;

  const mileageDisplay = `${car.mileage.toLocaleString()} ${t(`car.mileage${car.mileageUnit === 'km' ? 'Km' : 'Mi'}`)}`;

  const specs = [
    { label: t('car.spec'), value: t(`spec.${car.spec}`) },
    { label: t('car.transmission'), value: t(`transmission.${car.transmission}`) },
    { label: t('car.fuel'), value: t(`fuel.${car.fuel}`) },
    { label: t('car.bodyType'), value: t(`bodyType.${car.bodyType}`) },
    { label: t('car.engine'), value: car.engine },
    { label: t('car.condition'), value: t(`car.${car.condition}`) },
    { label: t('car.mileage'), value: mileageDisplay },
    {
      label: t('car.exteriorColor'),
      value: lang === 'ar' ? car.exteriorColorAr : car.exteriorColor,
    },
    {
      label: t('car.interiorColor'),
      value: lang === 'ar' ? car.interiorColorAr : car.interiorColor,
    },
  ];

  const features = lang === 'ar' ? car.featuresAr : car.features;
  const description = lang === 'ar' ? car.descriptionAr : car.descriptionEn;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back link */}
        <Link
          href="/inventory"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6 text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={lang === 'ar' ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'} />
          </svg>
          {t('car.back')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <CarGallery images={car.images} alt={`${car.year} ${car.make} ${car.model}`} />
          </div>

          {/* Info panel */}
          <div className="flex flex-col">
            {/* Title + badges */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`spec-${car.spec}`}>{t(`spec.${car.spec}`)}</span>
                <span
                  className={`spec-badge ${
                    car.status === 'available'
                      ? 'bg-green-950/60 border-green-700/50 text-green-300'
                      : 'bg-red-950/60 border-red-700/50 text-red-300'
                  }`}
                >
                  {t(`car.${car.status}`)}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                {car.year} {car.make} {car.model}
              </h1>
            </div>

            {/* Price */}
            <div className="bg-surface-card border border-surface-border rounded-2xl p-5 mb-5">
              <p className="text-slate-400 text-sm mb-1">{t('car.price')}</p>
              <p className="text-accent text-4xl font-black">{priceDisplay}</p>
              {car.negotiable && (
                <p className="text-slate-400 text-sm mt-1">{t('car.negotiable')}</p>
              )}
            </div>

            {/* WhatsApp CTA */}
            {car.status === 'available' && (
              <a
                href={carWhatsappLink(car, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center text-lg py-4 mb-6"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                {t('car.whatsapp')}
              </a>
            )}

            {/* Description */}
            {description && (
              <div className="mb-6">
                <h2 className="text-white font-bold text-lg mb-2">{t('car.description')}</h2>
                <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
              </div>
            )}

            {/* Features */}
            {features.length > 0 && (
              <div>
                <h2 className="text-white font-bold text-lg mb-3">{t('car.features')}</h2>
                <div className="flex flex-wrap gap-2">
                  {features.map((f) => (
                    <span
                      key={f}
                      className="bg-surface-hover border border-surface-border text-slate-300 text-xs font-medium px-3 py-1.5 rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full Specs Table */}
        <div className="mt-12">
          <h2 className="section-title mb-2">{t('car.specs')}</h2>
          <div className="w-12 h-1 bg-accent rounded-full mb-6" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {specs.map((s) => (
              <div
                key={s.label}
                className="bg-surface-card border border-surface-border rounded-xl p-4 flex justify-between items-center"
              >
                <span className="text-slate-400 text-sm">{s.label}</span>
                <span className="text-white font-semibold text-sm">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Similar cars */}
      <SimilarCars cars={similar} />
    </>
  );
}

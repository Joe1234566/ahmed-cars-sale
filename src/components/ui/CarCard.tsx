'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n/context';
import { carWhatsappLink } from '@/lib/whatsapp';
import type { Car } from '@/types/car';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const { t, lang } = useI18n();

  const priceDisplay =
    lang === 'ar'
      ? `${car.price.toLocaleString('ar-SA')} ${t('car.currency')}`
      : `${t('car.currency')} ${car.price.toLocaleString()}`;

  const mileageDisplay = `${car.mileage.toLocaleString()} ${t(`car.mileage${car.mileageUnit === 'km' ? 'Km' : 'Mi'}`)}`;

  return (
    <div className="card group flex flex-col h-full">
      {/* Image */}
      <Link href={`/cars/${car.id}`} className="relative block overflow-hidden aspect-[16/10]">
        <Image
          src={car.images[0]}
          alt={`${car.year} ${car.make} ${car.model}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Sold overlay */}
        {car.status === 'sold' && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-black text-2xl border-4 border-white px-4 py-1 rotate-[-15deg] opacity-90">
              {t('car.sold')}
            </span>
          </div>
        )}

        {/* Spec badge */}
        <div className="absolute top-2 start-2">
          <span className={`spec-${car.spec}`}>{t(`spec.${car.spec}`)}</span>
        </div>

        {/* Condition badge */}
        {car.condition === 'new' && (
          <div className="absolute top-2 end-2">
            <span className="spec-badge bg-accent/20 border-accent/50 text-accent">
              {t('car.new')}
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Title */}
        <Link href={`/cars/${car.id}`}>
          <h3 className="text-white font-bold text-lg hover:text-accent transition-colors leading-tight mb-1">
            {car.year} {car.make} {car.model}
          </h3>
        </Link>

        {/* Quick specs row */}
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-3 flex-wrap">
          <span className="flex items-center gap-1">
            <RoadIcon />
            {mileageDisplay}
          </span>
          <span className="flex items-center gap-1">
            <GearIcon />
            {t(`transmission.${car.transmission}`)}
          </span>
          <span className="flex items-center gap-1">
            <FuelIcon />
            {t(`fuel.${car.fuel}`)}
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto pt-3 border-t border-surface-border flex items-center justify-between">
          <div>
            <p className="text-accent font-black text-xl">{priceDisplay}</p>
            {car.negotiable && (
              <p className="text-slate-400 text-xs mt-0.5">{t('car.negotiable')}</p>
            )}
          </div>

          {car.status === 'available' && (
            <a
              href={carWhatsappLink(car, lang)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-lg text-white transition-all"
              style={{ backgroundColor: '#25d366' }}
              aria-label={t('car.whatsapp')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function RoadIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function FuelIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

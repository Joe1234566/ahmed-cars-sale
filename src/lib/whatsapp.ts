import type { Car } from '@/types/car';

const WHATSAPP_NUMBER = '96893222263';
const BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function whatsappLink(message?: string): string {
  if (!message) return BASE_URL;
  return `${BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function carWhatsappLink(car: Car, lang: 'ar' | 'en' = 'ar'): string {
  const priceStr =
    lang === 'ar'
      ? `${car.price.toLocaleString('ar-SA')} ر.ع`
      : `OMR ${car.price.toLocaleString()}`;

  const message =
    lang === 'ar'
      ? `مرحبا، أنا مهتم بسيارة ${car.make} ${car.model} ${car.year} المعروضة بسعر ${priceStr}. هل هي لا تزال متاحة؟`
      : `Hi, I'm interested in the ${car.year} ${car.make} ${car.model} listed at ${priceStr}. Is it still available?`;

  return whatsappLink(message);
}

export function sellCarWhatsappLink(fields: {
  name: string;
  phone: string;
  makeModel: string;
  year: string;
  mileage: string;
  condition: string;
  notes: string;
}): string {
  const message = `مرحبا، أريد بيع سيارتي:\n
الاسم: ${fields.name}
الهاتف: ${fields.phone}
السيارة: ${fields.makeModel} ${fields.year}
المسافة المقطوعة: ${fields.mileage}
الحالة: ${fields.condition}
${fields.notes ? `ملاحظات: ${fields.notes}` : ''}`.trim();

  return whatsappLink(message);
}

export function generalWhatsappLink(lang: 'ar' | 'en' = 'ar'): string {
  const message =
    lang === 'ar'
      ? 'مرحبا، أود الاستفسار عن سياراتكم المتاحة.'
      : 'Hi, I would like to inquire about your available cars.';
  return whatsappLink(message);
}

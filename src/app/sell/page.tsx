'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n/context';
import { sellCarWhatsappLink } from '@/lib/whatsapp';

const steps = [
  { titleKey: 'sell.process.step1.title', descKey: 'sell.process.step1.desc' },
  { titleKey: 'sell.process.step2.title', descKey: 'sell.process.step2.desc' },
  { titleKey: 'sell.process.step3.title', descKey: 'sell.process.step3.desc' },
];

export default function SellPage() {
  const { t } = useI18n();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    makeModel: '',
    year: '',
    mileage: '',
    condition: '',
    notes: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(sellCarWhatsappLink(form), '_blank');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="section-title">{t('sell.title')}</h1>
        <p className="section-subtitle mt-2">{t('sell.subtitle')}</p>
        <div className="w-12 h-1 bg-accent rounded-full mx-auto mt-4" />
      </div>

      {/* Process steps */}
      <div className="mb-16">
        <h2 className="text-xl font-bold text-white mb-8 text-center">{t('sell.process.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative card p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/30 text-accent font-black text-xl flex items-center justify-center mx-auto mb-4">
                {i + 1}
              </div>
              <h3 className="text-white font-bold mb-2">{t(step.titleKey)}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{t(step.descKey)}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -end-3 w-6 h-0.5 bg-accent/40" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="card p-8">
        <h2 className="text-2xl font-bold text-white mb-6">{t('sell.form.title')}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.name')}</label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={t('sell.form.namePlaceholder')}
              className="input-field"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.phone')}</label>
            <input
              name="phone"
              required
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder={t('sell.form.phonePlaceholder')}
              className="input-field"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.makeModel')}</label>
            <input
              name="makeModel"
              required
              value={form.makeModel}
              onChange={handleChange}
              placeholder={t('sell.form.makeModelPlaceholder')}
              className="input-field"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.year')}</label>
            <input
              name="year"
              required
              type="number"
              min={1990}
              max={2026}
              value={form.year}
              onChange={handleChange}
              placeholder="2020"
              className="input-field"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.mileage')}</label>
            <input
              name="mileage"
              required
              value={form.mileage}
              onChange={handleChange}
              placeholder="50,000 km"
              className="input-field"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.condition')}</label>
            <select name="condition" required value={form.condition} onChange={handleChange} className="select-field">
              <option value="">—</option>
              <option value={t('sell.form.conditionExcellent')}>{t('sell.form.conditionExcellent')}</option>
              <option value={t('sell.form.conditionGood')}>{t('sell.form.conditionGood')}</option>
              <option value={t('sell.form.conditionFair')}>{t('sell.form.conditionFair')}</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-slate-400 text-sm font-medium">{t('sell.form.notes')}</label>
            <textarea
              name="notes"
              rows={4}
              value={form.notes}
              onChange={handleChange}
              placeholder={t('sell.form.notesPlaceholder')}
              className="input-field resize-none"
            />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className="btn-whatsapp w-full justify-center text-lg py-4">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              {t('sell.form.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

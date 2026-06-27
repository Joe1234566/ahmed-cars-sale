'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n/context';
import { generalWhatsappLink } from '@/lib/whatsapp';

const INSTAGRAM = 'https://www.instagram.com/ahmed_cars_sale/';
const SNAPCHAT = 'https://www.snapchat.com/add/ahmedalsubhi25';
const PHONE = '+96893222263';

export default function Footer() {
  const { t, lang } = useI18n();

  return (
    <footer className="bg-surface-card border-t border-surface-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <span className="text-white font-black text-xl">أ</span>
              </div>
              <div>
                <p className="text-white font-bold">{t('business.name')}</p>
                <p className="text-accent text-xs">{t('business.location')}</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed italic">
              «{t('business.trust')}»
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest text-accent">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              {[
                { href: '/', label: t('nav.home') },
                { href: '/inventory', label: t('nav.inventory') },
                { href: '/sell', label: t('nav.sell') },
                { href: '/about', label: t('nav.about') },
                { href: '/contact', label: t('nav.contact') },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest text-accent">
              {t('nav.contact')}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={generalWhatsappLink(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-[#25d366] transition-colors"
                >
                  <WhatsAppIcon />
                  +968 9322 2263
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <PhoneIcon />
                  +968 9322 2263
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-pink-400 transition-colors"
                >
                  <InstagramIcon />
                  @ahmed_cars_sale
                </a>
              </li>
              <li>
                <a
                  href={SNAPCHAT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-yellow-400 transition-colors"
                >
                  <SnapchatIcon />
                  @ahmedalsubhi25
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-border mt-10 pt-6 text-center text-slate-500 text-xs">
          {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function SnapchatIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.065.001C9.116.001 6.705.868 5.018 2.447 3.07 4.272 2.138 6.962 2.138 9.4v1.738c0 .205-.053.407-.154.586l-1.073 1.895a.878.878 0 00.375 1.195l.095.044c.524.226 1.046.43 1.559.594a.385.385 0 01.265.311c.058.383.092.674.118.883.062.499.394.861.884.887.296.015.585-.073.977-.237.483-.203.971-.31 1.424-.31.378 0 .755.068 1.115.2.584.213 1.115.553 1.748 1.035.942.715 2.017 1.079 3.099 1.079 1.083 0 2.159-.364 3.101-1.079.633-.482 1.165-.822 1.748-1.035.361-.132.737-.2 1.116-.2.453 0 .94.107 1.424.31.392.165.68.252.976.237.49-.026.823-.388.884-.887.026-.209.06-.5.118-.883a.385.385 0 01.265-.311c.514-.164 1.035-.368 1.559-.594l.095-.044a.878.878 0 00.375-1.195l-1.073-1.895a1.116 1.116 0 01-.154-.586V9.4c0-2.438-.931-5.128-2.879-6.953C17.36.868 14.95.001 12.065.001z" />
    </svg>
  );
}

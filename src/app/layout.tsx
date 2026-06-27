import type { Metadata } from 'next';
import './globals.css';
import { I18nProvider } from '@/lib/i18n/context';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloatButton from '@/components/ui/WhatsAppButton';

export const metadata: Metadata = {
  title: 'معرض أحمد الصبحي للسيارات | Ahmed Al-Subhi Cars',
  description:
    'أحدث السيارات بأفضل الأسعار في السوق — مسقط، سلطنة عُمان. The latest cars at the best prices in the market — Muscat, Oman.',
  keywords: 'سيارات مسقط, سيارات للبيع عُمان, معرض سيارات, Ahmed Al-Subhi Cars, cars Muscat Oman',
  authors: [{ name: 'Ahmed Al-Subhi Cars' }],
  openGraph: {
    title: 'معرض أحمد الصبحي للسيارات',
    description: 'أحدث السيارات بأفضل الأسعار في السوق — مسقط، سلطنة عُمان',
    type: 'website',
    locale: 'ar_OM',
    siteName: 'معرض أحمد الصبحي للسيارات',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'معرض أحمد الصبحي للسيارات',
    description: 'أحدث السيارات بأفضل الأسعار في السوق',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-cairo antialiased bg-surface text-slate-100 min-h-screen flex flex-col">
        <I18nProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatButton />
        </I18nProvider>
      </body>
    </html>
  );
}

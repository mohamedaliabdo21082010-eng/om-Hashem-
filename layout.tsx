import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import '@fontsource-variable/cairo/wght.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/latin-400.css';
import '@fontsource/ibm-plex-sans-arabic/latin-500.css';
import '@fontsource/ibm-plex-sans-arabic/latin-600.css';
import '@/styles/index.css';

import { restaurant } from '@/config/restaurant';
import { getDictionary } from '@/i18n/dictionaries';
import { isLocale, localeMeta, locales, type Locale } from '@/i18n/config';
import { ToastProvider } from '@/providers/ToastProvider';
import { CartProvider } from '@/providers/CartProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { CartDrawer } from '@/components/cart/CartDrawer';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const name = restaurant.name[locale];
  return {
    title: { default: name, template: `%s | ${name}` },
    description: getDictionary(locale)('footer.summary'),
  };
}

export const viewport: Viewport = {
  themeColor: '#181412',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDictionary(locale);

  return (
    <html lang={localeMeta[locale].htmlLang} dir={localeMeta[locale].dir}>
      <body>
        <a className="skip-link" href="#main">{t('nav.skip')}</a>
        <ToastProvider dismissLabel={t('ui.dismiss')}>
          <CartProvider locale={locale}>
            <div className="shell">
              <Header locale={locale} />
              <main id="main">{children}</main>
              <Footer locale={locale} />
            </div>
            <BackToTop locale={locale} />
            <CartDrawer locale={locale} />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

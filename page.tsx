import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/ui/Button';
import { ArchMark } from '@/components/ui/Wordmark';
import { mainNav } from '@/config/navigation';
import { getDictionary } from '@/i18n/dictionaries';
import { isLocale } from '@/i18n/config';
import { localePath } from '@/lib/paths';

/**
 * TEMPORARY (Phase 1): routes whose real pages arrive in later phases render
 * this clearly-labelled page instead of a broken link. Each is replaced by
 * its own page.tsx (menu → Phase 2, offers/about/contact → Phase 4).
 */
const pending = mainNav.filter((n) => n.path !== '');

export const dynamicParams = false;

export function generateStaticParams() {
  return pending.map((n) => ({ rest: [n.key] }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; rest: string[] }> }): Promise<Metadata> {
  const { locale, rest } = await params;
  const item = pending.find((n) => n.key === rest[0]);
  if (!isLocale(locale) || !item) return {};
  return { title: getDictionary(locale)(item.label), robots: { index: false } };
}

export default async function PendingPage({ params }: { params: Promise<{ locale: string; rest: string[] }> }) {
  const { locale, rest } = await params;
  const item = pending.find((n) => n.key === rest[0]);
  if (!isLocale(locale) || !item || rest.length !== 1) notFound();
  const t = getDictionary(locale);

  return (
    <section className="container pending">
      <ArchMark className="pending__arch" />
      <h1>{t(item.label)}</h1>
      <h2 className="pending__sub">{t('phase.title')}</h2>
      <p>{t('phase.body')}</p>
      <ButtonLink href={localePath(locale, '')} variant="ghost-dark">{t('phase.home')}</ButtonLink>
    </section>
  );
}

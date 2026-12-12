import Link from 'next/link';
import { defaultLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export default function NotFound() {
  const t = getDictionary(defaultLocale);
  return (
    <section className="container pending">
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.body')}</p>
      <Link href={`/${defaultLocale}`} className="btn btn--gold btn--md">{t('phase.home')}</Link>
    </section>
  );
}

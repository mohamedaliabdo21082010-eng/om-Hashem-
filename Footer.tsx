import Link from 'next/link';
import { links, restaurant } from '@/config/restaurant';
import { mainNav } from '@/config/navigation';
import { ClockIcon, PhoneIcon, PinIcon, WhatsappIcon } from '@/components/ui/Icon';
import { Wordmark } from '@/components/ui/Wordmark';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { localePath } from '@/lib/paths';

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();
  const hoursText = locale === 'ar'
    ? `من ${restaurant.hours.from} إلى ${restaurant.hours.to}`
    : `${restaurant.hours.from} to ${restaurant.hours.to}`;
  const social = Object.entries(restaurant.social).filter(([, url]) => Boolean(url)) as [string, string][];

  return (
    <footer className="ftr">
      <div className="container ftr__grid">
        <div className="ftr__brand">
          <Link href={localePath(locale, '')} aria-label="ام هاشم / Om Hashem">
            <Wordmark locale={locale} size="lg" />
          </Link>
          <p>{t('footer.summary')}</p>
        </div>

        <nav aria-labelledby="ftr-pages">
          <h2 id="ftr-pages" className="ftr__title">{t('footer.pages')}</h2>
          <ul className="ftr__list">
            {mainNav.map((item) => (
              <li key={item.key}>
                <Link href={localePath(locale, item.path)} className="ftr__link">{t(item.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="ftr__title">{t('footer.contact')}</h2>
          <ul className="ftr__list">
            <li>
              <a href={links.tel} className="ftr__link ftr__link--icon">
                <PhoneIcon size={18} />
                <span>{t('footer.call')}: <bdi className="ltr-nums">{restaurant.phoneDisplay}</bdi></span>
              </a>
            </li>
            <li>
              <a href={links.whatsapp} className="ftr__link ftr__link--icon" target="_blank" rel="noopener noreferrer">
                <WhatsappIcon size={18} />
                <span>{t('footer.whatsapp')}: <bdi className="ltr-nums">{restaurant.phoneDisplay}</bdi></span>
              </a>
            </li>
            <li>
              <a href={links.maps} className="ftr__link ftr__link--icon" target="_blank" rel="noopener noreferrer">
                <PinIcon size={18} />
                <span>{t('footer.maps')}</span>
              </a>
            </li>
            {restaurant.address && <li className="ftr__text">{restaurant.address[locale]}</li>}
            {social.map(([name, url]) => (
              <li key={name}>
                <a href={url} className="ftr__link" target="_blank" rel="noopener noreferrer">{name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="ftr__title">{t('footer.hours')}</h2>
          <p className="ftr__hours">
            <ClockIcon size={18} />
            <span><bdi className="ltr-nums">{hoursText}</bdi></span>
          </p>
          {!restaurant.hours.confirmed && <p className="ftr__note">{t('footer.hoursUnconfirmed')}</p>}
        </div>
      </div>

      <div className="container ftr__bottom">
        <p>© {year} {restaurant.name[locale]}. {t('footer.rights')}.</p>
      </div>
    </footer>
  );
}

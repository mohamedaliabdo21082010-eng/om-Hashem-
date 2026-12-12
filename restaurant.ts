/**
 * Restaurant configuration — single source of truth for business details.
 *
 * RULE: only values supplied by the owner live here. Anything not yet
 * provided is `null` and the UI hides it instead of inventing it.
 * Later (Phase 5) these values become editable from the admin dashboard
 * and are served from the database; this file stays as the seed/fallback.
 */

export const restaurant = {
  name: { ar: 'ام هاشم', en: 'Om Hashem' },

  /** Local format as supplied by the owner. */
  phoneDisplay: '01060808085',
  /** International format used for tel: and wa.me links. */
  phoneInternational: '201060808085',
  whatsappInternational: '201060808085',

  mapsUrl: 'https://maps.app.goo.gl/yh4nLdw3rUV1nLmG7',

  hours: {
    /** Exactly as supplied. AM/PM and open days are NOT confirmed yet. */
    raw: '1:00 to 10:00',
    from: '1:00',
    to: '10:00',
    confirmed: false,
  },

  /** Not provided yet — UI hides these when null. */
  address: null as null | { ar: string; en: string },
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
  },

  currency: { code: 'EGP', symbol: { ar: 'ج.م', en: 'EGP' } },
} as const;

export const links = {
  tel: `tel:+${restaurant.phoneInternational}`,
  whatsapp: `https://wa.me/${restaurant.whatsappInternational}`,
  maps: restaurant.mapsUrl,
} as const;

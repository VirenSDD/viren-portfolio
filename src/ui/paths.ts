import type { Locale } from '@domain/locale';

export const homePath = (locale: Locale): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return locale === 'es' ? `${base}/` : `${base}/${locale}/`;
};

export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es');

import type { Locale } from '@domain/locale';

/** Ruta de la página de cada idioma, respetando el `base` configurado en Astro. */
export const homePath = (locale: Locale): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return locale === 'es' ? `${base}/` : `${base}/${locale}/`;
};

export const otherLocale = (locale: Locale): Locale => (locale === 'es' ? 'en' : 'es');

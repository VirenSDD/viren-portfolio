export const LOCALES = ['es', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export type Localized<T = string> = Readonly<Record<Locale, T>>;

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

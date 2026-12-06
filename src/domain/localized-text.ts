import type { Locale } from './locale';

export type Localized<T> = Readonly<Record<Locale, T>>;

export type LocalizedText = Localized<string>;

export type LocalizedTextList = Localized<readonly string[]>;

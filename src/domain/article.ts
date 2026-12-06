import type { Link } from './link';
import type { Locale } from './locale';
import type { LocalizedText } from './localized-text';
import type { YearMonth } from './year-month';

export interface Article {
  readonly title: string;
  readonly language: Locale;
  readonly publishedIn: LocalizedText;
  readonly date: YearMonth;
  readonly url: string;
  readonly summary: LocalizedText;
  readonly links: readonly Link[];
}

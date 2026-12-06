import type { LocalizedText } from './localized-text';
import type { YearMonth } from './year-month';

export interface Education {
  readonly institution: string;
  readonly degree: LocalizedText;
  readonly start: YearMonth;
  readonly end: YearMonth;
}

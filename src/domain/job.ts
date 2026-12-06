import type { LocalizedText, LocalizedTextList } from './localized-text';
import type { YearMonth } from './year-month';

export interface Job {
  readonly company: string;
  readonly companyUrl?: string;
  readonly role: LocalizedText;
  readonly location: string;
  readonly start: YearMonth;
  readonly end?: YearMonth;
  readonly highlights: LocalizedTextList;
  readonly stack: readonly string[];
}

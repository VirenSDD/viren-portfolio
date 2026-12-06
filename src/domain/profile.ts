import type { LocalizedText, LocalizedTextList } from './localized-text';
import type { YearMonth } from './year-month';

export interface Profile {
  readonly name: string;
  readonly fullName: string;
  readonly role: LocalizedText;
  readonly location: string;
  readonly careerStart: YearMonth;
  readonly summary: LocalizedTextList;
}

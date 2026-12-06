import type { LocalizedText } from './localized-text';

export interface Link {
  readonly label: LocalizedText;
  readonly url: string;
}

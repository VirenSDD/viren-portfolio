import type { LocalizedText, LocalizedTextList } from './localized-text';
import type { Project } from './project';

export interface Thesis {
  readonly title: LocalizedText;
  readonly year: number;
  readonly advisors: readonly string[];
  readonly abstract: LocalizedText;
  readonly keywords: LocalizedTextList;
  readonly repositoryUrl: string;
  readonly parts: readonly Project[];
}

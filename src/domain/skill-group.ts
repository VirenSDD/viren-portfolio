import type { LocalizedText } from './localized-text';

export interface SkillGroup {
  readonly name: LocalizedText;
  readonly skills: readonly string[];
}

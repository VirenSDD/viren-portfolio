import type { Link } from './link';
import type { LocalizedText } from './localized-text';

export interface Project {
  readonly name: string;
  readonly description: LocalizedText;
  readonly stack: readonly string[];
  readonly links: readonly Link[];
}

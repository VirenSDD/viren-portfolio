import type { Locale, Localized } from './locale';
import type { YearMonth } from './year-month';


export interface Link {
  readonly label: Localized;
  readonly url: string;
}

export interface Profile {
  readonly name: string;
  readonly fullName: string;
  readonly role: Localized;
  readonly location: string;
  readonly careerStart: YearMonth;
  readonly summary: Localized<readonly string[]>;
}

export interface Job {
  readonly company: string;
  readonly companyUrl?: string;
  readonly role: Localized;
  readonly location: string;
  readonly start: YearMonth;
  readonly end?: YearMonth;
  readonly highlights: Localized<readonly string[]>;
  readonly stack: readonly string[];
}

export interface SkillGroup {
  readonly name: Localized;
  readonly skills: readonly string[];
}

export interface Project {
  readonly name: string;
  readonly description: Localized;
  readonly stack: readonly string[];
  readonly links: readonly Link[];
}

export interface Thesis {
  readonly title: Localized;
  readonly year: number;
  readonly advisors: readonly string[];
  readonly abstract: Localized;
  readonly keywords: Localized<readonly string[]>;
  readonly repositoryUrl: string;
  readonly parts: readonly Project[];
}

export interface Article {
  readonly title: string;
  readonly language: Locale;
  readonly publishedIn: Localized;
  readonly date: YearMonth;
  readonly url: string;
  readonly summary: Localized;
  readonly links: readonly Link[];
}

export interface Education {
  readonly institution: string;
  readonly degree: Localized;
  readonly start: YearMonth;
  readonly end: YearMonth;
}

export interface Contact {
  readonly links: readonly Link[];
}

export interface Portfolio {
  readonly profile: Profile;
  readonly jobs: readonly Job[];
  readonly skills: readonly SkillGroup[];
  readonly articles: readonly Article[];
  readonly thesis: Thesis;
  readonly projects: readonly Project[];
  readonly education: readonly Education[];
  readonly contact: Contact;
}

import { yearsOfExperience } from '@domain/experience';
import type { Locale } from '@domain/locale';
import type { Link, Project } from '@domain/portfolio';
import type { YearMonth } from '@domain/year-month';
import type { PortfolioRepository } from './portfolio-repository';

/**
 * Vista del portfolio en un idioma: solo cadenas y números listos para pintar.
 * La interfaz no conoce `Localized`, ni fechas, ni reglas de negocio.
 */
export interface LinkView {
  readonly label: string;
  readonly url: string;
}

export interface ProjectView {
  readonly name: string;
  readonly description: string;
  readonly stack: readonly string[];
  readonly links: readonly LinkView[];
}

export interface PortfolioView {
  readonly locale: Locale;
  readonly profile: {
    readonly name: string;
    readonly fullName: string;
    readonly role: string;
    readonly location: string;
    readonly yearsOfExperience: number;
    readonly summary: readonly string[];
  };
  readonly jobs: readonly {
    readonly company: string;
    readonly companyUrl: string | undefined;
    readonly role: string;
    readonly location: string;
    readonly period: string;
    readonly startYear: number;
    readonly isCurrent: boolean;
    readonly highlights: readonly string[];
    readonly stack: readonly string[];
  }[];
  readonly skills: readonly { readonly name: string; readonly skills: readonly string[] }[];
  readonly articles: readonly {
    readonly title: string;
    readonly lang: Locale;
    readonly isInOtherLanguage: boolean;
    readonly publishedIn: string;
    readonly date: string;
    readonly url: string;
    readonly summary: string;
    readonly links: readonly LinkView[];
  }[];
  readonly thesis: {
    readonly title: string;
    readonly year: number;
    readonly advisors: readonly string[];
    readonly abstract: string;
    readonly keywords: readonly string[];
    readonly repositoryUrl: string;
    readonly parts: readonly ProjectView[];
  };
  readonly projects: readonly ProjectView[];
  readonly education: readonly {
    readonly institution: string;
    readonly degree: string;
    readonly period: string;
    readonly isOngoing: boolean;
  }[];
  readonly contact: { readonly links: readonly LinkView[] };
}

const PRESENT: Record<Locale, string> = { es: 'actualidad', en: 'present' };

const formatYearMonth = (value: YearMonth, locale: Locale): string =>
  new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(value.year, value.month - 1, 1)))
    .replace('.', '');

const formatPeriod = (start: YearMonth, end: YearMonth | undefined, locale: Locale): string =>
  `${formatYearMonth(start, locale)} — ${end ? formatYearMonth(end, locale) : PRESENT[locale]}`;

const isAfter = (a: YearMonth, today: Date): boolean =>
  a.year > today.getFullYear() || (a.year === today.getFullYear() && a.month > today.getMonth() + 1);

export const getPortfolio = (
  repository: PortfolioRepository,
  locale: Locale,
  today: Date = new Date(),
): PortfolioView => {
  const { profile, jobs, skills, articles, thesis, projects, education, contact } = repository.get();

  const link = (l: Link): LinkView => ({ label: l.label[locale], url: l.url });
  const project = (p: Project): ProjectView => ({
    name: p.name,
    description: p.description[locale],
    stack: p.stack,
    links: p.links.map(link),
  });

  return {
    locale,
    profile: {
      name: profile.name,
      fullName: profile.fullName,
      role: profile.role[locale],
      location: profile.location,
      yearsOfExperience: yearsOfExperience(profile.careerStart, today),
      summary: profile.summary[locale],
    },
    jobs: jobs.map((job) => ({
      company: job.company,
      companyUrl: job.companyUrl,
      role: job.role[locale],
      location: job.location,
      period: formatPeriod(job.start, job.end, locale),
      startYear: job.start.year,
      isCurrent: job.end === undefined,
      highlights: job.highlights[locale],
      stack: job.stack,
    })),
    skills: skills.map((group) => ({ name: group.name[locale], skills: group.skills })),
    articles: [...articles]
      .sort((a, b) => b.date.year - a.date.year || b.date.month - a.date.month)
      .map((article) => ({
        title: article.title,
        lang: article.language,
        isInOtherLanguage: article.language !== locale,
        publishedIn: article.publishedIn[locale],
        date: formatYearMonth(article.date, locale),
        url: article.url,
        summary: article.summary[locale],
        links: article.links.map(link),
      })),
    thesis: {
      title: thesis.title[locale],
      year: thesis.year,
      advisors: thesis.advisors,
      abstract: thesis.abstract[locale],
      keywords: thesis.keywords[locale],
      repositoryUrl: thesis.repositoryUrl,
      parts: thesis.parts.map(project),
    },
    projects: projects.map(project),
    education: education.map((item) => ({
      institution: item.institution,
      degree: item.degree[locale],
      period: formatPeriod(item.start, item.end, locale),
      isOngoing: isAfter(item.end, today),
    })),
    contact: { links: contact.links.map(link) },
  };
};

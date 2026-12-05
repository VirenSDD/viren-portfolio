import { describe, expect, it } from 'vitest';
import { getPortfolio } from '@application/get-portfolio';
import { StaticPortfolioRepository } from '@infrastructure/content/static-portfolio-repository';
import { LOCALES } from '@domain/locale';

const repository = new StaticPortfolioRepository();
const today = new Date(2026, 11, 5);

describe('getPortfolio', () => {
  it('calcula los años de experiencia desde el primer empleo', () => {
    expect(getPortfolio(repository, 'es', today).profile.yearsOfExperience).toBe(4);
  });

  it('resuelve los textos al idioma pedido', () => {
    expect(getPortfolio(repository, 'es', today).profile.role).toBe('Ingeniero de Software');
    expect(getPortfolio(repository, 'en', today).profile.role).toBe('Software Engineer');
  });

  it('marca el puesto actual y formatea su periodo', () => {
    const [job] = getPortfolio(repository, 'es', today).jobs;
    expect(job?.isCurrent).toBe(true);
    expect(job?.period).toMatch(/2022 — actualidad$/);
  });

  it('marca como en curso la formación que aún no ha terminado', () => {
    const education = getPortfolio(repository, 'en', today).education;
    expect(education.map((e) => e.isOngoing)).toEqual([true, false]);
  });

  it.each(LOCALES)('no deja textos vacíos en "%s"', (locale) => {
    const view = getPortfolio(repository, locale, today);
    const texts = [
      view.profile.role,
      ...view.profile.summary,
      ...view.jobs.flatMap((j) => [j.role, ...j.highlights]),
      view.thesis.title,
      view.thesis.abstract,
      ...view.projects.map((p) => p.description),
    ];
    expect(texts.every((t) => t.trim().length > 0)).toBe(true);
  });
});

describe('artículos', () => {
  it('se ordenan del más reciente al más antiguo', () => {
    const [first, second] = getPortfolio(repository, 'es', today).articles;
    expect(first?.url).toContain('fcm-to-sns');
    expect(second?.url).toContain('testing');
  });

  it('marcan cuándo están en otro idioma que la página', () => {
    expect(getPortfolio(repository, 'es', today).articles.every((a) => a.isInOtherLanguage)).toBe(true);
    expect(getPortfolio(repository, 'en', today).articles.some((a) => a.isInOtherLanguage)).toBe(false);
  });
});

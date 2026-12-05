import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', lang: 'es', role: 'Ingeniero de Software', years: /^\d+\+ años de experiencia$/ },
  { path: '/en/', lang: 'en', role: 'Software Engineer', years: /^\d+\+ years of experience$/ },
] as const;

for (const page of pages) {
  test.describe(`página ${page.lang}`, () => {
    test.beforeEach(async ({ page: browser }) => {
      await browser.goto(page.path);
    });

    test('declara su idioma y destaca el rol', async ({ page: browser }) => {
      await expect(browser.locator('html')).toHaveAttribute('lang', page.lang);
      await expect(browser.getByRole('heading', { level: 1 })).toHaveText(page.role);
    });

    test('muestra los años de experiencia como «n+»', async ({ page: browser }) => {
      await expect(browser.getByText(page.years)).toBeVisible();
    });

    test('cada enlace del menú lleva a una sección que existe', async ({ page: browser }) => {
      const links = browser.getByRole('navigation').getByRole('link');
      const hrefs = await links.evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''));

      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) {
        await expect(browser.locator(`section${href}`)).toHaveCount(1);
      }
    });

    test('no se desborda en horizontal', async ({ page: browser }) => {
      const overflow = await browser.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test('se puede ir de español a inglés y volver', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Read in English' }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.getByRole('link', { name: 'Leer en español' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('en español avisa de que los artículos están en inglés', async ({ page }) => {
  await page.goto('/');
  const articles = page.locator('#articles li');

  await expect(articles).not.toHaveCount(0);
  for (const article of await articles.all()) {
    await expect(article.getByText('En inglés')).toBeVisible();
  }
});

test('no publica ningún correo electrónico', async ({ page }) => {
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    const html = await page.content();
    expect(html).not.toContain('mailto:');
    expect(html).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
  }
});

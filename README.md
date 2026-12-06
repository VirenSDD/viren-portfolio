# viren-portfolio

Portfolio personal de Viren Dhanwani. Sitio estático en español (`/`) e inglés (`/en/`), hecho con Astro y TypeScript siguiendo la guía de marca VIREN v1 (logo D · Burdeos · Editorial).

## Requisitos

- [mise](https://mise.jdx.dev) (fija Node 22 con `.mise.toml`). Sin mise, cualquier Node 22 LTS vale.

```bash
mise install                          # instala la versión de Node del proyecto
npm install
npx playwright install chromium       # navegador para los tests E2E
```

### Devcontainer

También puedes abrir el proyecto en un contenedor con todo listo (Node 22, dependencias, Chromium para Playwright y extensiones de VS Code): en VS Code, *Dev Containers: Reopen in Container*. La configuración está en `.devcontainer/devcontainer.json`. Dentro del contenedor, arranca el servidor con `npm run dev -- --host` para que el puerto 4321 llegue a tu navegador.

## Scripts

| Comando           | Qué hace                                      |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Servidor local en http://localhost:4321       |
| `npm test`        | Tests de dominio y aplicación (Vitest)        |
| `npm run test:e2e` | Tests E2E en navegador, escritorio y móvil (Playwright) |
| `npm run check`   | Comprobación de tipos de todo el proyecto     |
| `npm run build`   | Genera el sitio estático en `dist/`           |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar |

## Arquitectura

Las dependencias van siempre hacia dentro: `ui → application → domain`. `infrastructure` implementa los puertos de `application`.

```
src/
├─ domain/            Modelo puro, sin frameworks
│  ├─ portfolio.ts      Agregado raíz: reúne todas las entidades
│  ├─ profile.ts, job.ts, article.ts, thesis.ts, project.ts…   Una entidad por fichero
│  ├─ year-month.ts     Valor año-mes con validación
│  ├─ experience.ts     Regla: años completos de experiencia
│  ├─ locale.ts         Idiomas del sitio
│  └─ localized-text.ts LocalizedText y LocalizedTextList: textos en todos los idiomas
├─ application/       Casos de uso
│  ├─ portfolio-repository.ts   Puerto de lectura
│  └─ get-portfolio.ts          Devuelve la vista de un idioma, lista para pintar
├─ infrastructure/    Adaptadores
│  ├─ content/          Tus datos (portfolio.data.ts) y el repositorio estático
│  └─ i18n/ui.ts        Textos fijos de la interfaz
├─ ui/                Presentación con Astro (componentes, layout, estilos)
│  └─ PortfolioPage.astro   Raíz de composición
└─ pages/             Rutas: index.astro (es) y en/index.astro
tests/
├─ domain/, application/   Tests unitarios (Vitest)
└─ e2e/                    Tests en navegador contra la web compilada (Playwright)
```

## Actualizar el contenido

Todo está en `src/infrastructure/content/portfolio.data.ts`. Cada texto es `{ es, en }`: si falta un idioma, el compilador avisa. Los años de experiencia se calculan solos desde `careerStart`.

## Desplegar

`npm run build` genera HTML y CSS estáticos en `dist/`, sin JavaScript en el navegador. Dos variables de entorno adaptan las URLs al hosting:

- `SITE_URL`: dominio final, p. ej. `https://virendhanwani.dev`. Se usa en el canonical y en los enlaces entre idiomas.
- `BASE_PATH`: solo si el sitio vive en una subcarpeta, p. ej. `/viren-portfolio` en GitHub Pages de proyecto.

La web está publicada en **https://virendhanwani.com** con GitHub Pages. El workflow `.github/workflows/deploy.yml` comprueba tipos, pasa los tests unitarios y E2E, compila y despliega en cada push a `main`; en las pull requests solo comprueba. El dominio se configura en *Settings → Pages* del repo y en el DNS (Cloudflare, registros en modo *DNS only*).

Otras opciones de hosting:

| Hosting          | Configuración                                                                 |
| ---------------- | ----------------------------------------------------------------------------- |
| GitHub Pages     | Action oficial `withastro/action`; `BASE_PATH=/<repo>` salvo en `<usuario>.github.io` |
| Vercel / Netlify | Detectan Astro solos. Build: `npm run build`, salida: `dist`                  |
| Cloudflare Pages | Preset Astro. Build: `npm run build`, salida: `dist`                          |

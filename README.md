# viren-portfolio

Portfolio personal de Viren Dhanwani. Sitio estático en español (`/`) e inglés (`/en/`), hecho con Astro y TypeScript siguiendo la guía de marca VIREN v1 (logo D · Burdeos · Editorial).

## Requisitos

- [mise](https://mise.jdx.dev) (fija Node 22 con `.mise.toml`). Sin mise, cualquier Node 22 LTS vale.

```bash
mise install          # instala la versión de Node del proyecto
npm install
```

## Scripts

| Comando           | Qué hace                                      |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Servidor local en http://localhost:4321       |
| `npm test`        | Tests de dominio y aplicación (Vitest)        |
| `npm run check`   | Comprobación de tipos de todo el proyecto     |
| `npm run build`   | Genera el sitio estático en `dist/`           |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar |

## Arquitectura

Las dependencias van siempre hacia dentro: `ui → application → domain`. `infrastructure` implementa los puertos de `application`.

```
src/
├─ domain/            Modelo puro, sin frameworks
│  ├─ portfolio.ts      Entidades: Profile, Job, Project, Thesis, Education…
│  ├─ year-month.ts     Valor año-mes con validación
│  ├─ experience.ts     Regla: años completos de experiencia
│  └─ locale.ts         Idiomas y tipo Localized<T>
├─ application/       Casos de uso
│  ├─ portfolio-repository.ts   Puerto de lectura
│  └─ get-portfolio.ts          Devuelve la vista de un idioma, lista para pintar
├─ infrastructure/    Adaptadores
│  ├─ content/          Tus datos (portfolio.data.ts) y el repositorio estático
│  └─ i18n/ui.ts        Textos fijos de la interfaz
├─ ui/                Presentación con Astro (componentes, layout, estilos)
│  └─ PortfolioPage.astro   Raíz de composición
└─ pages/             Rutas: index.astro (es) y en/index.astro
tests/                Vitest para domain y application
```

## Actualizar el contenido

Todo está en `src/infrastructure/content/portfolio.data.ts`. Cada texto es `{ es, en }`: si falta un idioma, el compilador avisa. Los años de experiencia se calculan solos desde `careerStart`.

## Desplegar

`npm run build` genera HTML y CSS estáticos en `dist/`, sin JavaScript en el navegador. Dos variables de entorno adaptan las URLs al hosting:

- `SITE_URL`: dominio final, p. ej. `https://virendhanwani.dev`. Se usa en el canonical y en los enlaces entre idiomas.
- `BASE_PATH`: solo si el sitio vive en una subcarpeta, p. ej. `/viren-portfolio` en GitHub Pages de proyecto.

| Hosting          | Configuración                                                                 |
| ---------------- | ----------------------------------------------------------------------------- |
| GitHub Pages     | Action oficial `withastro/action`; `BASE_PATH=/<repo>` salvo en `<usuario>.github.io` |
| Vercel / Netlify | Detectan Astro solos. Build: `npm run build`, salida: `dist`                  |
| Cloudflare Pages | Preset Astro. Build: `npm run build`, salida: `dist`                          |

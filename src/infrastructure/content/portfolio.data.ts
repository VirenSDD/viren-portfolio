import type { Portfolio } from '@domain/portfolio';
import { yearMonth } from '@domain/year-month';

/**
 * Tu información. Es el único fichero que tocas para actualizar el portfolio.
 * Fuentes: perfil de LinkedIn (dic. 2026), RIULL y repositorios públicos de GitHub.
 */
export const portfolioData: Portfolio = {
  profile: {
    name: 'Viren',
    fullName: 'Viren Sajju Dhanwani Dhanwani',
    role: { es: 'Ingeniero de Software', en: 'Software Engineer' },
    location: 'Santa Cruz de Tenerife',
    careerStart: yearMonth('2022-06'),
    summary: {
      es: [
        'Soy ingeniero de software en Acid Tango desde 2022. Construyo servicios backend y productos completos con Python (Django, FastAPI) y Domain-Driven Design.',
        'Además de Python, trabajo con TypeScript en backend (NestJS, Hono) y en frontend (Vue, Next.js), y he desarrollado servicios en Java con Spring.',
        'Me importan la arquitectura limpia, los cambios de infraestructura seguros y el código fácil de evolucionar. Ahora mismo curso el Máster en Ingeniería Informática en la UNED.',
      ],
      en: [
        "I've been a software engineer at Acid Tango since 2022, building backend services and full products with Python (Django, FastAPI) and Domain-Driven Design.",
        "Beyond Python, I work with TypeScript on the backend (NestJS, Hono) and the frontend (Vue, Next.js), and I've built services in Java with Spring.",
        "I care about clean architecture, safe infrastructure changes and code that's easy to evolve. I'm currently studying a Master's Degree in Computer Engineering at UNED.",
      ],
    },
  },

  jobs: [
    {
      company: 'Acid Tango',
      companyUrl: 'https://acidtango.com',
      role: { es: 'Ingeniero de Software', en: 'Software Engineer' },
      location: 'Santa Cruz de Tenerife',
      start: yearMonth('2022-06'),
      highlights: {
        es: [
          'Migración de las notificaciones push de FCM a Amazon SNS para unos 40.000 dispositivos, con el patrón Parallel Change para que ningún usuario notara cortes.',
          'Servicios backend y productos completos con Python (Django, FastAPI) y Domain-Driven Design.',
          'Backend en TypeScript con NestJS y Hono, frontend con Vue y Next.js, y servicios en Java con Spring.',
        ],
        en: [
          'Migrated push notifications from FCM to Amazon SNS for ~40,000 devices, using the Parallel Change pattern so users never experienced downtime.',
          'Backend services and full products with Python (Django, FastAPI) and Domain-Driven Design.',
          'TypeScript backends with NestJS and Hono, frontends with Vue and Next.js, and Java services with Spring.',
        ],
      },
      stack: ['Python', 'Django', 'FastAPI', 'TypeScript', 'NestJS', 'Hono', 'Vue', 'Next.js', 'Java', 'Spring', 'PostgreSQL', 'AWS'],
    },
  ],

  skills: [
    { name: { es: 'Lenguajes', en: 'Languages' }, skills: ['Python', 'TypeScript', 'Java', 'JavaScript', 'SQL'] },
    { name: { es: 'Backend', en: 'Backend' }, skills: ['Django', 'FastAPI', 'NestJS', 'Hono', 'Spring'] },
    { name: { es: 'Frontend', en: 'Frontend' }, skills: ['Vue', 'Next.js'] },
    { name: { es: 'Datos e infraestructura', en: 'Data & infrastructure' }, skills: ['PostgreSQL', 'AWS', 'Docker'] },
    {
      name: { es: 'Prácticas', en: 'Practices' },
      skills: ['Domain-Driven Design', 'Clean Architecture', 'Testing', 'Parallel Change'],
    },
  ],

  articles: [
    {
      title: 'Migrating push notifications from FCM to Amazon SNS: Parallel Change for ~40,000 devices in a DDD Django app',
      language: 'en',
      publishedIn: { es: 'Blog de Acid Tango', en: 'Acid Tango blog' },
      date: yearMonth('2026-10'),
      url: 'https://acidtango.com/blog/fcm-to-sns-parallel-change-migration/',
      summary: {
        es: 'Cómo migramos unos 40.000 dispositivos de Firebase Cloud Messaging a Amazon SNS sin un corte coordinado: interfaz independiente del proveedor, repositorio con doble escritura y migración perezosa.',
        en: 'How we moved ~40,000 devices from Firebase Cloud Messaging to Amazon SNS with no coordinated cutover: a provider-agnostic interface, a dual-write repository and lazy migration.',
      },
      links: [
        {
          label: { es: 'Kata en Python', en: 'Python kata' },
          url: 'https://github.com/VirenAcidTango/parallel-change-kata-python',
        },
      ],
    },
    {
      title: 'Exploring the Unknown: Testing Functions with a Random Factor',
      language: 'en',
      publishedIn: { es: 'Blog de Acid Tango', en: 'Acid Tango blog' },
      date: yearMonth('2026-06'),
      url: 'https://acidtango.com/blog/testing-software-development-experience/',
      summary: {
        es: 'Cómo testear código con aleatoriedad: comprobar rangos en muchas iteraciones, hacerlo determinista simulando la llamada aleatoria y verificaciones estadísticas, con ejemplos del solver de mi TFG y de Jest.',
        en: 'How to test code that depends on randomness: range checks over many runs, making it deterministic by mocking the random call, and statistical checks, with examples from my thesis solver and Jest.',
      },
      links: [
        {
          label: { es: 'Código de ejemplo', en: 'Example code' },
          url: 'https://github.com/VirenAcidTango/testing-with-randomness',
        },
      ],
    },
  ],

  thesis: {
    title: { es: 'Aprendizaje automático en metaheurísticas', en: 'Machine learning in metaheuristics' },
    year: 2022,
    advisors: ['María Belén Melián Batista', 'Cristofer Juan Expósito Izquierdo'],
    abstract: {
      es: 'Problema de asignación en cross-docking: repartir los camiones de proveedores y clientes entre los muelles de entrada y salida para minimizar los desplazamientos internos. Propongo seis metaheurísticas, aplico aprendizaje automático a dos de ellas y las evalúo con 50 instancias de la literatura, además de generar instancias nuevas y visualizar las soluciones.',
      en: 'Cross-Docking Assignment Problem: assigning supplier and customer trucks to inbound and outbound doors to minimise internal travel. I propose six metaheuristics, apply machine learning to two of them and evaluate them on 50 instances from the literature, plus new generated instances and a solution viewer.',
    },
    keywords: {
      es: ['Metaheurísticas', 'Aprendizaje automático', 'Cross-docking'],
      en: ['Metaheuristics', 'Machine learning', 'Cross-docking'],
    },
    repositoryUrl: 'https://riull.ull.es/xmlui/handle/915/28725',
    parts: [
      {
        name: 'CDAP Solver',
        description: {
          es: 'Las seis metaheurísticas y el aprendizaje automático, con tests.',
          en: 'The six metaheuristics and the machine learning, with tests.',
        },
        stack: ['Java', 'Maven'],
        links: [{ label: { es: 'Código', en: 'Code' }, url: 'https://github.com/VirenSDD/CDAP-Solver' }],
      },
      {
        name: 'CDAP Instance Generator',
        description: {
          es: 'Genera instancias nuevas para ampliar el banco de pruebas.',
          en: 'Generates new instances to extend the benchmark.',
        },
        stack: ['Python'],
        links: [{ label: { es: 'Código', en: 'Code' }, url: 'https://github.com/VirenSDD/CDAP-Instance-Generator' }],
      },
      {
        name: 'CDAP Solution Viewer',
        description: {
          es: 'Aplicación web para visualizar una solución sobre el muelle.',
          en: 'Web app to visualise a solution on the dock.',
        },
        stack: ['Vue'],
        links: [{ label: { es: 'Código', en: 'Code' }, url: 'https://github.com/VirenSDD/CDAP-Solution-Viewer' }],
      },
    ],
  },

  projects: [
    {
      name: 'GazeDot',
      description: {
        es: 'Experimento con el seguimiento facial de ARKit en iPhone y iPad: dibuja dónde estima que miras y mide el error de esa estimación.',
        en: 'An experiment with ARKit face tracking on iPhone and iPad: it draws where it thinks you are looking and measures the error.',
      },
      stack: ['Swift', 'ARKit'],
      links: [{ label: { es: 'Código', en: 'Code' }, url: 'https://github.com/VirenSDD/gazedot' }],
    },
    {
      name: 'WhatsApp Wrapped',
      description: {
        es: 'Estadísticas y tarjetas resumen para compartir a partir de chats exportados de WhatsApp.',
        en: 'Stats and shareable summary cards from exported WhatsApp chats.',
      },
      stack: ['Python', 'FastAPI', 'NiceGUI', 'Docker'],
      links: [{ label: { es: 'Código', en: 'Code' }, url: 'https://github.com/VirenSDD/WhatsApp-wrapped' }],
    },
    {
      name: 'Rocinante',
      description: {
        es: 'Ayuda para ensayar teatro: lee en voz alta las réplicas de los demás personajes y se detiene cuando te toca.',
        en: 'A rehearsal aid for actors: it reads the other characters’ lines aloud and pauses on your cue.',
      },
      stack: ['JavaScript', 'Web Speech API'],
      links: [{ label: { es: 'Código', en: 'Code' }, url: 'https://github.com/VirenSDD/rocinante' }],
    },
  ],

  education: [
    {
      institution: 'Universidad Nacional de Educación a Distancia (UNED)',
      degree: { es: 'Máster en Ingeniería Informática', en: "Master's Degree in Computer Engineering" },
      start: yearMonth('2025-09'),
      end: yearMonth('2027-02'),
    },
    {
      institution: 'Universidad de La Laguna',
      degree: { es: 'Grado en Ingeniería Informática', en: "Bachelor's Degree in Computer Engineering" },
      start: yearMonth('2018-09'),
      end: yearMonth('2022-06'),
    },
  ],

  contact: {
    links: [
      { label: { es: 'LinkedIn', en: 'LinkedIn' }, url: 'https://www.linkedin.com/in/viren-dhanwani' },
      { label: { es: 'GitHub', en: 'GitHub' }, url: 'https://github.com/VirenSDD' },
    ],
  },
};

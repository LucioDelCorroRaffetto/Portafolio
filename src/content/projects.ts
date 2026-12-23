import type { Project } from "@/types/project";

export type {
  Project,
  ProjectType,
  ProjectStatus,
  TechTag,
} from "@/types/project";

export const projects: Project[] = [
  {
    slug: "mundialito",
    type: "fullstack",
    featured: true,
    status: "finished",
    title: {
      es: "Mundialito – PWA del Mundial 2026",
      en: "Mundialito – World Cup 2026 PWA",
    },
    shortDescription: {
      es: "Prode + fantasy league para el Mundial 2026. PWA mobile-first con ligas privadas, tablas de posiciones que se actualizan solas y logros desbloqueables.",
      en: "Prediction game + fantasy league for World Cup 2026. Mobile-first PWA with private leagues, auto-refreshing leaderboards and unlockable achievements.",
    },
    longDescription: {
      es: "Aplicación web progresiva que combina dos formatos de juego entre amigos: un prode de predicciones de resultados y una fantasy league donde armás tu equipo con jugadores reales de las 48 selecciones. Incluye ligas privadas con código de invitación, tablas de posiciones que se actualizan solas, sistema de puntajes y notificaciones push. Gratis y sin publicidad.",
      en: "Progressive web app combining two game formats among friends: a results prediction game and a fantasy league where you build your team from real players across the 48 national teams. Includes private leagues with invite codes, auto-refreshing leaderboards, a scoring system and push notifications. Free and ad-free.",
    },
    role: {
      es: "Full Stack Developer (proyecto personal)",
      en: "Full Stack Developer (personal project)",
    },
    techStack: [
      "react",
      "typescript",
      "tailwind",
      "vite",
      "framer-motion",
      "zustand",
      "tanstack-query",
      "express",
      "drizzle",
      "turso",
      "jwt",
      "pwa",
    ],
    architectureHighlights: {
      es: [
        "PWA con funcionalidad offline y notificaciones push (Web Push API + VAPID).",
        "Marcadores en vivo con consulta periódica (cada 30 s) y tablas de liga cada 60 s, pausadas en segundo plano para cuidar el servidor.",
        "Auth con JWT (access de 1 h + refresh de 30 días) con rotación de refresh tokens y detección de reuso.",
        "Sistema de puntajes del prode: 5 pts resultado exacto, 3 pts diferencia + ganador, 1 pt ganador. Cierre automático 5 minutos antes de cada partido.",
        "Fantasy: equipos de 15 jugadores (2 ARQ, 5 DEF, 5 MED, 3 DEL), capitán/vice y 11 titulares sobre las 48 selecciones.",
        "Estado con Zustand persistido + TanStack Query; base distribuida Turso (libSQL) con Drizzle ORM.",
        "Deploy: API en Render, frontend en Vercel, con CI/CD vía GitHub Actions.",
      ],
      en: [
        "PWA with offline support and push notifications (Web Push API + VAPID).",
        "Live scores via polling (every 30 s) and league tables every 60 s, paused in the background to spare the server.",
        "JWT auth (1-hour access + 30-day refresh) with refresh token rotation and reuse detection.",
        "Prediction scoring: 5 pts exact score, 3 pts goal difference + winner, 1 pt winner. Automatic lock 5 minutes before each match.",
        "Fantasy: 15-player squads (2 GK, 5 DEF, 5 MID, 3 FWD), captain/vice and 11 starters across the 48 national teams.",
        "Zustand persisted state + TanStack Query; distributed Turso (libSQL) database with Drizzle ORM.",
        "Deploy: API on Render, frontend on Vercel, with CI/CD via GitHub Actions.",
      ],
    },
    links: {
      github: "https://github.com/LucioDelCorroRaffetto/Mundialito",
      live: "https://mundialito-pi.vercel.app",
    },
    meta: {
      context: {
        es: "Proyecto personal de mayor escala: monorepo full-stack con TypeScript end-to-end (99% del código).",
        en: "Largest personal project: full-stack monorepo with end-to-end TypeScript (99% of the code).",
      },
      ownership: {
        es: "Rol único: diseño de producto, frontend, backend, base de datos y deploy.",
        en: "Sole role: product design, frontend, backend, database and deployment.",
      },
      metrics: {
        es: "~40 usuarios durante el Mundial · 104 partidos · 48 selecciones · 20 logros · TypeScript 99%",
        en: "~40 users during the World Cup · 104 matches · 48 national teams · 20 achievements · 99% TypeScript",
      },
    },
  },
  {
    slug: "zle-store",
    type: "fullstack",
    featured: true,
    status: "professional",
    title: {
      es: "ZLE Store – E-commerce Mayorista",
      en: "ZLE Store – Wholesale E-commerce",
    },
    shortDescription: {
      es: "Plataforma de e-commerce mayorista en desarrollo activo. Proyecto profesional que lideré durante 2026 y donde sigo como desarrollador.",
      en: "Wholesale e-commerce platform in active development. Professional project I led during 2026 and where I continue as a developer.",
    },
    longDescription: {
      es: "E-commerce mayorista con arquitectura limpia y monorepo. Fui Technical Lead del equipo entre marzo y diciembre de 2026: tomé decisiones de arquitectura, hice code review, prioricé features y acompañé al equipo.",
      en: "Wholesale e-commerce with clean architecture and monorepo setup. I was the team's Technical Lead from March to December 2026: I made architecture decisions, did code reviews, prioritized features and supported the team.",
    },
    role: {
      es: "Full Stack Developer (ex Technical Lead) – ForIT Software Factory",
      en: "Full Stack Developer (former Technical Lead) – ForIT Software Factory",
    },
    techStack: [
      "typescript",
      "react",
      "node",
      "mysql",
      "docker",
      "vitest",
      "tdd",
      "clean-architecture",
      "monorepo",
    ],
    architectureHighlights: {
      es: [
        "Monorepo con Yarn Workspaces: librerías compartidas entre frontend, backend y dominio.",
        "Arquitectura Limpia con separación estricta entre capas (dominio, infra, UI).",
        "Tests unitarios con Vitest sobre código que ya estaba en producción.",
        "Docker para entorno de desarrollo reproducible.",
        "Storybook para documentar y aislar componentes de UI.",
      ],
      en: [
        "Monorepo with Yarn Workspaces: shared libraries across frontend, backend and domain.",
        "Clean Architecture with strict layer separation (domain, infra, UI).",
        "Unit tests with Vitest on code that was already in production.",
        "Docker for reproducible development environments.",
        "Storybook to document and isolate UI components.",
      ],
    },
    links: {},
    meta: {
      context: {
        es: "Proyecto profesional activo en ForIT Software Factory.",
        en: "Active professional project at ForIT Software Factory.",
      },
      ownership: {
        es: "Como Technical Lead: decisiones de arquitectura, code review, mentoría al equipo y priorización.",
        en: "As Technical Lead: architecture decisions, code review, team mentoring and prioritization.",
      },
      metrics: {
        es: "6 devs liderados · 5 módulos en sprint · monorepo de 4 paquetes",
        en: "6 devs led · 5 modules in sprint · 4-package monorepo",
      },
    },
  },
  {
    slug: "amia-employment-platform",
    type: "fullstack",
    featured: true,
    status: "professional",
    title: {
      es: "Plataforma de Servicio de Empleo AMIA",
      en: "AMIA Employment Service Platform",
    },
    shortDescription: {
      es: "Plataforma de recruiting multi-tenant para gestionar búsquedas, postulantes y clientes de forma escalable.",
      en: "Multi-tenant recruiting platform to manage jobs, applicants and clients at scale.",
    },
    longDescription: {
      es: "Desarrollo fullstack de una plataforma de servicio de empleo multi-tenant para AMIA, con foco en arquitectura limpia, TDD y una experiencia de usuario clara para administradores, empresas y postulantes.",
      en: "Fullstack development of a multi-tenant employment service platform for AMIA, focused on clean architecture, TDD and a clear user experience for admins, companies and applicants.",
    },
    role: {
      es: "Full Stack Developer en ForIT Software Factory",
      en: "Full Stack Developer at ForIT Software Factory",
    },
    techStack: [
      "react",
      "typescript",
      "tailwind",
      "vite",
      "node",
      "postgres",
      "tdd",
      "clean-architecture",
      "clean-code",
      "monorepo",
    ],
    architectureHighlights: {
      es: [
        "Monorepo con yarn workspaces para compartir librerías entre frontend, backend y dominio.",
        "Arquitectura limpia y separación estricta entre capas (dominio, infraestructura, UI).",
        "TDD aplicado a casos de uso: tests por funcionalidad con librerías como Faker.",
        "Vista de búsqueda de postulantes: filtros complejos sin limitación de presupuesto.",
        "Storybook para documentar y probar componentes de UI en aislamiento.",
      ],
      en: [
        "Monorepo with yarn workspaces to share libraries across frontend, backend and domain.",
        "Clean architecture with strict separation between domain, infrastructure and UI layers.",
        "TDD applied to use cases: tests per functionality with libraries like Faker.",
        "Applicant search view: complex filters without budget constraints.",
        "Storybook to document and test UI components in isolation.",
      ],
    },
    links: {},
    meta: {
      context: {
        es: "Proyecto profesional para la organización AMIA dentro de ForIT Software Factory.",
        en: "Professional project for AMIA within ForIT Software Factory.",
      },
      ownership: {
        es: "Rol: Full Stack Developer. Llegué a ser el más veterano del proyecto: tomé decisiones técnicas junto al líder, guié al equipo y fui mentor tanto del producto (múltiples funcionalidades) como de compañeros que se incorporan. Referente técnico del proyecto.",
        en: "Role: Full Stack Developer. I became the longest-standing member of the project: I made technical decisions with the leader, guided the team and mentored both for the product (many features) and for new joiners. Technical go-to for the project.",
      },
      metrics: {
        es: "8 módulos en producción · 2 roles de usuario · TDD con Vitest",
        en: "8 modules in production · 2 user roles · TDD with Vitest",
      },
    },
  },
  {
    slug: "contactship",
    type: "microservice",
    featured: false,
    status: "personal",
    title: {
      es: "ContactShip – Microservicio de Leads con IA",
      en: "ContactShip – AI-powered Leads Microservice",
    },
    shortDescription: {
      es: "Microservicio NestJS para gestión de leads con enriquecimiento mediante IA, colas y caching.",
      en: "NestJS microservice for lead management with AI enrichment, queues and caching.",
    },
    longDescription: {
      es: "Microservicio backend que orquesta la gestión inteligente de leads: CRUD completo, sincronización automática desde fuentes externas, enriquecimiento con IA (Hugging Face) y caching con Redis para servir respuestas rápidas y consistentes.",
      en: "Backend microservice that orchestrates intelligent lead management: full CRUD, automatic sync from external source, AI enrichment (Hugging Face) and Redis caching for fast, consistent responses.",
    },
    role: {
      es: "Backend Developer (proyecto personal)",
      en: "Backend Developer (personal project)",
    },
    techStack: [
      "nest",
      "typescript",
      "postgres",
      "typeorm",
      "redis",
      "bull",
      "huggingface",
      "tdd",
      "clean-code",
    ],
    architectureHighlights: {
      es: [
        "Integración con Hugging Face vía API y modelo provisto por la plataforma para resúmenes de leads.",
        "Uso de Redis y Bull para colas de tareas asíncronas y caching inteligente.",
        "Adapter Pattern para desacoplar la integración de IA del resto del dominio.",
        "Tests unitarios y E2E con Jest; validación de la IA probando varios modelos e investigando por cuenta propia.",
      ],
      en: [
        "Integration with Hugging Face via API and model provided by the platform for lead summaries.",
        "Redis and Bull used for asynchronous job queues and smart caching.",
        "Adapter pattern to decouple the AI integration from the rest of the domain.",
        "Unit and E2E tests with Jest; AI validation by trying several models and self-directed research.",
      ],
    },
    links: {
      github: "https://github.com/LucioDelCorroRaffetto/ContactShip",
    },
    meta: {
      context: {
        es: "Desafío técnico backend centrado en arquitectura, performance y robustez.",
        en: "Backend technical challenge focused on architecture, performance and robustness.",
      },
      ownership: {
        es: "Rol único: diseño e implementación del microservicio (backend, IA, colas, tests).",
        en: "Sole role: design and implementation of the microservice (backend, AI, queues, tests).",
      },
      metrics: {
        es: "Tests unitarios y E2E · colas con Bull · caché con Redis · resúmenes con IA",
        en: "Unit and E2E tests · Bull queues · Redis caching · AI summaries",
      },
    },
  },
  {
    slug: "impostor-app",
    type: "game",
    featured: false,
    status: "live",
    title: {
      es: "El Impostor – Party Game PWA",
      en: "El Impostor – Party Game PWA",
    },
    shortDescription: {
      es: "Juego de fiesta PWA para móvil con uno o más impostores, animaciones suaves e instalable en el celular.",
      en: "Mobile-first party game PWA with one or more impostors, smooth animations, installable on your phone.",
    },
    longDescription: {
      es: "Aplicación web progresiva inspirada en juegos como Among Us y Codenames. El teléfono pasa de mano en mano, asignando roles ocultos y palabras secretas, con foco en una experiencia fluida en dispositivos móviles.",
      en: "Progressive web app inspired by games like Among Us and Codenames. The phone is passed around assigning hidden roles and secret words, with a strong focus on a smooth mobile experience.",
    },
    role: {
      es: "Full Stack Developer (proyecto personal)",
      en: "Full Stack Developer (personal project)",
    },
    techStack: [
      "react",
      "typescript",
      "vite",
      "tailwind",
      "framer-motion",
    ],
    architectureHighlights: {
      es: [
        "App instalable: más de 1.600 palabras en 13 categorías incluidas en la app, sin pedirlas a un servidor.",
        "IA generativa integrada con OpenRouter: fallback automático entre 5 modelos gratuitos con lógica de reintento y parseo multi-tier para respuestas inconsistentes.",
        "Caché en localStorage con TTL de 7 días y evicción por cuota — evita re-generar categorías ya pedidas.",
        "Fisher-Yates shuffle para asignación de roles sin sesgo estadístico.",
        "Máquina de estados de juego via hooks: transiciones válidas entre pantallas con AnimatePresence.",
      ],
      en: [
        "Installable app: 1,600+ words across 13 categories bundled in, with no server requests.",
        "Generative AI via OpenRouter: automatic fallback across 5 free models with retry logic and multi-tier response parsing for inconsistent outputs.",
        "localStorage cache with 7-day TTL and quota-based eviction — avoids re-generating already-fetched categories.",
        "Fisher-Yates shuffle for statistically unbiased role assignment.",
        "Game state machine via hooks: valid transitions between screens with AnimatePresence.",
      ],
    },
    links: {
      github: "https://github.com/LucioDelCorroRaffetto/impostor-app",
      live: "https://impostor-app-lyart.vercel.app",
    },
    meta: {
      context: {
        es: "Proyecto autodidacta para explorar UX de juegos de fiesta y PWA. Desplegado en Vercel, con Vercel Functions como proxy de la API de IA.",
        en: "Self-directed project to explore party game UX and PWAs. Deployed on Vercel, with Vercel Functions proxying the AI API.",
      },
      ownership: {
        es: "Rol único: diseño, desarrollo y decisiones de UX.",
        en: "Sole role: design, development and UX decisions.",
      },
      metrics: {
        es: "1.600+ palabras · 5 modelos IA con fallback · 13 categorías",
        en: "1,600+ words · 5 AI models with fallback · 13 categories",
      },
    },
  },
  {
    slug: "mistica",
    type: "fullstack",
    featured: false,
    status: "personal",
    title: {
      es: "Mistica – Full-Stack con Clean Architecture",
      en: "Mistica – Full-Stack with Clean Architecture",
    },
    shortDescription: {
      es: "App full-stack de referencia con Clean Architecture, TDD y separación estricta de capas en un monorepo.",
      en: "Reference full-stack app with Clean Architecture, TDD and strict layer separation in a monorepo.",
    },
    longDescription: {
      es: "Proyecto pensado como base de arquitectura: una capa de dominio pura e independiente del framework, capas de aplicación e infraestructura separadas, y una suite de tests por funcionalidad. Levantable con Docker en pocos pasos.",
      en: "Project built as an architecture baseline: a pure, framework-agnostic domain layer, separate application and infrastructure layers, and a per-feature test suite. Spins up with Docker in a few steps.",
    },
    role: {
      es: "Full Stack Developer (proyecto personal)",
      en: "Full Stack Developer (personal project)",
    },
    techStack: [
      "react",
      "typescript",
      "vite",
      "express",
      "postgres",
      "vitest",
      "docker",
      "clean-architecture",
      "tdd",
      "monorepo",
    ],
    architectureHighlights: {
      es: [
        "Capa de dominio pura con lógica de negocio agnóstica al framework (100% testeable en aislamiento).",
        "Separación estricta dominio / aplicación / infraestructura / UI.",
        "TDD con Vitest: tests unitarios e integración por caso de uso.",
        "Monorepo con workspaces; entorno reproducible con Docker Compose.",
      ],
      en: [
        "Pure domain layer with framework-agnostic business logic (100% testable in isolation).",
        "Strict domain / application / infrastructure / UI separation.",
        "TDD with Vitest: unit and integration tests per use case.",
        "Monorepo with workspaces; reproducible environment with Docker Compose.",
      ],
    },
    links: {
      github: "https://github.com/LucioDelCorroRaffetto/Mistica",
    },
    meta: {
      context: {
        es: "Proyecto personal para consolidar Clean Architecture y TDD como base reutilizable.",
        en: "Personal project to consolidate Clean Architecture and TDD as a reusable baseline.",
      },
      ownership: {
        es: "Rol único: diseño de arquitectura, dominio, backend, frontend y tests.",
        en: "Sole role: architecture design, domain, backend, frontend and tests.",
      },
    },
  },
  {
    slug: "mobi-ecommerce",
    type: "fullstack",
    featured: false,
    status: "academic",
    title: {
      es: "Mobi – E-commerce Inmobiliario",
      en: "Mobi – Real Estate E-commerce",
    },
    shortDescription: {
      es: "Plataforma de e-commerce inmobiliario desarrollada como proyecto integrador fullstack.",
      en: "Real estate e-commerce platform developed as a fullstack capstone project.",
    },
    longDescription: {
      es: "Aplicación web que permite explorar y gestionar propiedades, con foco en la organización del catálogo, filtros de búsqueda y un flujo de compra básico.",
      en: "Web application to explore and manage properties, focused on catalog organization, search filters and a basic purchase flow.",
    },
    role: {
      es: "Full Stack Developer (proyecto académico)",
      en: "Full Stack Developer (academic project)",
    },
    techStack: ["node", "express", "mysql", "sequelize"],
    architectureHighlights: {
      es: [
        "Backend en Node.js con Express y Sequelize sobre MySQL.",
        "Plantillas server-side y componentes reutilizables.",
        "Modelo de datos centrado en propiedades, usuarios y reseñas.",
      ],
      en: [
        "Node.js backend with Express and Sequelize on top of MySQL.",
        "Server-side templates and reusable components.",
        "Data model focused on properties, users and reviews.",
      ],
    },
    links: {},
    meta: {
      context: {
        es: "Proyecto integrador del programa de Programación Web Full Stack.",
        en: "Capstone project for the Web Full Stack program.",
      },
    },
  },
];


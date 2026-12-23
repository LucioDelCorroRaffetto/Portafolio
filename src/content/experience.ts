import type { ExperienceItem } from "@/types/experience";

export type { ExperienceItem } from "@/types/experience";

export const experience: ExperienceItem[] = [
  {
    id: "forit-fullstack",
    company: "ForIT Software Factory",
    role: {
      es: "Full Stack Developer",
      en: "Full Stack Developer",
    },
    period: {
      es: "dic. 2026 · actualidad",
      en: "Dec 2026 · present",
    },
    description: {
      es: "Desarrollo full stack en los proyectos de la software factory. Continúo en el e-commerce mayorista que antes lideré.",
      en: "Full stack development across the software factory's projects. I continue on the wholesale e-commerce platform I previously led.",
    },
    highlights: {
      es: ["Stack: TypeScript · React · Node.js · Express · MySQL · Vitest · Docker · AWS."],
      en: ["Stack: TypeScript · React · Node.js · Express · MySQL · Vitest · Docker · AWS."],
    },
  },
  {
    id: "forit-zle",
    company: "ForIT Software Factory · ZLE Store",
    role: {
      es: "Technical Lead",
      en: "Technical Lead",
    },
    period: {
      es: "mar. 2026 – dic. 2026",
      en: "Mar 2026 – Dec 2026",
    },
    description: {
      es: "Lideré un equipo de 6 desarrolladores junior en un e-commerce mayorista, con sprints de 2 semanas, y lo llevamos a producción.",
      en: "Led a team of 6 junior developers on a wholesale e-commerce platform, in 2-week sprints, and we took it to production.",
    },
    highlights: {
      es: [
        "Migración al sitio nuevo con 2237 redirecciones verificadas por script.",
        "Flujo de cobros con tokenización: los datos de tarjeta nunca pasan por el backend.",
        "Envío masivo de newsletters con AWS SES, con control de concurrencia.",
        "Ambientes en AWS (EC2, S3) y pipelines con GitHub Actions.",
        "Tests unitarios en un código con cobertura mínima y code review asistido por IA.",
      ],
      en: [
        "Migration to the new site with 2,237 redirects verified by script.",
        "Tokenized payment flow: card data never touches the backend.",
        "Bulk newsletter delivery with AWS SES, with concurrency control.",
        "AWS environments (EC2, S3) and GitHub Actions pipelines.",
        "Unit tests on a codebase with minimal coverage and AI-assisted code review.",
      ],
    },
  },
  {
    id: "forit-amia",
    company: "ForIT Software Factory · AMIA",
    role: {
      es: "Developer Ownership",
      en: "Developer Ownership",
    },
    period: {
      es: "ago. 2025 – abr. 2026 · 9 meses",
      en: "Aug 2025 – Apr 2026 · 9 months",
    },
    description: {
      es: "Primer trabajo en IT en un proyecto real con cliente real. Evolucioné de Developer a Developer Ownership: me volví el referente técnico del equipo, tomé decisiones junto al líder y acompañé a nuevos integrantes. Plataforma de recruiting multi-tenant para AMIA, en producción y en uso.",
      en: "First IT job on a real project with a real client. Grew from Developer to Developer Ownership: became the technical go-to for the team, made decisions with the lead and onboarded new members. Multi-tenant recruiting platform for AMIA, live in production.",
    },
    highlights: {
      es: [
        "TDD desde el primer día: tests por caso de uso con Vitest y Faker.",
        "Monorepo con yarn workspaces: librerías compartidas de dominio, UI e infra.",
        "Arquitectura Limpia con separación estricta entre dominio, infra y UI.",
        "Storybook para documentar y probar componentes en aislamiento.",
        "Referente técnico y de dominio: mentoría a nuevos devs, consultas de líderes.",
      ],
      en: [
        "TDD from day one: use-case tests with Vitest and Faker.",
        "Monorepo with yarn workspaces: shared domain, UI and infra libraries.",
        "Clean Architecture with strict separation between domain, infra and UI.",
        "Storybook to document and test components in isolation.",
        "Technical and domain go-to: mentored new devs, answered leads' questions.",
      ],
    },
  },
];


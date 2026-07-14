# CLAUDE.md — Agent & Developer Guide

This document defines guidelines, standards, and quick reference commands for developer agents and humans working in this workspace.

---

## Project Overview

Frontend AI Engineering capstone project built with Next.js 16, React 19, and TypeScript.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Form Management:** React Hook Form
- **Validation:** Zod

## Development Principles

- Prefer reusable components over duplicated code.
- Follow accessibility best practices (labels, ARIA, keyboard navigation).
- Validate generated code before accepting it — review every suggestion.
- Use AI as an engineering assistant, not as an automatic code generator.

---

## ⚡ Quick Reference Commands

Always use **pnpm** as the package manager.

| Action | Command | Purpose |
| :--- | :--- | :--- |
| **Start Dev Server** | `pnpm dev` | Runs the local next.js development server at `localhost:3000` |
| **Production Build** | `pnpm build` | Compiles and optimizes the project for production |
| **Run Production** | `pnpm start` | Boots the compiled Next.js production build |
| [Lint Check](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/eslint.config.mjs) | `pnpm lint` | Audits code for syntax, style, and rules violations |
| **TypeScript Check** | `pnpm exec tsc --noEmit` | Validates TypeScript compiler and type safety |
| **Run Tests** | `pnpm test` | Executes all test suites (vitest) |

---

## ⚠️ Important Framework Rules (Next.js 16 & React 19)

> [!WARNING]
> This project uses **Next.js 16.2.10** and **React 19.2.4**. Next.js 16 introduces breaking API changes, deprecated conventions, and refined compiler structures compared to standard training data (which mostly targets Next.js 13/14/15).

- **Local Docs First**: Always read the local Next.js documentation files located in [node_modules/next/dist/docs/](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/node_modules/next/dist/docs/index.md) before implementing or upgrading APIs.
- **App Router**: We strictly use the App Router ([src/app/](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/src/app)). Do not create pages under a `pages` directory.
- **Server Components**: Components in the `app/` folder are Server Components by default. Use `"use client";` at the top of files ONLY when using browser APIs, event listeners, or React hooks (e.g. `useState`, `useEffect`).

---

## 🏗️ Project Structure Rules (NEW)

Follow this folder structure when creating new files:

```
src/
├── app/                  # Routes, layouts, and page compositions
├── components/
│   ├── ui/               # Shared/primitive components
│   └── features/         # Feature-specific components
├── lib/
│   ├── schemas/          # Validation schemas (Zod)
│   ├── utils/            # Helper functions
│   └── validations/      # Custom validation logic
├── hooks/                # Custom React hooks
├── services/             # API clients and external integrations
├── types/                # TypeScript types and interfaces
└── constants/            # Static configuration values
```

### Folder Responsibilities

#### `src/app/`
- Contains application routes, layouts, and Next.js App Router files.
- Keep page files focused on composing components — avoid complex business logic here.
- Route files should be thin; delegate logic to components, hooks, or services.

#### `src/components/`
- Contains reusable React components.
- **`components/ui/`** — Shared/primitive components used across multiple features (e.g., `Button`, `Input`, `FormField`).
- **`components/features/<feature-name>/`** — Feature-specific components (e.g., `features/profile/ProfileForm.tsx`).
- Avoid creating large components with multiple responsibilities.

#### `src/lib/`
- Contains shared application logic and utilities.
- **`lib/schemas/`** — Validation schemas (Zod).
- **`lib/utils/`** — Reusable helper functions.
- **`lib/validations/`** — Custom validation logic.

#### `src/hooks/`
- Contains reusable custom React hooks.
- Hooks should encapsulate stateful logic that can be reused across components.

#### `src/services/`
- Contains API clients, external service integrations, and data-fetching logic.
- Components should not directly handle external API communication.

#### `src/types/`
- Contains shared TypeScript types and interfaces.
- Keep validation schemas in `lib/schemas/`, not here.

#### `src/constants/`
- Contains reusable constants, configuration values, and static application data.

### File Organization Rules

- Before creating a new file, check if an existing component, utility, or hook can be reused.
- Prefer feature-based organization when a feature grows beyond a single component.
- Do not create duplicate components with overlapping responsibilities.
- Keep business logic separate from presentation logic.
- Keep files small and focused on a single responsibility.

---

## 🎨 Coding Style & Guidelines

### TypeScript Safety
- Prefer explicit type definitions. Avoid using `any` completely.
- Prefer custom types in `src/types/` for data models and API payloads.
- Use absolute import aliases (e.g., `import X from "@/components/X"`).

### Component Design
- Write small, reusable, single-responsibility functional components.
- Prefer reusable components over duplicated JSX.
- Put reusable components under `src/components/`, not in `src/app/`.
- Use semantic HTML tags (`<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, `<footer>`).

### Forms
- All forms must use React Hook Form for state management.
- All form validation must be implemented with Zod schemas.
- Never use uncontrolled inputs.

### Accessibility
- Every input must have an associated `<label>`.
- Forms must be fully keyboard accessible.
- Use ARIA attributes where semantic HTML is insufficient.

### Styling
- Use **Tailwind CSS v4** utility classes.
- Keep styling consistent. Define shared styles/animations in [src/app/globals.css](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/src/app/globals.css) if necessary.

### Code Cleanliness
- Do not commit debug statements (`console.log`, `debugger`).
- Do not add comments explaining *what* the code does; write self-documenting code.
- Add comments only to explain *why* a complex decision was made.

### Verification
- Run `pnpm lint` before completing any feature.
- Review generated code before committing.

---

## 📝 Commit Standard

We strictly follow the [Conventional Commits](https://www.conventionalcommits.org/) format. Make commits small and focused.

```text
<type>(<scope>): <short description>
```

**Common Types:**
- `feat`: A new feature is added.
- `fix`: A bug fix.
- `docs`: Documentation updates (e.g., modifying `README.md` or comments).
- `style`: Visual layout adjustments, formatting, or Tailwind additions (no logic change).
- `refactor`: Restructuring code (no performance, style, or feature impact).
- `chore`: Modifying build processes, dependency updates, or lockfiles.

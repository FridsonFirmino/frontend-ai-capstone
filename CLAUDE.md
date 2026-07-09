# CLAUDE.md — Agent & Developer Guide

This document defines guidelines, standards, and quick reference commands for developer agents and humans working in this workspace.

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

---

## ⚠️ Important Framework Rules (Next.js 16 & React 19)

> [!WARNING]
> This project uses **Next.js 16.2.10** and **React 19.2.4**. Next.js 16 introduces breaking API changes, deprecated conventions, and refined compiler structures compared to standard training data (which mostly targets Next.js 13/14/15).

- **Local Docs First**: Always read the local Next.js documentation files located in [node_modules/next/dist/docs/](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/node_modules/next/dist/docs/index.md) before implementing or upgrading APIs.
- **App Router**: We strictly use the App Router ([src/app/](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/src/app)). Do not create pages under a `pages` directory.
- **Server Components**: Components in the `app/` folder are Server Components by default. Use `"use client";` at the top of files ONLY when using browser APIs, event listeners, or React hooks (e.g. `useState`, `useEffect`).

---

## 🎨 Coding Style & Guidelines

- **TypeScript Safety**:
  - Prefer explicit type definitions. Avoid using `any` completely.
  - Prefer custom types in `src/types/` for data models and API payloads.
  - Use absolute import aliases (e.g., `import X from "@/components/X"`).
- **Component Design**:
  - Write small, reusable, single-responsibility functional components.
  - Put reusable components under `src/components/`, not in `src/app/`.
  - Use semantic HTML tags (`<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, `<footer>`).
- **Styling**:
  - Use **Tailwind CSS v4** utility classes.
  - Keep styling consistent. Define shared styles/animations in [src/app/globals.css](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/src/app/globals.css) if necessary.
- **Code Cleanliness**:
  - Do not commit debug statements (`console.log`, `debugger`).
  - Do not add comments explaining *what* the code does; write self-documenting code and write comments explaining *why* a complex decision was made.

---

## 📌 Folder Structure Conventions

Ensure new components or helpers are placed in their respective folders:

- `src/app/`: File-system routes, layout definitions, and global styles. Keep pages thin.
- `src/components/`: Reusable stateless/stateful UI components.
- `src/hooks/`: Custom react hooks for encapsulated logic (e.g., API fetching, state synchronization).
- `src/lib/`: Instantiations and configurations of third-party clients or static helper libraries.
- `src/services/`: API client classes, database wrappers, or backend communication interfaces.
- `src/types/`: TypeScript definitions, interfaces, type-guards, and schemas.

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

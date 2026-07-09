# 🚀 Frontend AI Capstone Project

Welcome to the **Frontend AI Engineering Track Capstone Project**. This project serves as a showcase of modern web engineering, leveraging state-of-the-art frameworks, tooling, and development patterns.

[![Next.js 16](https://img.shields.io/badge/Next.js-16.2.10-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.x-38b2ac?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Package Manager: pnpm](https://img.shields.io/badge/pnpm-%3E%3D9-orange?style=flat-square&logo=pnpm)](https://pnpm.io/)

---

## 📖 Overview

The goal of this project is to build a high-performance, accessible, and AI-enabled web application. It integrates deep AI patterns on the frontend while enforcing strict engineering practices such as conventional commits, strict TypeScript compilation, code linting, component reusability, and semantic layout patterns.

---

## 🛠️ Technology Stack

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| [Next.js](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/node_modules/next/dist/docs/index.md) | `16.2.10` | Full-stack framework using App Router for routing, Server Components, and optimized rendering. |
| **React** | `19.2.4` | Component-based UI library showcasing state management, hooks, and new React 19 capabilities. |
| **TypeScript** | `5.x` | Strongly typed JavaScript for safer code, auto-completion, and improved maintainability. |
| **Tailwind CSS** | `^4.0` | Utility-first CSS framework for custom design systems and rapid visual styling. |
| [ESLint](file:///home/fridson-firmino/Documentos/www/web/frontend-ai-capstone/eslint.config.mjs) | `^9.x` | Code quality and standard checking to maintain clean code conventions. |

---

## 📂 Project Structure

```text
frontend-ai-capstone/
├── src/
│   ├── app/                # Next.js App Router (Layouts, Pages, Styles)
│   │   ├── favicon.ico     # App favicon
│   │   ├── globals.css     # Global Tailwind styles
│   │   ├── layout.tsx      # Main application frame layout
│   │   └── page.tsx        # Homepage view
│   ├── components/         # Reusable UI component library (buttons, cards, forms)
│   ├── hooks/              # Custom React hooks for shared/abstracted logic
│   ├── lib/                # Third-party configurations and utility helpers
│   ├── services/           # External API integrations, backend/AI communication layers
│   └── types/              # Unified TypeScript definitions and interfaces
├── eslint.config.mjs       # Linting preferences and exceptions
├── next.config.ts          # Core Next.js configuration rules
└── tsconfig.json           # Compiler rules for TypeScript
```

---

## ⚡ Getting Started

### Prerequisites

This repository uses **pnpm** as its primary package manager. Make sure you have Node.js and pnpm installed:

```bash
# Verify pnpm installation
pnpm --version
```

### Installation

Clone the repository and install all dependencies:

```bash
pnpm install
```

### Running Locally

To boot up the local hot-reloading development server:

```bash
pnpm dev
```

Once running, navigate to [http://localhost:3000](http://localhost:3000) to see your application.

### Building for Production

Compile a production build of the Next.js app:

```bash
pnpm build
pnpm start
```

### Linting & Code Quality

Validate the codebase for formatting or syntax errors:

```bash
pnpm lint
```

---

## 💡 Engineering Guidelines

We enforce high standards across this workspace:

- **Semantic HTML**: Always use structural tags (`<main>`, `<header>`, `<footer>`, `<section>`) rather than generic `<div>` wrappers to ensure top-notch SEO and accessibility.
- **Component Design**: Keep UI pieces modular, reusable, and single-purpose. Place them in `src/components/`.
- **Git Commit Messages**: Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:
  - `feat(...)`: A new feature
  - `fix(...)`: A bug fix
  - `docs(...)`: Documentation changes
  - `style(...)`: Formatting/styling changes (no code behavior change)
  - `refactor(...)`: Code changes that neither fix a bug nor add a feature

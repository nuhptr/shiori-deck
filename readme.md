# Shiori Deck

**Shiori Deck** is a fast, server-rendered anime discovery catalog built with **TanStack Start**, **Rsbuild (Rspack)**, **React 19**, **Tailwind CSS v4**, **`devl.dev`** UI primitives, and the **AniList GraphQL API** — structured with **MVVM + SOLID** architecture and powered by **Bun**.

## Highlights

- **TanStack Start (SSR + Server Functions)**: Server-side initial catalog loading with typed `createServerFn` pagination.
- **MVVM + SOLID Architecture**: Clean separation across immutable `models`, reactive `viewmodels`, and presentational `views`.
- **`devl.dev` UI Components**: Uses `BlurRise`, `Magnetic` / `MagneticField`, and `coss ui`-style `Badge` primitives (`components.json` configured with the `@devl` registry).
- **AniList GraphQL API**: Official, auth-less, zero-overfetching anime catalog with high-resolution cover art and native `IntersectionObserver` infinite scroll.
- **Modular Tailwind CSS v4**: Design tokens, base rules, and custom utilities separated cleanly in `src/styles/`.
- **Lean & Efficient**: Minimal dependencies, strict TypeScript, JSDoc coverage, and Bun package management.

## Architecture

```text
src/
├── lib/           # Shared utilities (cn)
├── models/        # Immutable domain contracts, site datasets & AniList repository
├── viewmodels/    # TanStack Start server functions, ViewModel classes & React hooks
├── views/
│   ├── components/
│   │   ├── ui/    # Reusable devl.dev primitives (BlurRise, Magnetic, Badge)
│   │   └── AnimeCard.tsx
│   └── sections/  # Page sections (HeroSection, AnimeGridSection, FooterSection)
├── styles/        # Separated Tailwind CSS v4 stylesheets (app, tokens, base, utilities)
├── routes/        # Thin TanStack Start composition root (__root.tsx, index.tsx)
└── router.tsx     # TanStack Router factory
```

## API Documentation

Full upstream GraphQL schema, domain mapping, server function contracts, and error handling are documented in [`docs/api-specs/`](./docs/api-specs/readme.md).

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (`>= 1.2`)
- Node.js (`>= 24.0.0`)

### Install & Run

```bash
# Install dependencies
bun install

# Start development server (http://localhost:3000)
bun run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Run Rsbuild (Rspack) + TanStack Start dev server on port `3000` |
| `bun run build` | Build production client and SSR bundles |
| `bun run preview` | Preview the production build locally |
| `bun run typecheck` | Run strict TypeScript type checking (`tsc --noEmit`) |
| `bun run format` | Format source files with Prettier (`*.md` ignored) |
| `bun run format:check` | Check Prettier formatting |

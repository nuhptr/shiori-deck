# Agent Rules — Global & Project (`shiori-deck`)

## Global Rules

### 1. Git Commit Convention
- Follow **Conventional Commits v1.0.0** (`<type>[optional scope]: <description>`).
- Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Keep subjects concise, imperative, and lowercase without a trailing period.
- Include the co-author trailer (preceded by a blank line) on AI-assisted commits:
  ```text
  Co-authored-by: Gemini <gemini@google.com>
  ```

### 2. Simplified Git-Flow Workflow
- **Single Main Branch (`main`)**: Always keep `main` clean and release-ready. Do not create a long-lived `dev` or `develop` branch.
- **Short-Lived Branches** (branched from `main`, lowercase kebab-case):
  - `feature/<name>` — new features or rewrites
  - `fix/<name>` / `hotfix/<name>` — routine or urgent bug fixes
  - `docs/<name>` / `chore/<name>` — documentation or maintenance
  - `release/<version>` *(optional)* — stabilization before tagging
- **Finish via Pull Request**: Merge completed branches into `main` via Pull Request. Do not auto-delete merged branches unless explicitly requested.
- **Release Tagging (SemVer)**: Tag milestones on `main` as `vMAJOR.MINOR.PATCH` (e.g., `v2.0.0`) and use only the SemVer tag as the GitHub Release title.
- **Push Only When Requested**: Never push unless explicitly instructed by the user.

### 3. Professional Code Review & PR Comments
- Structure PR descriptions with **Summary / Context**, **Key Changes**, **Verification / Test Plan**, and **Notes / Risks**.
- Label review comments clearly with `[Blocker]`, `[Suggestion]`, or `[Nit]`, citing exact files/lines, explaining *why*, and providing a concrete fix.

### 4. Codebase Documentation & Runtime
- Document modules, interfaces, classes, factories, components, and helpers with JSDoc (`/** ... */`).
- Target Node.js `>=24.0.0` in `package.json` `engines.node`.

### 5. Standard MVVM + SOLID Architecture
- **SRP**: Models own domain contracts/repositories, ViewModels own presentation state/commands, Views own rendering with zero hardcoded domain arrays.
- **OCP**: Extend UI primitives via variants/props without modifying core internals.
- **LSP**: Concrete repositories and UI primitives remain substitutable for their base contracts.
- **ISP**: Pass only the narrow typed prop slice each component or section needs.
- **DIP**: ViewModels and routes depend on abstractions (`IAnimeRepository`, `AnimePageFetcher`), not concrete upstream APIs.

---

## Project Rules (`shiori-deck`)

1. **Framework & Tooling**:
   - Use the latest **TanStack Start** (`@tanstack/react-start` + `@tanstack/react-router` + Rsbuild/Rspack + React 19).
   - Use **Bun** (`bun install`, `bun.lock`, `bun --bun ...`) as the sole package manager and script runner.
   - Keep dependencies minimal — no unused packages, no dead code, no `console.log`.
2. **UI Library & Visual Fidelity**:
   - Use UI primitives and motion components from **`devl.dev/components`** (`BlurRise`, `Magnetic`, `MagneticField`, and `coss ui`-style `Badge`), registered via `components.json` (`@devl`).
   - **Do not alter the visual design** (palette `#000000` / `#0F1117` / `#161921` / `#FFAD49`, `.red-gradient`, `DM Sans`, Hero layout, 4-column AnimeCard grid, Footer layout).
3. **Styling Structure**:
   - Keep Tailwind CSS v4 cleanly separated inside `src/styles/` (`app.css`, `tokens.css`, `base.css`, `utilities.css`).
4. **Data Source & API Specs**:
   - Fetch anime catalog data from the **AniList GraphQL API** (`https://graphql.anilist.co`) via `AniListAnimeRepository` and TanStack Start `createServerFn`.
   - Keep API contracts documented in `docs/api-specs/`.
5. **Formatting & Repository Hygiene**:
   - Maintain `.prettierrc` and `.prettierignore` (always ignoring `*.md`).
   - Keep `readme.md` and `agents.md` strictly lowercase in the Git index.
   - Configure explicit TypeScript path aliases (`@models/*`, `@viewmodels/*`, `@views/*`, `@styles/*`, `@routes/*`, `@lib/*`) without deprecated `baseUrl`.

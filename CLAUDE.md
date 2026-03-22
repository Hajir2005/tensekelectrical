# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check with `tsc -b` then build with Vite
- `npm run lint` — Lint with Biome (`biome check .`)
- `npm run format` — Format with Biome (`biome format . --write`)
- `npm run test` — Run tests with Vitest
- `npx vitest run src/path/to/file.test.tsx` — Run a single test file

## Architecture

React 19 + TypeScript app using Vite 8 as the build tool.

**Routing:** TanStack Router with file-based routing. The Vite plugin (`@tanstack/router-plugin`) auto-generates `src/routeTree.gen.ts` from files in `src/routes/`. Do not edit `routeTree.gen.ts` manually. To add a page, create a new file in `src/routes/` using `createFileRoute`. The root layout is `src/routes/__root.tsx`.

**Linting/Formatting:** Biome handles both linting and formatting (no ESLint/Prettier). Uses 2-space indentation with recommended rules and auto import organization.

**Testing:** Vitest with React Testing Library and jsdom.

**Path alias:** `@` maps to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`).

**TypeScript:** Strict mode enabled with `noUncheckedIndexedAccess`. The router type is registered globally via module augmentation in `src/main.tsx`.

## Project Structure

```
src/
  components/        # Shared/reusable UI components
    ui/              # Primitive components (Button, Input, Card)
    layout/          # Layout components (Header, Footer, Sidebar)
  features/          # Feature modules grouped by business domain
    {feature}/
      components/    # Feature-specific components
      hooks/         # Feature-specific hooks
      services/      # API/service layer
      types/         # Feature-specific types
      index.ts       # Public exports
  hooks/             # Shared custom hooks
  lib/               # Utilities, constants, helpers
  routes/            # TanStack Router file-based routes
  types/             # Shared TypeScript types/interfaces
```

## React 19 Rules

**No `forwardRef`:** In React 19, `ref` is a regular prop. Accept it directly:
```tsx
function Input({ ref, ...props }: { ref?: React.Ref<HTMLInputElement> }) { ... }
```

**No manual memoization by default:** Do NOT use `React.memo`, `useMemo`, or `useCallback` unless profiling proves a bottleneck, a third-party library requires referential stability, or a function is a dependency in `useEffect`. The React Compiler handles memoization automatically.

**Use `use()` API:** Read Promises and Context inside render. Unlike other hooks, `use()` can be called conditionally.

**Use `useActionState`** for form action lifecycle (replaces multiple `useState` for loading/error/success).

**Use `useOptimistic`** for instant UI feedback during async mutations.

**Use `startTransition`** for non-urgent state updates (filtering lists, tab switches).

**Lazy load heavy components:**
```tsx
const HeavyComponent = React.lazy(() => import("./HeavyComponent"));
// Wrap in <Suspense fallback={...}> at usage site
```

## TypeScript Conventions

- Use `interface` for component props (extensible). Use `type` for unions/intersections.
- Name prop interfaces as `ComponentNameProps`.
- Use `React.ReactNode` for `children` props.
- Prefer `unknown` over `any`. Use `as` assertions only as a last resort with a comment.
- Use `satisfies` for type-safe object literals that preserve narrow types.
- Use `import type { ... }` for type-only imports.
- Let TypeScript infer `useState` types from initial values. Only provide explicit generics for unions or `null` initial values.
- Type event handlers specifically: `React.ChangeEvent<HTMLInputElement>`, `React.MouseEvent<HTMLButtonElement>`.

## Component Conventions

- Default to function components. Never use class components.
- One component per file. File name matches component name in PascalCase.
- camelCase for hooks, utilities, services: `useAuth.ts`, `formatCurrency.ts`.
- Prefix custom hooks with `use`.
- Colocate state with consumers. Never lift state higher than necessary.
- Use Context only for truly global, infrequently-changing values (theme, auth, locale).
- Prefer composition over prop-drilling: pass `children` or render props.
- Extract the component function out of `createFileRoute` when it grows beyond a few lines.
- Use ternary `condition ? <A /> : <B />` for conditional rendering, not `&&` (avoids rendering `0` or `""`).

## TanStack Router Conventions

- `__root.tsx` — root layout (uses `createRootRoute`)
- `index.tsx` — index route for a path segment
- `about.tsx` — static route at `/about`
- `posts.$postId.tsx` — dynamic param (`$` prefix = URL parameter)
- `_layout.tsx` — pathless layout route (`_` prefix wraps children without adding a URL segment)
- `(group)/` — route group directory (organizational only, no URL effect)
- `.lazy.tsx` suffix — lazy-loaded route component (code-split)
- Use route `loader` for data the entire page needs (enables prefetching, avoids waterfalls)
- Define search param schemas using `validateSearch` for type-safe URL state
- Every significant UI state should have a unique, shareable URL

## Performance Rules

- Profile with React DevTools Profiler before optimizing. Never optimize without evidence.
- Use `React.lazy()` + `<Suspense>` for code-splitting large page components.
- Use `Promise.all()` for independent async operations — never sequential awaits.
- Import directly from modules, avoid barrel files (`index.ts` re-exports) for bundle size.
- Use `content-visibility: auto` for long lists/off-screen content.
- Use `Set`/`Map` for O(1) lookups instead of array `.find()`/`.includes()`.
- Combine multiple `.filter().map()` into a single loop when processing large arrays.
- Hoist static JSX, RegExp, and default objects outside components.
- Use functional `setState` for stable callbacks: `setCount(prev => prev + 1)`.
- Pass a function to `useState` for expensive initial values: `useState(() => computeExpensive())`.
- Use `startTransition` for non-urgent updates that would otherwise block the UI.
- Prefix client-exposed env vars with `VITE_`. Access via `import.meta.env.VITE_*` (not `process.env`).

## Testing Conventions

**Query priority (use in this order):**
1. `getByRole` — top priority, queries accessibility tree
2. `getByLabelText` — for form fields
3. `getByPlaceholderText` — form fields without labels
4. `getByText` — non-interactive content
5. `getByTestId` — last resort only

**Rules:**
- Use `userEvent.setup()` (not `fireEvent`) for user interactions.
- Name tests to describe user behavior: `"displays error when email is invalid"` not `"calls setError"`.
- Test the component contract: props in, rendered UI + events out.
- Do NOT test implementation details (internal state, private methods, hook internals).
- Colocate test files: `Button.tsx` / `Button.test.tsx`.
- Each test sets up its own `userEvent.setup()` instance.
- Use `vi.restoreAllMocks()` in `afterEach` or via Vitest config `restoreMocks: true`.

## Verification Before Completion

Always verify claims with evidence before declaring work done:
- **Tests pass:** Run the test command and confirm 0 failures in output.
- **Build succeeds:** Run `npm run build` and confirm exit 0.
- **Lint clean:** Run `npm run lint` and confirm 0 errors.
- **Bug fixed:** Reproduce the original symptom and confirm it's resolved.
- Never use "should work", "probably fixed", or "seems correct" — run the command and check.

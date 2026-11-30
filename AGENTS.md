<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Architecture

- Frontend only: destinations and bookings are served by a **separate REST backend**, not this repo. Main destination pages must reach it at `${NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000"}` or they render an empty/error state. `NEXT_PUBLIC_API_URL` is not set in the current `.env`, so the 127.0.0.1 default is what runs locally.
- Endpoints in use: `GET /destinations`, `GET /destination/:id`, `POST /add-destination`, `PATCH /destination/:id`, `DELETE /destination/:id`, `POST /bookings`, `GET /my-bookings/:email`, `DELETE /my-bookings/:id`. `POST /bookings` rejects a duplicate `{ email, destinationId }` with 409; `GET /my-bookings/:email` returns one booking per destination and `DELETE /my-bookings/:id` removes any historical duplicates for that user/destination. Legacy bookings can have a string `_id` equal to the destination id and no `destinationId`; booking POST/DELETE must check both `{ destinationId }` and `{ _id: destinationId }`. Detail responses may be `{ destination }` or the bare object (`src/app/destinations/[id]/page.tsx` handles both).
- Client mutations **hardcode `http://localhost:8000`** in `add-package-form.tsx`, `edit-destination-dialog.tsx`, `delete-destination-dialog.tsx`, `booking/BookingCard.tsx`, and `booking/MyBookingCard.tsx`; `my-booking/page.tsx` also hardcodes it for `GET /my-bookings/:email`. Update all of them together if the API base changes.
- Existing routes: `/`, `/destinations`, `/destinations/[id]`, `/add-destination`, `/my-booking`, `/signup`, `/login`, `/profile`, `/api/auth/[...all]`. `/my-booking` redirects guests to `/login` and lists `GET /my-bookings/:email`; its Cancel action calls `DELETE /my-bookings/:id`, then refreshes the list. The login form links to `/forgot-password`, which does not exist.
- Next 16 route params are async: type them as `Promise<{ id: string }>` and `await params` (see `src/app/destinations/[id]/page.tsx`).

## Commands

- Use npm only (`package-lock.json` is the lockfile).
- `npm run dev` / `npm run build` / `npm run start` use Next.js 16.4.6 with Turbopack. `next build` type-checks but does **not** run ESLint — run lint separately.
- `npm run lint` = flat-config ESLint over the repo; `npm run typecheck` = `tsc --noEmit`; `npm run format` rewrites only `**/*.{ts,tsx}` with Prettier (no semicolons, double quotes, LF, 80 cols) plus Tailwind class sorting for `cn`/`cva`.
- No tests, test runner, or CI workflow is checked in. lint + typecheck + build are the available checks.
- Baseline `npm run lint` exits 1 on vendored code: `react-hooks/set-state-in-effect` in `src/components/ui/carousel.tsx` and `src/hooks/use-mobile.ts`. Treat those as pre-existing. It also reports unused-variable warnings in `src/app/destinations/[id]/page.tsx` and `src/components/destinations/edit-destination-dialog.tsx`; clean those up when touching the files.
- Build succeeds without the backend, but logs `DYNAMIC_SERVER_USAGE` from the `cache: "no-store"` fetches used by `/` and `/destinations` during prerender. That is expected, not a failure.

## Structure and conventions

- App Router under `src/app`. `layout.tsx` wraps every route and already renders `Navbar` + `Footer` + `Toaster` inside `ThemeProvider`; pages render only their own sections, not the shared chrome.
- `@/*` resolves to `src/*` (`tsconfig.json`).
- Images: local assets live in `src/assets/**` and are imported as modules for `next/image`. Remote URLs are allowed — `next.config.ts` sets wildcard `images.remotePatterns`, and destination `imageUrl` values are rendered with `next/image`.
- `src/components/ui/` is the shadcn `base-nova` set (~60 files) built on **Base UI** (`@base-ui/react`), not Radix. Use those primitives; add missing ones with `npx shadcn@latest add <name>`. Avoid editing vendored components unless the change is meant for the whole app.
- `cn` comes from the `cn` npm package, re-exported by `src/lib/utils.ts`. UI files import `cn` from `"cn"`; app components import `@/lib/utils`. Don't add a local clsx/tailwind-merge implementation.
- Theme: client-side `next-themes` with class-based dark mode and a global `d` hotkey (ignored while typing); `suppressHydrationWarning` on `<html>` is intentional.
- Styling: Tailwind v4 via `@tailwindcss/postcss`, no `tailwind.config.*`. Tokens in `src/app/globals.css` include `brand` (`#15a1bf`), `ink` (`#0c0b0b`), and `banner-muted` (`#edfcff`); prefer `text-brand` / `bg-brand` etc. Merriweather is applied as a className on `<html>` in `layout.tsx`.
- Shared data helpers: `src/lib/destinations.ts` normalizes/formats `Destination.price` (`string | number`); `src/lib/packages.ts` holds the add-package categories, validation, and a separate form-string `formatPrice` — don't mix the two. The `Destination` shape is in `src/types/destination.ts`.

## Auth

- `better-auth` with the MongoDB adapter (`src/lib/auth.ts`), mounted at `src/app/api/auth/[...all]/route.ts`; the browser client is `src/lib/auth-client.ts`, used by the `/signup` and `/login` forms (`src/components/auth/*-form.tsx`) for email/password and Google/GitHub social auth.
- `src/lib/auth.ts` opens a Mongo client at import time, so importing it requires `MONGODB_URI`. Env vars: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `MONGODB_URI`; social login also references `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET` and `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`.
- The navbar is session-aware (`authClient.useSession`): signed-in users see Profile + Sign Out, guests see Login / Sign Up. `/profile` is a server page that redirects guests to `/login` and reads the session via `auth.api.getSession`.
- Account linking is configured to trust `google`/`github` and set `requireLocalEmailVerified: false`, so social sign-in can attach to an existing email/password account. This is a deliberate tradeoff until email verification exists; don't remove it without adding a verification flow.
- `.env*` is gitignored and there is no `.env.example`; read variable names from the code, never commit values.

# Route Map

The application uses the Next.js App Router. Public routes include `/`, `/courses`, `/teachers`, `/blog`, `/about`, `/contact`, `/search`, authentication routes, and course detail pages. Student routes are grouped under `/student/*`, while classroom states are under `/live-classroom/*`.

Implemented App Router routes include `/`, `/courses`, `/courses/ui-design-system`, `/categories/product-design`, `/teachers`, `/teachers/sara-mohammadi`, `/about`, `/contact`, `/blog`, `/blog/design-system`, `/search`, `/packages`, authentication routes under `/login`, `/register/*`, `/forgot-password`, `/reset-password`, and `/logout`, student routes under `/student/*`, and classroom routes under `/live-classroom/*`.

Legacy Vite routing remains preserved under `src/legacy-pages` and `src/all-pages.tsx` for reference, but is excluded from the Next.js type-check/build entrypoint. The production navigation is the App Router.

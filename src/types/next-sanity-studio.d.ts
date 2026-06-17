// Type shim for `next-sanity/studio`.
//
// Why this file exists: next-sanity@9.12.3 ships `dist/studio.d.cts` (a CJS-only
// declaration file) for its `./studio` export subpath, but the package's `exports`
// map points the `import` condition at `dist/studio.js` with no matching `.d.ts`/
// `.d.mts`. Under this project's tsconfig (`moduleResolution: "bundler"`,
// `module: "esnext"`), TypeScript resolves the ESM file and finds no type
// declaration for it, producing TS7016 "implicit any" errors. This is an upstream
// packaging gap in next-sanity, not a defect in this project's code.
//
// Confirmed by inspecting node_modules/next-sanity/package.json's `exports['./studio']`
// (no `types` condition for `import`) and node_modules/next-sanity/dist/studio.d.cts
// (the real CJS declaration, mirrored below) on 2026-06-16.
//
// Remove this file if a future next-sanity release adds `studio.d.ts`/`studio.d.mts`.

declare module 'next-sanity/studio' {
  import type { Metadata, Viewport } from 'next'
  import type { ReactNode } from 'react'
  import type { NextStudioProps } from 'next-sanity/studio/client-component'

  /** @public */
  export const metadata: Metadata

  /** @public */
  export const viewport: Viewport

  export function NextStudio(props: NextStudioProps): ReactNode
}

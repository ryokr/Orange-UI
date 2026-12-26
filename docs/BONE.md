# Architecture

@ryokr/orange-ui is a Preact 11 library. The application under demo/ consumes the same public exports as downstream users. It owns routing, theme persistence, sample data and animation. None of these belong in component modules.

## Build graph

1. src/index.ts re-exports src/components/ui/index.ts. The barrel includes the selection hook and wheel guard. PillTrack, path data and internal utilities stay private.
2. Vite bundles the entry as dist/server.js with Preact external. Node and @ryokr/orange-ui/unstyled resolve this CSS-free ESM bundle.
3. TypeScript emits browser modules and declarations under dist/. Relative source imports use .js so emitted modules and types resolve under Node-style tooling.
4. scripts/styles.mjs prepends static CSS imports to emitted browser component modules. The groups map links each TSX file to one or more stylesheets. Base, tokens and motion are shared. CSS is marked as side-effectful. The explicit stylesheet also includes acrylic surfaces.
5. The demo build resolves @ryokr/orange-ui through package exports. scripts/standalone.mjs embeds its built JS and CSS into artifacts/orange-ui.html. The GitHub Pages artifact is demo/dist.

## Boundaries

Preact is a peer. No Tauri APIs, desktop state, CSS injection, animation framework or application router are required by the library. DOM work belongs in effects and events. The tooltip host listens globally and should be mounted once. SVG paths are bundled for Fluent icons and covered by fluent-LICENSE.txt.

See [GUIDE.md](GUIDE.md) for extension and [RELEASE.md](RELEASE.md) for distribution.
## Showcase

The home route uses GSAP matchMedia for motion preferences and component-scoped cleanup. ScrollTrigger ties heading motion to scroll position and replays gallery entrances from either direction. demo/continuousScroll.ts moves the live opening below the footer and rebases the scroll position by one page length. Wheel input eases over animation frames. Touch retains native scrolling. Reduced motion skips both the loop and smoothing. demo/Exhibits.tsx owns the motion study, palette selector and Fluent icon editor. The motion bars use native transform animations while visible. Leaving the viewport, replaying or changing shape cancels the previous animations. Palette hover moves each sheet as one unit. SpreadControl owns the slider state and updates the mounted petals directly. Rotation starts on demand and an intersection observer pauses it offscreen. PageHeader gives all four interior routes a shared heading and action area. The preview controls and examples are live Preact components. Hash routes select the component gallery, patterns, icons and API reference without server rewrites. scripts/api-docs.mjs uses the build-only TypeScript compiler API alias to read public exports, signatures and library-defined props into demo/api.generated.json. The #api/ExportName route renders these records with linked types and highlighted code. demo/examples.tsx supplies live previews and the build extracts each example with its imports for copying. The file is generated and excluded from Git and npm.
CI type-checks tests/consumer.tsx against an installed archive and separately bundles a virtual Button-only entry. Pages receives only demo/dist from successful main pushes. Release reuses CI and has a separate publishing job.
Barlow is a showcase-only font. Its Latin 700 WOFF2 is bundled locally. The site distributes the Barlow and Fluent notices from demo/public/.
Vite uses its built-in Oxc JSX transform with the Preact runtime for both builds. No prerender plugin is required.
The read-only verify.yml workflow is shared between CI and Release. Pages write permissions exist only on the deployment job in ci.yml.

GroupedMenu owns its trigger and uses the browser popover layer. It tracks viewport and anchor changes only while open. Toast retains its last message through dismissal using the internal useExit hook.

Progress shares PillTrack with the interactive pill controls. Its progressbar role exposes bounded numeric values and omits aria-valuenow during indeterminate work.

## Desktop controls

The separate `@ryokr/orange-ui/desktop` entry compiles from src/desktop/index.ts through tsc. It uses unprefixed classes and host-provided styles and sprites. It shares wheel handling, horizontal selection and exit timing with the standard entry. Keep host integrations in DesktopHost so neither entry depends on a desktop runtime.

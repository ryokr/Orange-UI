# Architecture

Orange UI is a Preact 11 library. The application under demo/ consumes the same public exports as downstream users. It owns routing, theme persistence, sample data and animation. None of these belong in component modules.

## Build graph

1. src/index.ts re-exports src/components/ui/index.ts. The barrel includes the selection hook and wheel guard. PillTrack, path data and internal utilities stay private.
2. Vite bundles the entry as dist/server.js with Preact external. Node and @ryokr/ui/unstyled resolve this CSS-free ESM bundle.
3. TypeScript emits browser modules and declarations under dist/. Relative source imports use .js so emitted modules and types resolve under Node-style tooling.
4. styles.mjs prepends static CSS imports to emitted browser component modules. The groups map links each TSX file to one or more stylesheets. Base, tokens and motion are shared. CSS is marked as side-effectful. The explicit stylesheet also includes acrylic surfaces.
5. The demo build resolves @ryokr/ui through package exports. standalone.mjs embeds its built JS and CSS into Orange-UI.html. The GitHub Pages artifact is demo/dist.

## Boundaries

Preact is a peer. No Tauri APIs, desktop state, CSS injection, animation framework or application router are required by the library. DOM work belongs in effects and events. The tooltip host listens globally and should be mounted once. SVG paths are bundled for Fluent icons and covered by fluent-LICENSE.txt.

See [GUIDE.md](GUIDE.md) for extension and [RELEASE.md](RELEASE.md) for distribution.

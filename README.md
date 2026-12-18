# Orange UI

A Preact 11 component library with Orange palettes and Fluent System Icons. No Tauri runtime or asset server required.

## Install from a local release

    pnpm add preact@^11.3.0 ./ryokr-ui-0.2.0.tgz

Configure JSX with jsxImportSource set to preact. Browser bundlers load the CSS for imported component groups automatically. Mount the optional gradient definitions once per page for gradient accents. Mount Tooltip if you use rich tooltips.

```tsx
import { Button, FluentIcon, PATHS, IconGradientDefs, Tooltip } from '@ryokr/ui'

export function App() {
  return <>
    <IconGradientDefs />
    <Button variant="primary" onClick={() => alert('Saved')}>
      <FluentIcon path={PATHS.add} /> Add
    </Button>
    <Tooltip />
  </>
}
```

Set data-theme on the html element to light or dark and data-color-theme to orange, aurora, pastel or cherry. The stylesheet supplies global custom properties and component classes. Supply your own page background, font and text color. For example use var(--text-main) on a dark surface. Toast takes a message prop. The host controls dismissal.

## Styles and server rendering

Use the root import with a bundler that supports CSS imports and package exports. The browser build uses static CSS imports without runtime injection. Shared tokens are global. Some controls share styles. The exact output depends on the bundler and its production tree shaking.

Node resolves the same API without CSS for server rendering. Include a browser entry for hydration and styles. To manage styles explicitly, use @ryokr/ui/unstyled for components and import @ryokr/ui/styles.css once for the full stylesheet. The latter also includes optional acrylic surface classes. The previous explicit stylesheet import is no longer needed for normal browser usage.

## Development

- pnpm install
- pnpm dev builds the package and runs the showcase. Rebuild after library changes.
- pnpm test builds and type-checks the package and demo, then creates Orange-UI.html for offline use.
- pnpm smoke runs the builds and browser checks with installed Edge. Set BROWSER_CHANNEL to chrome to use installed Chrome.
- pnpm pack creates the installable tarball. Only the library, declarations, CSS, documentation and icon license ship.

The demo imports the package through its public exports. See demo/UiShowcase.tsx for examples and src/components/ui/index.ts for exports. The icons page copies JSX. The path data in paths.ts was extracted from the YTMS Fluent sprite. See fluent-LICENSE.txt for Microsoft's license.

Before publishing, verify the npm scope, distribution rights and desired visibility. The package has no public release configured.

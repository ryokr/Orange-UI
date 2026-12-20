# Orange UI

[![npm version](https://img.shields.io/npm/v/%40ryokr%2Fui)](https://www.npmjs.com/package/@ryokr/ui)
[![CI](https://github.com/ryokr/Orange-UI/actions/workflows/ci.yml/badge.svg)](https://github.com/ryokr/Orange-UI/actions/workflows/ci.yml)
[![Source license](https://img.shields.io/badge/source-MIT-green)](https://github.com/ryokr/Orange-UI/blob/main/LICENSE)

Themeable controls for Preact with TypeScript declarations, animated Fluent icons and automatic CSS imports. Try a keyboard-operated slider, edit a button or sort a table in the [live playground](https://ryokr.github.io/Orange-UI/).

[![Orange UI in light mode with the adjustable Bloom sculpture](https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/home.png)](https://ryokr.github.io/Orange-UI/)

[Component gallery](https://ryokr.github.io/Orange-UI/#components) · [Workspace examples](https://ryokr.github.io/Orange-UI/#patterns) · [Icons](https://ryokr.github.io/Orange-UI/#icons) · [TypeScript API](https://ryokr.github.io/Orange-UI/#api) · [Mobile preview](https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/mobile.png)

## Install

```sh
pnpm add @ryokr/ui preact@^11.3.0
```

Use Preact 11.3 or newer within 11.x and a CSS-aware ESM bundler such as Vite. In TypeScript use `"jsx": "react-jsx"` and `"jsxImportSource": "preact"`. The playground follows main. Check the npm badge for the published version and the [changelog](https://github.com/ryokr/Orange-UI/blob/main/CHANGELOG.md) for unreleased changes.

```tsx
import { useState } from 'preact/hooks'
import { Button, Card, PillSlider } from '@ryokr/ui'

export function Volume() {
  const [level, setLevel] = useState(40)
  return (
    <Card title="Playback">
      <PillSlider ariaLabel="Volume" value={level} min={0} max={100}
        leftContent="Volume" rightContent={level + '%'}
        onInput={setLevel} onChange={setLevel} />
      <Button onClick={() => setLevel(40)}>Reset volume</Button>
    </Card>
  )
}
```

The host supplies its page background, text color and font. Browser imports load the shared design tokens and CSS for the component groups used. No application provider or animation dependency is required.

## Configure the theme

Set `data-theme="light"` or `"dark"` and `data-color-theme="orange"`, `"aurora"`, `"pastel"` or `"cherry"` on the document root. Without attributes the tokens default to dark and orange. For system preference, resolve the mode in your app. Apply overrides after the library styles.

```css
:root[data-theme="light"] {
  --radius-md: 14px;
  --radius-sm: 8px;
}
body {
  background: #15151a;
  color: var(--text-main);
  font: 14px/1.5 system-ui, sans-serif;
}
:root[data-theme="light"] body { background: #faf8f5; }
```

See [tokens.css](https://github.com/ryokr/Orange-UI/blob/main/src/styles/tokens.css) for palette stops, surfaces and focus colors. Tokens are global. Check contrast in both modes when overriding them.

## Choose an entry point

| Import | Behavior |
| --- | --- |
| `@ryokr/ui` | Typed browser modules with CSS. Node resolves the CSS-free ESM bundle for SSR. |
| `@ryokr/ui/unstyled` | Same components without automatic CSS. Existing classes remain. |
| `@ryokr/ui/styles.css` | Full stylesheet, including optional acrylic surfaces. Load once with the unstyled entry. |

For SSR, render with Preact on the server and hydrate with matching props in the browser. Include client styles in the page. CommonJS callers can use dynamic `import()`. There is no separate CommonJS or React build. Native dialog, popover and modern CSS features require current browsers.

## Component guide

The [searchable reference](https://ryokr.github.io/Orange-UI/#api) lists prop types, callbacks, exported aliases and hooks from the build. Explore the [Button props](https://ryokr.github.io/Orange-UI/#api/Button) and [DataTable example](https://ryokr.github.io/Orange-UI/#api/DataTable).

| Task | Starting points |
| --- | --- |
| Arrange content | Stack, Card, Divider, ResponsiveGrid, Stat, Avatar |
| Collect input | Input, TextField, NumberField, DateField, Select, MultiSelect, TagEditor, Rating |
| Navigate | Tabs, Steps, Breadcrumbs, Pagination, DropdownMenu |
| Present data | DataTable, DetailList, Badge, SearchField, EmptyState |
| Give feedback | Alert, InlineNotice, Toast, Progress, Spinner, Skeleton |
| Open surfaces | Dialog, Drawer, Popover, Disclosure, Accordion, Tooltip |
| Adjust media | PillSlider, TimelinePill, PlaybackControls, SegmentedPillChooser |

Use stable row keys. A column with a comparator can be sorted. Pagination is one-based. Steps uses a zero-based current index.

```tsx
import { DataTable } from '@ryokr/ui'

const files = [{ name: 'Aurora' }, { name: 'Cherry' }]
export function Files() {
  return <DataTable caption="Files" rows={files} rowKey={file => file.name}
    pageSize={10} columns={[{
      id: 'name', label: 'Name', cell: file => file.name,
      compare: (a, b) => a.name.localeCompare(b.name)
    }]} />
}
```

## Accessibility and interaction

- Give icon-only buttons an `ariaLabel`. Icons are decorative. Use `FluentIcon` with `PATHS` or a named icon. Mount `IconGradientDefs` once for gradient accents.
- Label inputs and sliders. Supply a visible error to Input when invalid. Use arrow keys for sliders and tabs. In a tab list, Home and End jump to the first and last enabled tabs. Tab moves into the panel.
- Mount Dialog or Drawer on demand. Unmount it in `onDismiss` and keep its trigger in the page for focus restoration. Escape dismisses a modal.
- Toast accepts a message. The host controls dismissal. The optional Tooltip host observes titles and pointer or focus events globally. Mount it once and keep essential help visible.
- Honor reduced motion and test custom themes with keyboard navigation and assistive technology. The [examples](https://github.com/ryokr/Orange-UI/tree/main/demo) show controlled state and persisted theme selection.

## Project

[Contributing](https://github.com/ryokr/Orange-UI/blob/main/.github/CONTRIBUTING.md) · [Architecture](https://github.com/ryokr/Orange-UI/blob/main/docs/BONE.md) · [Development](https://github.com/ryokr/Orange-UI/blob/main/docs/GUIDE.md) · [Support](https://github.com/ryokr/Orange-UI/blob/main/.github/SUPPORT.md) · [Security](https://github.com/ryokr/Orange-UI/security/policy)

Source is available under the [MIT license](https://github.com/ryokr/Orange-UI/blob/main/LICENSE). Microsoft Fluent System Icons retain their [separate license](https://github.com/ryokr/Orange-UI/blob/main/fluent-LICENSE.txt). The showcase uses [Barlow](https://github.com/ryokr/Orange-UI/blob/main/demo/public/Barlow-LICENSE.txt) and GSAP. Neither ships in the UI runtime.

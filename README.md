<p align="center">
  <img src="https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/readme/mark.svg" width="82" alt="">
</p>
<h1 align="center">Orange UI</h1>

<p align="center">
  Themeable Preact components with TypeScript, Fluent icons and automatic CSS imports.
</p>

<p align="center">
  <a href="#install"><img src="https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/readme/install.svg" height="44" alt="Install"></a>
  <a href="https://ryokr.github.io/Orange-UI/"><img src="https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/readme/playground.svg" height="44" alt="Playground"></a>
  <a href="https://ryokr.github.io/Orange-UI/#components"><img src="https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/readme/components.svg" height="44" alt="Components"></a>
  <a href="https://ryokr.github.io/Orange-UI/#api"><img src="https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/readme/api.svg" height="44" alt="API reference"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@ryokr/orange-ui"><img alt="@ryokr/orange-ui on npm" src="https://img.shields.io/npm/v/%40ryokr%2Forange-ui?label=npm&amp;color=d84c00"></a>
  <a href="https://github.com/ryokr/Orange-UI/actions/workflows/ci.yml"><img alt="CI status" src="https://github.com/ryokr/Orange-UI/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/ryokr/Orange-UI/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-287b56"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#component-guide">Component guide</a> ·
  <a href="#theming">Theming</a> ·
  <a href="#entry-points-and-ssr">SSR</a> ·
  <a href="#accessibility">Accessibility</a> ·
  <a href="#project">Project</a>
</p>

## Install

```sh
pnpm add @ryokr/orange-ui preact@^11.3.0
```

Use **Preact 11.3 or later in the 11.x series** and a CSS-aware ESM bundler such as Vite. For TypeScript, set `"jsx": "react-jsx"` and `"jsxImportSource": "preact"`.

## Quick start

The browser entry loads the styles for the components you import. Your app supplies the page background, text color and font. No provider is required.

```tsx
import { useState } from 'preact/hooks'
import { Button, Card, PillSlider } from '@ryokr/orange-ui'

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

[Try the slider](https://ryokr.github.io/Orange-UI/#api/PillSlider) · [Browse icons](https://ryokr.github.io/Orange-UI/#icons) · [Explore workspace patterns](https://ryokr.github.io/Orange-UI/#patterns) · [Mobile preview](https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/mobile.png)

[![Orange UI playground with the interactive orange bloom and theme controls](https://raw.githubusercontent.com/ryokr/Orange-UI/main/docs/home.png)](https://ryokr.github.io/Orange-UI/)

## Component guide

Open a component to try it, switch to **Code** for the TSX, or check the props table. Press **/** in the [API reference](https://ryokr.github.io/Orange-UI/#api) to search.

| Task | Starting points |
| --- | --- |
| Arrange content | [Stack](https://ryokr.github.io/Orange-UI/#api/Stack), [Card](https://ryokr.github.io/Orange-UI/#api/Card), [Divider](https://ryokr.github.io/Orange-UI/#api/Divider), [ResponsiveGrid](https://ryokr.github.io/Orange-UI/#api/ResponsiveGrid), [Stat](https://ryokr.github.io/Orange-UI/#api/Stat), [Avatar](https://ryokr.github.io/Orange-UI/#api/Avatar) |
| Collect input | [Input](https://ryokr.github.io/Orange-UI/#api/Input), [TextField](https://ryokr.github.io/Orange-UI/#api/TextField), [NumberField](https://ryokr.github.io/Orange-UI/#api/NumberField), [DateField](https://ryokr.github.io/Orange-UI/#api/DateField), [Select](https://ryokr.github.io/Orange-UI/#api/Select), [MultiSelect](https://ryokr.github.io/Orange-UI/#api/MultiSelect), [TagEditor](https://ryokr.github.io/Orange-UI/#api/TagEditor), [Rating](https://ryokr.github.io/Orange-UI/#api/Rating) |
| Navigate | [Tabs](https://ryokr.github.io/Orange-UI/#api/Tabs), [Steps](https://ryokr.github.io/Orange-UI/#api/Steps), [Breadcrumbs](https://ryokr.github.io/Orange-UI/#api/Breadcrumbs), [Pagination](https://ryokr.github.io/Orange-UI/#api/Pagination), [DropdownMenu](https://ryokr.github.io/Orange-UI/#api/DropdownMenu), [GroupedMenu](https://ryokr.github.io/Orange-UI/#api/GroupedMenu) |
| Present data | [DataTable](https://ryokr.github.io/Orange-UI/#api/DataTable), [DetailList](https://ryokr.github.io/Orange-UI/#api/DetailList), [Badge](https://ryokr.github.io/Orange-UI/#api/Badge), [SearchField](https://ryokr.github.io/Orange-UI/#api/SearchField), [EmptyState](https://ryokr.github.io/Orange-UI/#api/EmptyState) |
| Give feedback | [Alert](https://ryokr.github.io/Orange-UI/#api/Alert), [InlineNotice](https://ryokr.github.io/Orange-UI/#api/InlineNotice), [Toast](https://ryokr.github.io/Orange-UI/#api/Toast), [Spinner](https://ryokr.github.io/Orange-UI/#api/Spinner), [Skeleton](https://ryokr.github.io/Orange-UI/#api/Skeleton) |
| Open surfaces | [Dialog](https://ryokr.github.io/Orange-UI/#api/Dialog), [Drawer](https://ryokr.github.io/Orange-UI/#api/Drawer), [Popover](https://ryokr.github.io/Orange-UI/#api/Popover), [Disclosure](https://ryokr.github.io/Orange-UI/#api/Disclosure), [Accordion](https://ryokr.github.io/Orange-UI/#api/Accordion), [Tooltip](https://ryokr.github.io/Orange-UI/#api/Tooltip) |
| Adjust values | [Progress](https://ryokr.github.io/Orange-UI/#api/Progress), [SliderSettingCard](https://ryokr.github.io/Orange-UI/#api/SliderSettingCard), [PillSlider](https://ryokr.github.io/Orange-UI/#api/PillSlider), [TimelinePill](https://ryokr.github.io/Orange-UI/#api/TimelinePill), [PlaybackControls](https://ryokr.github.io/Orange-UI/#api/PlaybackControls), [SegmentedPillChooser](https://ryokr.github.io/Orange-UI/#api/SegmentedPillChooser) |

[DataTable](https://ryokr.github.io/Orange-UI/#api/DataTable) uses stable row keys and supports sorting on columns with a comparator. Pagination starts at 1. Steps starts at 0.

## Theming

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

## Entry points and SSR

| Import | Behavior |
| --- | --- |
| `@ryokr/orange-ui` | Typed browser modules with CSS. Node resolves the CSS-free ESM bundle for SSR. |
| `@ryokr/orange-ui/unstyled` | Same components without automatic CSS. Existing classes remain. |
| `@ryokr/orange-ui/styles.css` | Full stylesheet, including optional acrylic surfaces. Load once with the unstyled entry. |
| `@ryokr/orange-ui/desktop` | Desktop controls with host CSS, SVG sprites and menu integration. See the [DesktopProvider guide](https://github.com/ryokr/Orange-UI/blob/main/docs/GUIDE.md#desktop-integration). |

For SSR, render with Preact on the server and hydrate with matching props in the browser. Include client styles in the page. CommonJS callers can use dynamic `import()`. There is no separate CommonJS or React build. Native dialog, popover and modern CSS features require current browsers.

## Accessibility

- Give icon-only buttons an `ariaLabel`. Icons are decorative. Use `FluentIcon` with `PATHS` or a named icon. Mount `IconGradientDefs` once for gradient accents.
- Label inputs and sliders. Supply a visible error to Input when invalid. Use arrow keys for sliders and tabs. In a tab list, Home and End jump to the first and last enabled tabs. Tab moves into the panel.
- Mount Dialog or Drawer on demand. Unmount it in `onDismiss` and keep its trigger in the page for focus restoration. Escape dismisses a modal.
- Toast accepts a message. The host controls dismissal. The optional Tooltip host observes titles and pointer or focus events globally. Mount it once and keep essential help visible.
- Honor reduced motion and test custom themes with keyboard navigation and assistive technology. The [examples](https://github.com/ryokr/Orange-UI/tree/main/demo) show controlled state and persisted theme selection.

## Project

[Contributing](https://github.com/ryokr/Orange-UI/blob/main/.github/CONTRIBUTING.md) · [Architecture](https://github.com/ryokr/Orange-UI/blob/main/docs/BONE.md) · [Development](https://github.com/ryokr/Orange-UI/blob/main/docs/GUIDE.md) · [Support](https://github.com/ryokr/Orange-UI/blob/main/.github/SUPPORT.md) · [Security](https://github.com/ryokr/Orange-UI/security/policy)

Source is available under the [MIT license](https://github.com/ryokr/Orange-UI/blob/main/LICENSE). Microsoft Fluent System Icons retain their [separate license](https://github.com/ryokr/Orange-UI/blob/main/fluent-LICENSE.txt). The showcase uses [Barlow](https://github.com/ryokr/Orange-UI/blob/main/demo/public/Barlow-LICENSE.txt) and GSAP. Neither ships in the UI runtime.

The playground tracks `main`. Check [npm](https://www.npmjs.com/package/@ryokr/orange-ui) for the published version and the [changelog](https://github.com/ryokr/Orange-UI/blob/main/CHANGELOG.md) for upcoming changes.

[Back to top ↑](#orange-ui)

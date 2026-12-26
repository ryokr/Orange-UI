# Contributor guide

Use Node 24 and pnpm 12.23.0. Run these commands from the repository root.

    pnpm install --frozen-lockfile
    pnpm dev

The demo runs through Vite. Changes in demo/ reload directly. After changing src/, run pnpm build again to regenerate package exports.

## Add a component

1. Create a typed TSX module in src/components/ui/. Prefer native controls, descriptive accessible names and controlled values with explicit callbacks. Keep browser globals out of server rendering.
2. Export its public names in the UI barrel. Add the module to the matching group in scripts/styles.mjs. Import new CSS groups in src/styles/styles.css too. Use existing palette, surface and focus tokens.
3. Add a working example under demo/ and exercise it with mouse, keyboard, both themes and reduced motion. Use tests/ui.test.mjs for SSR and deterministic edge cases and tests/smoke.mjs for Edge interactions.
4. Run pnpm format on a clean branch and review the diff. Run pnpm check with Edge installed or set BROWSER_CHANNEL=chrome for installed Chrome. The check includes lint, build, type checks, browser tests, bundle isolation, unit tests and a package dry run.
5. Review the generated declaration in dist/components/ui/. Keep the public examples and API guide in sync. Never edit dist directly.

See [BONE.md](BONE.md) for module boundaries.

## Showcase changes

Edit demo/Landing.tsx and demo/landing.css for the hero and playground. The motion, color and icon chapters live in demo/Exhibits.tsx and demo/exhibits.css. Use transform and opacity in the GSAP media context. Revert animation state on teardown and keep the reduced-motion experience usable. Check that wheel and swipe navigation carries the same live hero past the footer, including reduced motion and leaving the home route. The API route is generated from declarations on each build. Change component types at their source. For each component, export a self-contained ExportNameDemo function with a one-sentence JSDoc summary in demo/examples.tsx. Use named imports. Run pnpm build after edits to refresh the copyable source, then verify Preview and Code at #api/ExportName. Use pnpm screenshots after a build to refresh the README images from the standalone site.
See [RELEASE.md](RELEASE.md) for the fixed 4.0.x version sequence. The version command never creates a commit or tag.
The spread slider controls the artwork. Rotation is opt-in and pauses when the artwork leaves the viewport. Keep pointer movement free of layout reads and animation writes. Test mobile width, reduced motion, dark mode, tab focus and palette changes after visual edits.
The browser suite runs axe-core across all five showcase routes at mobile and desktop sizes. It also checks real keyboard, pointer, focus and reduced-motion behavior. Pair these checks with manual accessibility review.

Verify that choosing an API export keeps the current search. The Pill variants group includes horizontal, vertical, compact, setting, timeline and read-only progress examples.

Use SearchField controls to name the results region by ID. PillSlider keyboardStep changes arrow increments independently from pointer input. Set ariaValueText for units and wheelRef for an external wheel target. PlaybackControls shows seek buttons only when their callbacks are supplied. Button onIntent runs on pointer entry and focus, so keep it idempotent. Dialog exiting disables interaction during dismissal. Unmount after the exit animation, immediately for reduced motion.

Use GroupedMenu for commands and DropdownMenu for selecting one value. Give sections and items stable IDs. Set checked for a toggle and keepOpen for repeated actions. Arrow keys move between enabled items, Home and End move to the edges and Escape returns focus to the trigger.

## Desktop integration

Import DesktopProvider and controls from `@ryokr/orange-ui/desktop`. Pass a stable value such as `{ sprite: () => '/icons.svg' }` to the provider in each window. The sprite needs regular and filled symbols named after the glyph IDs in src/desktop/names.ts. Supply styles for the desktop classes. DropdownMenu requires choices.active and choices.open. Optional host callbacks provide scrollbars, overlay bounds, pending edits and toast state. Use the same entry for previewRef and Tooltip so both share the preview registry.

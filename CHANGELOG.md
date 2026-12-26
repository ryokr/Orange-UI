# Changelog

## 4.0.3 (unreleased)

- Renamed the package to `orange-ui`. Replace the package name in dependencies and imports, keeping subpaths such as `/desktop` and `/unstyled` unchanged.

## 4.0.2

- Added `@ryokr/ui/desktop` for Preact apps that supply their own CSS and icon sprites. DesktopProvider connects menus, scrollbars, overlays and notifications. The default entry remains unchanged.

## 4.0.1 (2026-12-26)

- Added [GroupedMenu](https://ryokr.github.io/Orange-UI/#api/GroupedMenu) with labeled sections, checkable actions, keyboard navigation and focus restoration.
- Added optional 10-second rewind and 30-second forward actions to PlaybackControls. PillSlider now supports separate keyboard increments, an external wheel target and accessible value descriptions.
- Added Button intent callbacks, SearchField result associations and Dialog exit states. Improved tooltip placement and toast dismissal.
- Updated form controls, navigation and hover styles. Progress now uses the shared pill track with a progressbar role. If you target the native progress element in CSS or tests, use the progressbar role instead.
- Added searchable API previews with copyable TSX examples, responsive navigation and smoother showcase animations.

## 4.0.0 (2026-12-20)

- Improved native button attribute forwarding, tab focus targeting, invalid input handling and keyboard focus indicators.
- Added a searchable type reference, animated playground, theme controls and mobile previews.
- Added server rendering, clean consumer, packaging and browser checks. Updated the source license to MIT and retained the Fluent icon notice.
- Started the 4.0.x numbering convention. No component import migration is required from 0.3.1.

## 0.3.1

Added release archive integrity verification. The component API matches 0.3.0.

## 0.3.0

Published the Preact library with automatic CSS imports, form controls, overlays, sortable tables, navigation, media controls and Fluent icons.

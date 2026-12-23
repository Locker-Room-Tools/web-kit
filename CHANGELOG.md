# Changelog

## 0.2.0

### Breaking changes

- Removed the `ProductSwitcher.astro` export and the `current` prop on Brand. ProductLayout and the mobile DocsFooter now link to **All products**.
- ProductLayout reserves `id="main"` for keyboard navigation. Rename conflicting IDs in page content.

See the [migration guide](manual/src/content/docs/migration.md) for the upgrade from 0.1.1.

### Added

- DocsPagination wraps Starlight pagination with a link to the product directory.
- The optional `llms()` integration builds a documentation index from the Starlight collection.
- The [Manual](https://kit.lockertools.org/) includes an API reference and a runnable three-page Astro example.

### Fixed

- Package checks and the publish workflow read both npm 11 and npm 12 pack reports.
- Improved keyboard navigation, active link visibility and search shortcut labels.
- Quick Install exposes dialog attributes only when the browser can open the dialog.

## 0.1.1

- Hide inactive Setup controls until scripts bind them. All commands remain readable without JavaScript.

## 0.1.0

- Initial public release with Astro layouts, theme controls, Starlight navigation, installation guides and release components.

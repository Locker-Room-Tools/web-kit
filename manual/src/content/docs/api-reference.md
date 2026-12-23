---
title: API reference
description: Look up public import paths, required props, defaults, slots and runtime dependencies for LRT Web Kit.
---
Start with the [complete example](../examples/) to see the pieces together. This reference covers the 0.2 API. On 0.1.1, Brand still requires `current`, and DocsPagination and llms are unavailable.

Import Astro components as default exports. Props are required strings unless marked optional or given another type. Unlisted slots have no effect. Every optional `home` defaults to `import.meta.env.BASE_URL` and must end in a slash.

## Product pages

### ProductLayout

`@locker-room-tools/web-kit/ProductLayout.astro`

- `name`, `icon`, `repo`, `title`, `description` supply product identity, favicon, GitHub repository URL without a trailing slash and page metadata. Set Astro's `site` for canonical URLs.
- `overview?: boolean` defaults to false (Changelog, article). Use true for Overview and website metadata. Navigation appends `docs/` and `changelog/` to optional `home`.
- Slots include `brand` in the header, `head` for extra metadata and the default slot inside the main landmark. The layout includes both theme components. Load [theme CSS](#theme) separately.

### Brand

`@locker-room-tools/web-kit/Brand.astro`

Pass `name`, `icon` and optional `home` for the product link. The default slot supplies the mark inside the studio link. See [Brand migration](../product-layout/#brand).

### WorldsHero

`@locker-room-tools/web-kit/WorldsHero.astro`

Pass `name`, `pitch`, the quick start URL `guide`, scene URLs `light` and `dark`, and a shared `alt` (empty for decoration). The `wordmark` slot falls back to `name`. The default slot adds actions. Use one [hero](../worlds-hero/) per page.

## Installation

### QuickInstall

`@locker-room-tools/web-kit/QuickInstall.astro`

Pass `product`, `icon`, `installation` (fallback link) and `guide` (Continue setup destination). Put the controls in the default slot. Render one [dialog](../quick-install/) per page.

### Setup

`@locker-room-tools/web-kit/Setup.astro`

- `group` is a page-unique ID prefix and query key. `label` names the method selector.
- `options: readonly Option[]` needs at least one entry with a unique, nonempty ID per method. Use URL-safe IDs. The default slot goes between the selector and commands.
- `promo?: boolean` defaults to false. Set it to true to omit checks in the dialog.

```ts
type Option = {
  id: string
  name: string
  file: string
  code: string
  hint: string
  check?: string
}
```

### bindSetup

`@locker-room-tools/web-kit/setup`

```ts
import { bindSetup } from '@locker-room-tools/web-kit/setup'

bindSetup(root, { initial, onSelect })
```

Call once per rendered [Setup](../setup/) root (`HTMLElement` with `data-setup`) in a browser script. Returns `void`. Omit the second argument to read the group query parameter and use no callback.

- `initial?: string | null` overrides the query when non-null. Missing or unknown selections fall back to the first option.
- `onSelect?: (id: string) => void` runs on initialization and each selection. Inside QuickInstall the helper updates the guide URL. Without binding, all commands remain visible.

## Releases

Pass plain objects in display order. These shapes describe data supplied by your site. The package exports no named Option or Release type.

```ts
type Release = {
  tag: string
  date: string // ISO date
  when: string // Display date
  title: string
  summary: string
  prerelease?: boolean
  archive?: boolean
  breaking?: boolean
}
```

### Journal

`@locker-room-tools/web-kit/Journal.astro`

[Journal](../journal/) takes newest-first `releases: readonly Release[]`, a `changelog` URL and `notesUrl: (tag: string) => string`. It shows up to three stable, non-archived releases and renders nothing when none qualify. Optional `artwork` is an Astro component called without props for the featured release. Omit for a full-width summary.

### Timeline

`@locker-room-tools/web-kit/Timeline.astro`

- Pass `items: readonly Release[]` for this page and `notesUrl: (tag: string) => string`. [Timeline](../timeline/) supplies its own heading.
- Optional `latestTag` marks the matching release. No entry is marked latest by default.
- `start?: number` defaults to zero. `count?: number` defaults to `items.length`. Supply the offset and total filtered count when using optional `newer` and `older` links.
- Optional `filterHref` links to the opposite filter. `all?: boolean` indicates whether pre-releases are included (off by default). The site filters and slices the records.

### ReleaseMeta

`@locker-room-tools/web-kit/ReleaseMeta.astro`

Pass `release: Release` and optional `latestTag` for status labels. `hideDate?: boolean` defaults to false. Enable it when the surrounding entry already displays the date.

## Theme

### Stylesheet

`@locker-room-tools/web-kit/theme.css`

Import once and define `--accent` for both themes. The stylesheet provides `--base`, `--surface`, `--ink`, `--sub`, `--rule` and Starlight color mappings. See [colors](../colors/).

### ThemeProvider

`@locker-room-tools/web-kit/ThemeProvider.astro`

No props or slots. Place in the document head. It sets `data-theme` on the root from the saved `lrt-theme` value or the system preference.

### ThemeButton

`@locker-room-tools/web-kit/ThemeButton.astro`

No props or slots. The button switches between light and dark, synchronizes other buttons and saves the choice when storage is available. See the [standalone theme example](../installation/).

## Starlight

Use [Starlight overrides](../starlight/) for navigation. Standalone Astro pages can omit Starlight.

### DocsHeader

`@locker-room-tools/web-kit/DocsHeader.astro`

- Optional `home` sets the product root. `active?: boolean` defaults to true for Docs.
- `matches?: [string, string][]` defaults to an empty list. Each [search shortcut](../docs-navigation/#search-shortcuts) pairs a normalized lowercase query with a trusted path relative to the Astro base.
- Slots are `brand`, `search` (Starlight Search) and `social` (desktop). Includes ThemeButton.

### DocsFooter

`@locker-room-tools/web-kit/DocsFooter.astro`

Optional `home` sets the product root. The default slot follows the mobile navigation links. Use in MobileMenuFooter.

### DocsPagination

`@locker-room-tools/web-kit/DocsPagination.astro`

No props or slots. Requires Starlight's Pagination component and route context. Adds All products after the previous and next links.

### llms

`@locker-room-tools/web-kit/llms`

Named export `llms(): AstroIntegration`. Add it once to Astro's integrations with a configured `site` and Starlight docs collection. It prerenders [llms.txt](../llms/) and skips drafts, 404 and noindex pages.

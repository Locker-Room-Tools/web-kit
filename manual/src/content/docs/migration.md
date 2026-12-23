---
title: Migrate to 0.2.0
description: Upgrade from Web Kit 0.1.1, remove ProductSwitcher and connect the Starlight directory link.
---

Version 0.2.0 removes the header product menu. Sites using only Setup, release components or the theme can keep their existing imports.

## Upgrade the dependency

After publication, run this in the site's package directory and commit both npm manifests with the migration.

```sh
npm install --save-exact @locker-room-tools/web-kit@0.2.0
```

## Required changes

1. Remove imports and uses of `@locker-room-tools/web-kit/ProductSwitcher.astro`. The package no longer exports that path.
2. Remove `current` from [Brand](../product-layout/#brand) and any wrapper forwarding it. Keep the product icon, name, optional home URL and wordmark.
3. If you already use `id="main"` inside ProductLayout, rename that ID and update its links. The layout now owns the skip target.

```diff
-<Brand current="synod" name="Synod" icon={icon}>
+<Brand name="Synod" icon={icon}>
   <Wordmark />
 </Brand>
```

Replace assertions for `nav#products` with checks for an **All products** link to `https://lockertools.org/products/` in each footer. Remove menu-specific styles. Delete icons under `public/products/` only after checking for other references. Keep the product favicon and social images.

## Restore directory access

ProductLayout and DocsFooter now include **All products** automatically. To show it after the previous and next links on Starlight articles, add this entry to the existing `components` map in `astro.config.mjs`.

```js
Pagination: '@locker-room-tools/web-kit/DocsPagination.astro',
```

Keep your Header and MobileMenuFooter adapters. If you already override Pagination, preserve your custom behavior and add a [directory link](https://lockertools.org/products/) there instead. See [Starlight configuration](../starlight/#theme-overrides).

## Optional documentation index

To generate [llms.txt](../llms/), set Astro's `site`, import `{ llms }` from `@locker-room-tools/web-kit/llms` and add `llms()` to the integrations array. Skip this step if your site already serves that route or has no Starlight docs collection.

## Verify the upgrade

- Run the site's checks and production build. Check the overview, docs and changelog in both themes.
- Tab to **Skip to content** and activate it. Check the directory link in the footer and mobile menu.
- Open **Install**, switch methods and follow **Continue setup**. With JavaScript disabled, **Install** should link directly to the installation page.
- Check search and a release link. If you enabled the index, compare its URLs with the canonical documentation URLs.

To roll back, revert the migration and both dependency files together, then run `npm ci`.

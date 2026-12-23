---
title: Theme provider
description: Apply a saved theme or system preference before the site renders.
---
The provider runs in the document head and sets `data-theme` on the root element before the content renders.

## Usage

```astro
---
import ThemeProvider from '@locker-room-tools/web-kit/ThemeProvider.astro';
---
<head>
  <ThemeProvider />
</head>
```

Render the provider once per page. It takes no props. Use the [Starlight override](../starlight/) for documentation routes.

## Initial choice

| Stored value for `lrt-theme` | Initial theme |
| --- | --- |
| `light` or `dark` | The saved selection |
| Missing, invalid or unavailable | System color preference |

The provider reads the system preference when the document loads. Use the [theme button](../theme-button/) to change the selection later.

## Scope

Storage is scoped to the current origin. A choice persists between the overview and docs on the same host. Moving to a different product subdomain starts with that origin's preference.

## Verify

Change the theme in the header and reload. The selected theme should appear immediately. In a fresh browser profile with no saved preference, check that the first load matches the system theme.

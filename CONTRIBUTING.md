# Contributing to LRT Web Kit

Start a branch from `dev`, use Conventional Commits and open a pull request back to `dev`. Include a Manual example when changing a component's public API.

## Local checks

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run check
npm test
npm run check:manual
npm run test:manual
npx playwright install --only-shell chromium
npm run test:a11y
```

The fixture builds under `/preview/` to catch broken base paths. The package test checks the npm file list. Run `npm run dev` to explore the Manual locally or `npm run preview` after the Manual build to test search.

The accessibility check serves the built Manual on loopback. It scans articles, standalone previews and open install dialogs with axe-core in light and dark Chromium at 320 and 1280 CSS pixels. It also checks keyboard navigation, focus return, theme persistence and the installation fallback without JavaScript. On Linux, add `--with-deps` to the browser install command if system dependencies are missing.

Review layout, focus visibility and text contrast in context when changing styles. Automated checks cannot verify all accessibility requirements.

For a site integration test, run `npm pack` and install the printed archive in a disposable copy of the site. Keep local archive paths out of public branches.

## Releases

Cut `release/vX.Y.Z` from `dev` and open a pull request into `main`. Start urgent fixes from `main` on a `hotfix/` branch. Bring release and hotfix changes back into `dev` after merging.

Follow the [release checklist](RELEASING.md). Pushes to `main` deploy the [Manual](https://kit.lockertools.org/) after checks pass. Publishing to npm requires a separate manual workflow.

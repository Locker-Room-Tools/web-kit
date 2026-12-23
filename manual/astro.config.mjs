import { defineConfig } from 'astro/config';
import { llms } from '@locker-room-tools/web-kit/llms';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://kit.lockertools.org',
  redirects: { '/product-switcher': '/product-layout/#brand' },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    llms(),
    sitemap({ filter: page => !new URL(page).pathname.startsWith('/preview/') }),
    starlight({
      title: 'LRT Web Kit',
      expressiveCode: { defaultProps: { wrap: true } },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/manual.css'],
      components: {
        Pagination: '@locker-room-tools/web-kit/DocsPagination.astro',
        Header: './src/components/Header.astro',
        ThemeProvider: '@locker-room-tools/web-kit/ThemeProvider.astro',
        ThemeSelect: '@locker-room-tools/web-kit/ThemeButton.astro',
      },
      sidebar: [
        { label: 'Getting started', items: [{ slug: '', label: 'Overview' }, 'installation', 'migration', 'examples', 'api-reference'] },
        { label: 'Foundations', items: ['colors', 'typography'] },
        { label: 'Layouts', items: ['product-layout', 'worlds-hero', 'docs-navigation'] },
        { label: 'Components', items: ['quick-install', 'setup', 'journal', 'timeline', 'theme-button', 'theme-provider'] },
        { label: 'Integration', items: ['starlight', 'llms'] },
      ],
    }),
  ],
});

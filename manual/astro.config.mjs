import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'LRT Web Kit',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/manual.css'],
      components: {
        Header: './src/components/Header.astro',
        ThemeProvider: '@locker-room-tools/web-kit/ThemeProvider.astro',
        ThemeSelect: '@locker-room-tools/web-kit/ThemeButton.astro',
      },
      head: [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }],
      sidebar: [
        { label: 'Getting started', items: [{ slug: '', label: 'Overview' }, 'installation'] },
        { label: 'Foundations', items: ['colors', 'typography'] },
        { label: 'Layouts', items: ['product-layout', 'worlds-hero', 'docs-navigation'] },
        { label: 'Components', items: ['product-switcher', 'quick-install', 'setup', 'journal', 'timeline', 'theme-button', 'theme-provider'] },
        { label: 'Integration', items: ['starlight'] },
      ],
    }),
  ],
});

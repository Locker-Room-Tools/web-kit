import { fileURLToPath } from 'node:url';

/** @returns {import('astro').AstroIntegration} */
export function llms() {
  return {
    name: '@locker-room-tools/web-kit/llms',
    hooks: {
      'astro:config:setup'({ injectRoute }) {
        injectRoute({
          pattern: '/llms.txt',
          entrypoint: fileURLToPath(new URL('./llms-endpoint.ts', import.meta.url)),
          prerender: true,
        });
      },
    },
  };
}

import { base, trailingSlash } from 'astro:config/server';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

const line = (text: string) => text.replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set Astro’s site URL to generate absolute links in llms.txt.');

  const docs = await getCollection('docs', ({ id, data }) =>
    id !== '404' && !data.draft && !data.head.some(({ tag, attrs }) =>
      tag === 'meta' && attrs?.name === 'robots' && /\b(noindex|none)\b/i.test(String(attrs.content))
    )
  );
  const root = base.replace(/\/$/, '') + '/';
  const links = docs.map(({ id, data }) => {
    const slug = id.replace(/(^|\/)index$/, '');
    const suffix = slug && trailingSlash !== 'never' ? '/' : '';
    const url = new URL(site.origin);
    url.pathname = root + slug + suffix;
    const title = line(data.title).replace(/[\\[\]]/g, '\\$&');
    const description = line(data.description ?? '');
    const href = url.href.replaceAll('(', '%28').replaceAll(')', '%29');
    return `- [${title}](${href})${description ? ': ' + description : ''}`;
  }).sort();

  return new Response(`# ${site.hostname}\n\n## Documentation\n\n${links.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

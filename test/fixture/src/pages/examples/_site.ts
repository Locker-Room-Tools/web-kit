import './_theme.css';

export const home = import.meta.env.BASE_URL + 'examples/';
export const repo = 'https://github.com/withastro/astro';
export const name = 'Astro';
export const tile = (color: string) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <path fill="${color}" d="M16 1 31 30 16 22 1 30Z"/>
  </svg>`
);
export const icon = tile('#8054de');
export const releases = [
  { tag: 'astro@5.0.0', date: '2024-12-03', when: 'Dec 3, 2024',
    title: 'Content Layer', summary: 'Load content from local or remote sources.' },
  { tag: 'astro@4.0.0', date: '2023-12-05', when: 'Dec 5, 2023',
    title: 'Dev toolbar', summary: 'Inspect islands while developing a page.' },
];
export const notesUrl = (tag: string) => repo + '/releases/tag/' + encodeURIComponent(tag);

// Starlight separates the label and shortcut keys visually with flex gaps.
// Keep the words separate in the DOM and in the accessible name as well.
const search = document.querySelector<HTMLButtonElement>('site-search [data-open-modal]');
const shortcut = search?.querySelector('kbd');
if (search?.ariaLabel && shortcut) {
  shortcut.before(' ');
  shortcut.querySelector('kbd')?.after(' ');
  search.ariaLabel += ' ' + shortcut.textContent.trim();
}

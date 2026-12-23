// Starlight renders the platform-specific shortcut separately from the search label.
const search = document.querySelector<HTMLButtonElement>('site-search [data-open-modal]');
if (search?.ariaLabel) {
  const keys = Array.from(search.querySelectorAll('kbd kbd'), key => key.textContent);
  search.ariaLabel = [search.ariaLabel, ...keys].join(' ');
}

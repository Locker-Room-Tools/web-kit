// The manual and its live preview share an origin but run in separate documents.
window.addEventListener('storage', ({ key, newValue }) => {
  if (key !== 'lrt-theme' || (newValue !== 'dark' && newValue !== 'light')) return;
  if (document.documentElement.dataset.theme !== newValue) {
    const button = document.querySelector<HTMLButtonElement>('[data-theme-button]');
    if (button) button.click();
    else document.documentElement.dataset.theme = newValue;
  }
});

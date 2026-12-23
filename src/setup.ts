/** Bind after inserting any guide templates. Product rules run after the selection changes. */
export function bindSetup(root: HTMLElement, {
  initial,
  onSelect,
}: {
  initial?: string | null;
  onSelect?: (id: string) => void;
} = {}) {
  const group = root.dataset.setup!;
  const controls = root.querySelector<HTMLElement>('[role="group"]')!;
  const buttons = Array.from(controls.querySelectorAll('button'));
  const panels = root.querySelectorAll<HTMLElement>('[data-option]');
  const guide = root.closest('#quick-install')?.querySelector<HTMLAnchorElement>('.guide');
  function select(id: string) {
    for (const button of buttons) button.ariaPressed = String(button.value === id);
    for (const panel of panels) panel.hidden = panel.dataset.option !== id;
    if (guide) {
      const url = new URL(guide.href);
      url.searchParams.set(group, id);
      guide.href = url.href;
    }
    onSelect?.(id);
  }

  for (const button of buttons) button.addEventListener('click', () => select(button.value));
  const requested = initial ?? new URLSearchParams(location.search).get(group);
  select(buttons.find(button => button.value === requested)?.value ?? buttons[0].value);
  controls.hidden = false;
  for (const panel of panels) {
    const copy = panel.querySelector<HTMLButtonElement>('.copy')!;
    const code = panel.querySelector('code')!;
    const status = copy.querySelector('span')!;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.textContent ?? '');
        status.textContent = 'Copied';
      } catch {
        window.getSelection()?.selectAllChildren(code);
        status.textContent = 'Selected';
      }
      setTimeout(() => { status.textContent = 'Copy'; }, 1800);
    });
  }
}

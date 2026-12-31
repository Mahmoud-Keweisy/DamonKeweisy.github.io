/** Closes the phone menu once a section is chosen. */
export function openMenuLinks() {
  const menu = document.getElementById('menu');
  menu?.addEventListener('click', (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest('a') &&
      menu.matches(':popover-open')
    )
      menu.hidePopover();
  });
}

export function preparePrint() {
  const button = document.querySelector<HTMLButtonElement>('[data-print]');
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', () => window.print());
}

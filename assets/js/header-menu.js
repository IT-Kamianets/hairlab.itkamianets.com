export function initHeaderMenu() {
  const header = document.querySelector('.site-header');
  const button = header.querySelector('.menu-toggle');
  const panel = document.getElementById('header-menu');
  const compact = matchMedia('(max-width: 1200px)');
  let open = false;

  function setOpen(value, restoreFocus = false) {
    open = compact.matches && value;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.hidden = compact.matches && !open;
    if (restoreFocus) button.focus();
  }

  button.addEventListener('click', () => setOpen(!open));
  panel.addEventListener('click', event => {
    if (event.target.closest('a[href]') && compact.matches) setOpen(false, true);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) { setOpen(false, true); }
  });
  document.addEventListener('click', event => {
    if (open && !header.contains(event.target)) setOpen(false);
  });
  header.addEventListener('focusout', event => {
    if (open && event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  window.addEventListener('hashchange', () => setOpen(false));
  compact.addEventListener('change', () => {
    const focusWillHide = compact.matches && panel.contains(document.activeElement);
    setOpen(false, focusWillHide);
  });
  setOpen(false);
}

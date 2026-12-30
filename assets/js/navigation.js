const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Scrolls to an element and moves focus there, without adding a hash to the address bar. */
export function goTo(target) {
  target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  if (!target.matches('a, button, input, summary')) target.tabIndex = -1;
  target.style.outline = target.tabIndex === -1 ? 'none' : '';
  target.focus({ preventScroll: true });
}

export function initNavigation() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const links = [...document.querySelectorAll('#nav li a')];

  const setMenu = (open) => {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => header.classList.contains('is-open');

  toggle.addEventListener('click', () => setMenu(!isOpen()));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setMenu(false);
    toggle.focus();
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !header.contains(event.target)) setMenu(false);
  });
  header.addEventListener('focusout', (event) => {
    if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  matchMedia('(min-width: 58.001rem)').addEventListener('change', () => setMenu(false));

  // In-page links. Case study links also open the entry they point to.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    if (target instanceof HTMLDetailsElement) {
      target.dispatchEvent(new CustomEvent('case:open', { bubbles: true }));
      target.open = true;
      goTo(target.querySelector('summary'));
    } else {
      goTo(target);
    }
  });

  const onScroll = () => header.classList.toggle('is-stuck', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // The current section is the last one whose top has passed the upper third of the screen.
  const sections = [...document.querySelectorAll('main > section')];
  const mark = () => {
    const line = innerHeight / 3;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections.findLastIndex((section) => section.getBoundingClientRect().top <= line);
    if (atEnd) current = sections.length - 1;
    const id = sections[current]?.id;
    links.forEach((link) => {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; mark(); });
  }, { passive: true });
  mark();
}

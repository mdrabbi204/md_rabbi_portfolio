/** Accessible tabs with arrow-key support for every [data-tabs] block. */
const MOVES = { ArrowRight: 1, ArrowLeft: -1 };

export function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab) => tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).classList.toggle('is-active', active);
    });

    root.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) select(tab);
    });
    root.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      let next;
      if (event.key in MOVES) next = (index + MOVES[event.key] + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
    });
  });
}

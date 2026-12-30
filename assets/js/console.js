/** Hero console: an accessible tab list with arrow-key support. */
export function initConsole() {
  const root = document.getElementById('console');
  const tabs = [...root.querySelectorAll('[role="tab"]')];

  root.querySelectorAll('pre').forEach((pre) => {
    pre.querySelectorAll('.line').forEach((line, i) => line.style.setProperty('--n', i));
  });

  const select = (tab) => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).classList.toggle('is-active', active);
    });
  };

  const moves = { ArrowRight: 1, ArrowLeft: -1 };
  root.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) select(tab);
  });
  root.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    let next;
    if (event.key in moves) next = (index + moves[event.key] + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    select(tabs[next]);
    tabs[next].focus();
  });
}

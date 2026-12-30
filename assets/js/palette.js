import { goTo } from './navigation.js';

/** Ctrl+K search over sections, professional systems and quick actions, built from the page itself. */
export function initPalette() {
  const dialog = document.getElementById('palette');
  const input = document.getElementById('paletteInput');
  const list = document.getElementById('paletteList');
  const empty = document.getElementById('paletteEmpty');
  const click = (id) => () => document.getElementById(id).click();
  const open = (url) => () => window.open(url, '_blank', 'noopener');
  const link = (text) => [...document.querySelectorAll('.contact__links a')].find((a) => a.textContent.includes(text)).href;

  const items = [
    ...[...document.querySelectorAll('#nav li a')].map((a) => ({ label: a.textContent, kind: 'Section', run: () => goTo(document.querySelector(a.hash)) })),
    { label: 'Download resume', kind: 'Action', run: () => document.querySelector('#nav [download]').click() },
    { label: 'Copy email address', kind: 'Action', run: () => { goTo(document.getElementById('contact')); click('copyEmail')(); } },
    { label: 'Switch theme', kind: 'Action', run: click('themeToggle') },
    { label: 'Open GitHub', kind: 'Link', run: open(link('GitHub')) },
    { label: 'Open LinkedIn', kind: 'Link', run: open(link('LinkedIn')) },
    ...[...document.querySelectorAll('.project')].map((el) => ({ label: el.querySelector('h3').textContent, kind: 'Project', run: () => goTo(el) })),
    ...[...document.querySelectorAll('#ledger details')].map((el) => ({
      label: el.querySelector('.ledger__title').textContent,
      kind: 'System',
      run: () => {
        el.dispatchEvent(new CustomEvent('case:open', { bubbles: true }));
        el.open = true;
        goTo(el.querySelector('summary'));
      },
    })),
  ];
  let results = [];
  let active = 0;

  const highlight = (index) => {
    active = index;
    [...list.children].forEach((row, i) => row.setAttribute('aria-selected', String(i === active)));
    const row = list.children[active];
    if (row) { input.setAttribute('aria-activedescendant', row.id); row.scrollIntoView({ block: 'nearest' }); }
    else input.removeAttribute('aria-activedescendant');
  };

  const render = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    results = items.filter((item) => words.every((word) => `${item.label} ${item.kind}`.toLowerCase().includes(word)));
    list.replaceChildren(...results.map((item, i) => {
      const row = document.createElement('li');
      row.id = `option-${i}`;
      row.setAttribute('role', 'option');
      const kind = document.createElement('span');
      kind.textContent = item.kind;
      row.append(item.label, kind);
      return row;
    }));
    empty.hidden = results.length > 0;
    highlight(0);
  };

  const show = () => { input.value = ''; render(); dialog.showModal(); };
  const run = (item) => {
    dialog.close();
    item?.run();
  };

  document.getElementById('paletteOpen').addEventListener('click', show);
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) dialog.close(); else show();
    }
  });
  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length) highlight((active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (results[active]) run(results[active]);
    }
  });
  list.addEventListener('click', (event) => {
    const row = event.target.closest('li');
    if (row) run(results[[...list.children].indexOf(row)]);
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
}

/** Category filter and "show all" for the list of professional systems. */
const INITIAL = 5;

export function initProjects() {
  const bar = document.getElementById('filters');
  const status = document.getElementById('filterStatus');
  const showAll = document.getElementById('showAll');
  const items = [...document.querySelectorAll('#ledger > li')];
  const buttons = [...bar.querySelectorAll('button')];
  let filter = 'all';
  let expanded = false;

  const render = () => {
    const matches = items.filter((item) => filter === 'all' || item.dataset.categories.split(' ').includes(filter));
    const visible = filter === 'all' && !expanded ? matches.slice(0, INITIAL) : matches;
    items.forEach((item) => { item.hidden = !visible.includes(item); });
    showAll.hidden = visible.length === matches.length;
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    return visible.length;
  };

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    filter = button.dataset.filter;
    status.textContent = `Showing ${render()} of ${items.length} systems`;
  });

  showAll.addEventListener('click', () => {
    expanded = true;
    render();
    items[INITIAL].querySelector('summary').focus();
  });

  // A case study opened from elsewhere on the page must not stay hidden.
  document.addEventListener('case:open', (event) => {
    if (!event.target.closest('li').hidden) return;
    filter = 'all';
    expanded = true;
    render();
  });

  bar.hidden = false;
  render();
}

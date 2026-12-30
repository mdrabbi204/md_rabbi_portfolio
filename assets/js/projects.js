/** Category filter for the list of professional systems. */
export function initProjects() {
  const bar = document.getElementById('filters');
  const status = document.getElementById('filterStatus');
  const items = [...document.querySelectorAll('#ledger > li')];
  const buttons = [...bar.querySelectorAll('button')];
  bar.hidden = false;

  const apply = (filter) => {
    let shown = 0;
    items.forEach((item) => {
      const match = filter === 'all' || item.dataset.categories.split(' ').includes(filter);
      item.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    status.textContent = `Showing ${shown} of ${items.length} systems`;
  };

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) apply(button.dataset.filter);
  });

  // A case study opened from elsewhere on the page must not stay filtered out.
  document.addEventListener('case:open', (event) => {
    if (event.target.closest('li').hidden) apply('all');
  });
}

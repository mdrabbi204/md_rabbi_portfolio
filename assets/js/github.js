/**
 * Adds "Updated" dates from the public GitHub API to the project cards.
 * The cards are complete without them, so a failure only leaves the dates out.
 */
const CACHE_KEY = 'github-updated';
const CACHE_MS = 60 * 60 * 1000;

function readCache() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    return cached && Date.now() - cached.time < CACHE_MS ? cached.dates : null;
  } catch {
    return null;
  }
}

/** @returns {Promise<Record<string, string>>} Repository name to last push date. */
async function fetchDates(user) {
  const cached = readCache();
  if (cached) return cached;
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  const dates = Object.fromEntries((await response.json()).map((repo) => [repo.name, repo.pushed_at]));
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), dates })); } catch { /* storage unavailable */ }
  return dates;
}

const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' });

export function initGitHub() {
  const root = document.getElementById('repos');
  const status = document.getElementById('repoStatus');

  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    status.textContent = 'Loading update dates…';
    try {
      const dates = await fetchDates(root.dataset.user);
      root.querySelectorAll('[data-repo]').forEach((card) => {
        const date = dates[card.dataset.repo];
        if (date) card.querySelector('[data-updated]').textContent = `Updated ${month.format(new Date(date))}`;
      });
      status.textContent = '';
    } catch {
      status.textContent = 'Update dates are unavailable right now.';
    }
  }, { rootMargin: '400px' });
  observer.observe(root);
}

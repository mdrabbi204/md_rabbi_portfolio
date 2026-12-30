/**
 * Adds live details from the public GitHub API to the repository list.
 * The list itself is in the HTML, so it still works if GitHub is unavailable.
 */
const CACHE_KEY = 'github-repos';
const CACHE_MS = 60 * 60 * 1000;

/** @typedef {{ name: string, url: string, language: string | null, description: string | null, pushed: string }} Repo */

function readCache() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    return cached && Date.now() - cached.time < CACHE_MS ? cached.repos : null;
  } catch {
    return null;
  }
}

/** @returns {Promise<Repo[]>} */
async function fetchRepos(user) {
  const cached = readCache();
  if (cached) return cached;
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  const repos = (await response.json())
    .filter((repo) => !repo.fork && !repo.archived && repo.name.toLowerCase() !== user.toLowerCase())
    .map((repo) => ({ name: repo.name, url: repo.html_url, language: repo.language, description: repo.description, pushed: repo.pushed_at }));
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), repos })); } catch { /* storage unavailable */ }
  return repos;
}

const month = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' });

/** Builds a row for a repository that is newer than the page. */
function newRow(template, repo) {
  const row = template.cloneNode(true);
  row.dataset.repo = repo.name;
  row.querySelector('a').href = repo.url;
  row.querySelector('.repos__name').firstChild.textContent = repo.name;
  row.querySelector('.repos__text').textContent = repo.description ?? '';
  const language = row.querySelector('.lang');
  language.textContent = repo.language ?? 'Other';
  language.dataset.lang = repo.language ?? '';
  return row;
}

function render(root, repos) {
  const list = root.querySelector('ul');
  const template = list.querySelector('li');
  repos.forEach((repo) => {
    let row = list.querySelector(`[data-repo="${CSS.escape(repo.name)}"]`);
    if (!row) {
      row = newRow(template, repo);
      list.append(row);
    }
    row.querySelector('[data-updated]').textContent = `Updated ${month.format(new Date(repo.pushed))}`;
  });
}

export function initGitHub() {
  const root = document.getElementById('repos');
  const status = root.querySelector('.repos__status');

  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    status.textContent = 'Checking GitHub for updates…';
    try {
      render(root, await fetchRepos(root.dataset.user));
      status.textContent = 'Dates are live from GitHub.';
    } catch {
      status.textContent = 'GitHub could not be reached, so update dates are not shown.';
    }
  }, { rootMargin: '400px' });
  observer.observe(root);
}

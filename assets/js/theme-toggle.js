export function initThemeToggle() {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const sync = () => {
    const dark = root.classList.contains('dark');
    button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    meta.content = dark ? '#0a111b' : '#f4f7fb';
  };

  button.addEventListener('click', () => {
    root.classList.add('theme-fade');
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    sync();
    setTimeout(() => root.classList.remove('theme-fade'), 320);
  });

  sync();
}

export function initThemeToggle() {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const sync = () => {
    const dark = root.classList.contains('dark');
    button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    meta.content = dark ? '#0c1522' : '#ffffff';
  };

  button.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    sync();
  });

  sync();
}

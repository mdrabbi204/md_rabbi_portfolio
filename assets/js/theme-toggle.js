export function initThemeToggle() {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const sync = () => {
    const dark = root.classList.contains('dark');
    button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    meta.content = dark ? '#08090b' : '#f6f7f9';
  };

  button.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage unavailable */ }
    sync();
    root.dispatchEvent(new Event('themechange'));
  });

  sync();
}

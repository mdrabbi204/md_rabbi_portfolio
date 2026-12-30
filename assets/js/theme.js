/**
 * Applies the saved theme before first paint. Dark is the default.
 * Loaded as a blocking script in <head>, so keep it small.
 */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { /* storage unavailable */ }
  root.classList.add('js');
  root.classList.toggle('dark', saved !== 'light');
})();

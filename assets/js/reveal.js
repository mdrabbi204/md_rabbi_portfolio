/** Fades blocks in once as they enter the screen. CSS handles reduced motion. */
export function initReveal() {
  const blocks = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  blocks.forEach((block) => observer.observe(block));
}

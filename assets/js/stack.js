/** Tech stack: hover, focus or press a technology to light up where it is used. */
export function initStack() {
  const root = document.getElementById('stack');
  const title = document.getElementById('placesTitle');
  const places = [...document.querySelectorAll('#places [data-place]')];
  const buttons = [...root.querySelectorAll('.tech')];
  const idle = title.textContent;
  let pinned = null;

  const show = (button) => {
    const used = button ? button.dataset.used.split(' ').filter(Boolean) : [];
    root.classList.toggle('is-active', Boolean(button));
    buttons.forEach((item) => item.classList.toggle('is-lit', item === button));
    places.forEach((place) => place.classList.toggle('is-lit', used.includes(place.dataset.place)));
    if (!button) title.textContent = idle;
    else title.textContent = used.length ? `${button.textContent} is used in` : `${button.textContent} hosts this website`;
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('.tech');
    if (!button) return;
    pinned = pinned === button ? null : button;
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === pinned)));
    show(pinned);
  });
  root.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse') return;
    show(event.target.closest('.tech') ?? pinned);
  });
  root.addEventListener('pointerleave', () => show(pinned));
}

/**
 * Hero animation: scattered records drift in, pass a validation line and leave
 * in ordered rows. A few are flagged and drop out.
 *
 * Every record's position is a function of time, so nothing accumulates and a
 * single frame can be drawn for visitors who prefer reduced motion.
 */
const GATE = 0.5; // Position of the validation line, as a share of the width
const CROSSING = 26; // Seconds a record takes to cross the screen
const REACH = 130; // Pointer influence in pixels

const smooth = (t) => t * t * (3 - 2 * t);
/** Repeatable pseudo-random number from 0 to 1. */
const noise = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

export function initStream() {
  const canvas = document.getElementById('stream');
  const hero = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: -9999, y: -9999, power: 0, active: false };
  let width = 0, height = 0, rows = 0, records = [], colors = {}, frame = 0, visible = true;

  const readColors = () => {
    const css = getComputedStyle(hero);
    colors = { raw: css.getPropertyValue('--stream-raw'), ok: css.getPropertyValue('--stream-ok'), bad: css.getPropertyValue('--stream-bad') };
  };

  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    ({ width, height } = hero.getBoundingClientRect());
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    rows = width < 720 ? 7 : 11;
    const count = rows * Math.max(16, Math.round(width / 28));
    records = Array.from({ length: count }, (_, i) => ({
      phase: i / count,
      row: (i * 4) % rows,
      dx: (noise(i + 1) - 0.5) * 190,
      dy: (noise(i + 2.7) - 0.5) * 1.5,
      wobble: noise(i + 5.1) * 6.28,
      size: 1.8 + noise(i + 9.3) * 1.9,
      length: 7 + noise(i + 3.9) * 13,
      bad: noise(i + 7.7) > 0.95,
    }));
  };

  const draw = (seconds) => {
    ctx.clearRect(0, 0, width, height);
    const bandTop = height * (width < 720 ? 0.74 : 0.7);
    const bandHeight = height * 0.93 - bandTop;
    const gateX = width * GATE;
    pointer.power += ((pointer.active ? 1 : 0) - pointer.power) * 0.08;

    for (const r of records) {
      const u = (seconds / CROSSING + r.phase) % 1;
      const baseX = u * (width + 80) - 40;
      const order = smooth(Math.min(1, Math.max(0, u / GATE)) ** 2.2);
      const loose = 1 - order;
      const rowY = bandTop + (r.row / (rows - 1)) * bandHeight;
      let x = baseX + r.dx * loose + Math.sin(seconds * 0.5 + r.wobble) * 10 * loose;
      let y = rowY + r.dy * bandHeight * loose + Math.cos(seconds * 0.4 + r.wobble) * 12 * loose;

      const past = Math.max(0, x - gateX);
      const flagged = r.bad && past > 0;
      let alpha = Math.min(1, u * 7, (1 - u) * 7);
      if (flagged) {
        const fall = Math.min(1, past / (width * 0.2));
        y += fall * fall * bandHeight * 0.7;
        alpha *= 1 - fall;
      }

      const px = x - pointer.x, py = y - pointer.y;
      const distance = Math.hypot(px, py);
      if (distance < REACH && distance > 0) {
        const push = (1 - distance / REACH) ** 2 * 46 * pointer.power * (0.35 + loose * 0.65);
        x += (px / distance) * push;
        y += (py / distance) * push;
      }

      const line = smooth(Math.min(1, past / 60));
      const w = r.size + (r.length - r.size) * line;
      ctx.globalAlpha = alpha * (past > 0 ? 0.9 : 0.55 + order * 0.35);
      ctx.fillStyle = flagged ? colors.bad : past > 0 ? colors.ok : colors.raw;
      ctx.fillRect(x - w / 2, y - 1, w, past > 0 ? 2 : r.size);
    }

    const glow = ctx.createLinearGradient(0, bandTop - 46, 0, bandTop + bandHeight + 30);
    glow.addColorStop(0, 'transparent');
    glow.addColorStop(0.3, colors.ok);
    glow.addColorStop(0.75, colors.ok);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.globalAlpha = 0.9;
    ctx.fillRect(gateX - 0.75, bandTop - 46, 1.5, bandHeight + 76);
    ctx.globalAlpha = 0.07 + 0.03 * Math.sin(seconds * 1.4);
    ctx.fillRect(gateX - 16, bandTop - 46, 32, bandHeight + 76);
    ctx.globalAlpha = 1;
  };

  const tick = (ms) => { draw(ms / 1000 + 40); frame = requestAnimationFrame(tick); };
  const update = () => {
    cancelAnimationFrame(frame);
    if (still.matches) draw(40);
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  };

  new ResizeObserver(() => { resize(); update(); }).observe(hero);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(hero);
  document.addEventListener('visibilitychange', update);
  document.documentElement.addEventListener('themechange', () => { readColors(); update(); });
  still.addEventListener('change', update);
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = hero.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.active = true;
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer.active = false; });

  readColors();
  resize();
  update();
}

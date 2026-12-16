/* One viewport canvas, driven directly by scroll position in either direction. */
(() => {
  const scenes = [
    ['#finder', '#fff'],
    ['#services', '#000'],
    ['#brands', '#fff'],
    ['#about', '#fff'],
    ['#work', '#000'],
    ['.testimonials', '#000'],
    ['#insights', '#000'],
    ['.faq', '#fff'],
    ['#contact', '#000']
  ].map(([selector, color]) => ({ element: document.querySelector(selector), color }))
    .filter(scene => scene.element);
  if (!scenes.length) return;

  const root = document.body;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = false;

  function paint() {
    pending = false;
    const height = window.innerHeight || 1;
    const windowStart = height * .52;
    const windowEnd = height * .12;
    let base = scenes[0].color;
    let incoming = base;
    let progress = 0;
    let outgoingScene = null;
    let incomingScene = null;

    for (let index = 1; index < scenes.length; index++) {
      const previous = scenes[index - 1];
      const next = scenes[index];
      if (previous.color === next.color) continue;
      const top = next.element.getBoundingClientRect().top;
      if (top > windowStart) break;
      const amount = Math.max(0, Math.min(1, (windowStart - top) / (windowStart - windowEnd)));
      if (amount < 1) {
        base = previous.color;
        incoming = next.color;
        progress = amount;
        outgoingScene = previous;
        incomingScene = next;
        break;
      }
      base = next.color;
      incoming = base;
      progress = 0;
    }

    root.style.setProperty('--scene-base', base);
    root.style.setProperty('--scene-incoming', incoming);
    const inner = 50 * (1 - progress);
    const outer = inner - 30;
    const eased = progress * progress * (3 - 2 * progress);
    root.style.setProperty('--scene-mask', `linear-gradient(90deg,transparent ${outer}%,#000 ${inner}%,#000 ${100 - inner}%,transparent ${100 - outer}%)`);
    root.style.setProperty('--scene-overlay-opacity', String(eased));
    for (const scene of scenes) scene.element.style.opacity = '1';
    if (!reducedMotion.matches && outgoingScene && incomingScene) {
      outgoingScene.element.style.opacity = String(1 - Math.max(0, Math.min(1, (progress - .2) / .8)));
      incomingScene.element.style.opacity = String(Math.max(0, Math.min(1, (progress - .4) / .6)));
    }
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(paint);
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('load', schedule, { once: true });
  reducedMotion.addEventListener('change', schedule);
  paint();
})();

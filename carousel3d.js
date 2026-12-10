const stage = document.querySelector('.curved-stage');
const slides = [...document.querySelectorAll('.curved-stage .work-slide')];

if (stage && slides.length) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let progress = 0;
  let stride = 0;
  let cycle = 0;
  let lastFrame = 0;
  let paused = false;
  let pointerX = null;

  function layout() {
    const width = stage.clientWidth;
    const slideWidth = width < 700 ? Math.min(width * .58, 250) : Math.min(width * .23, 390);
    const gap = width < 700 ? 15 : Math.max(18, Math.min(30, width * .018));
    stride = slideWidth + gap;
    cycle = stride * slides.length;
    slides.forEach(slide => {
      slide.style.width = `${slideWidth}px`;
      slide.style.height = `${Math.min(stage.clientHeight * .77, width < 700 ? 265 : 420)}px`;
    });
    paint();
  }

  function paint() {
    if (!cycle) return;
    const half = cycle / 2;
    const visible = stage.clientWidth / 2 + stride;
    slides.forEach((slide, index) => {
      const raw = index * stride - progress;
      const x = ((raw + half) % cycle + cycle) % cycle - half;
      const angle = Math.max(-27, Math.min(27, -x / stage.clientWidth * 52));
      const depth = -Math.min(140, Math.abs(x) * .12);
      slide.style.transform = `translate3d(calc(-50% + ${x}px),-50%,${depth}px) rotateY(${angle}deg)`;
      slide.style.opacity = Math.abs(x) > visible ? '0' : '1';
    });
  }

  function tick(now) {
    if (lastFrame && !paused && !reducedMotion.matches && pointerX === null) {
      progress = (progress + Math.min(now - lastFrame, 50) * .052) % cycle;
      paint();
    }
    lastFrame = now;
    requestAnimationFrame(tick);
  }

  stage.addEventListener('mouseenter', () => { paused = true; });
  stage.addEventListener('mouseleave', () => { paused = false; });
  stage.addEventListener('focusin', () => { paused = true; });
  stage.addEventListener('focusout', () => { paused = false; });
  stage.addEventListener('pointerdown', event => { pointerX = event.clientX; });
  stage.addEventListener('pointerup', event => {
    if (pointerX !== null) {
      progress = ((progress + pointerX - event.clientX) % cycle + cycle) % cycle;
      pointerX = null;
      paint();
    }
  });
  stage.addEventListener('pointercancel', () => { pointerX = null; });
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      progress = ((progress + (event.key === 'ArrowRight' ? stride : -stride)) % cycle + cycle) % cycle;
      paint();
    }
  });
  new ResizeObserver(layout).observe(stage);
  layout();
  requestAnimationFrame(tick);
}

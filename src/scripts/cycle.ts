const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
for (const group of document.querySelectorAll<HTMLElement>('[data-cycle]')) {
  const frames = Array.from(group.querySelectorAll<HTMLElement>('.slide'));
  if (frames.length < 2) continue;
  let visible = false;
  let timer: number | undefined;
  let active = 0;
  function update() {
    window.clearInterval(timer);
    if (!visible || document.hidden || reduced.matches) return;
    timer = window.setInterval(() => {
      const next = (active + 1) % frames.length;
      const image = frames[next].querySelector('img');
      if (image && (!image.complete || !image.naturalWidth)) return;
      frames[active].setAttribute('aria-hidden', 'true');
      frames[next].removeAttribute('aria-hidden');
      active = next;
    }, Number(group.dataset.cycle));
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(group);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
}

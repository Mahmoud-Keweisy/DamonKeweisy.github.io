/** Moves the visitor's eye with the pointer, and switches the picture lamps on. */
export function lightWall() {
  const wall = document.querySelector<HTMLElement>('[data-wall]');
  const precise = matchMedia('(hover: hover) and (pointer: fine)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!wall) return;

  const at = { x: 0, y: 0 };
  const to = { x: 0, y: 0 };
  let frame = 0;
  // Each frame covers part of the remaining distance, so the view glides after the pointer.
  const glide = () => {
    at.x += (to.x - at.x) * 0.11;
    at.y += (to.y - at.y) * 0.11;
    const settled = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.002;
    if (settled) Object.assign(at, to);
    wall.style.setProperty('--px', at.x.toFixed(4));
    wall.style.setProperty('--py', at.y.toFixed(4));
    frame = settled ? 0 : requestAnimationFrame(glide);
  };
  const look = (x: number, y: number) => {
    to.x = x;
    to.y = y;
    frame ||= requestAnimationFrame(glide);
  };
  wall.addEventListener(
    'pointermove',
    (event) => {
      if (!precise.matches || still.matches || event.pointerType !== 'mouse') return;
      const box = wall.getBoundingClientRect();
      look(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1
      );
    },
    { passive: true }
  );
  wall.addEventListener('pointerleave', () => look(0, 0));

  // The lamps are lit by default. They wait in the dark only if the wall is still out of sight.
  if (still.matches) return;
  const watch = new IntersectionObserver(
    ([entry]) => {
      wall.toggleAttribute('data-unlit', !entry?.isIntersecting);
      if (entry?.isIntersecting) watch.disconnect();
    },
    { rootMargin: '0px 0px -38% 0px' }
  );
  watch.observe(wall);
}

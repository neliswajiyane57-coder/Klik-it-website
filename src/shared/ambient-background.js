const particleDesign = [
  { shape: 'orb', x: 84, y: 15, size: 380, opacity: 0.92, duration: 24, delay: -9, depth: 1 },
  { shape: 'orb', x: 7, y: 78, size: 310, opacity: 0.78, duration: 31, delay: -17, depth: 0.82 },
  { shape: 'orb', x: 91, y: 88, size: 250, opacity: 0.76, duration: 28, delay: -21, depth: 0.68 },
  { shape: 'orb', x: 44, y: 4, size: 210, opacity: 0.66, duration: 34, delay: -25, depth: 0.55 },
  { shape: 'ring', x: 62, y: 8, size: 68, opacity: 0.82, duration: 20, delay: -4, depth: 0.72 },
  { shape: 'ring', x: 96, y: 74, size: 52, opacity: 0.78, duration: 29, delay: -11, depth: 0.64 },
  { shape: 'ring', x: 98, y: 95, size: 36, opacity: 0.72, duration: 24, delay: -15, depth: 0.5 },
  { shape: 'square', x: 96, y: 45, size: 32, opacity: 0.78, duration: 23, delay: -13, depth: 0.86 },
  { shape: 'square', x: 3, y: 94, size: 24, opacity: 0.7, duration: 25, delay: -18, depth: 0.76 },
  { shape: 'diamond', x: 70, y: 8, size: 19, opacity: 0.72, duration: 22, delay: -7, depth: 0.58 },
  { shape: 'dot', x: 66, y: 16, size: 7, opacity: 0.82, duration: 17, delay: -7, depth: 0.46 },
  { shape: 'dot', x: 98, y: 94, size: 6, opacity: 0.74, duration: 21, delay: -16, depth: 0.56 },
  { shape: 'dot', x: 96, y: 86, size: 5, opacity: 0.7, duration: 18, delay: -11, depth: 0.44 },
  { shape: 'dot', x: 4, y: 10, size: 5, opacity: 0.68, duration: 27, delay: -22, depth: 0.7 },
  { shape: 'dot', x: 98, y: 30, size: 6, opacity: 0.76, duration: 23, delay: -14, depth: 0.64 },
  { shape: 'spark', x: 60, y: 12, size: 9, opacity: 0.82, duration: 19, delay: -2, depth: 0.52 },
  { shape: 'spark', x: 96, y: 60, size: 9, opacity: 0.74, duration: 22, delay: -12, depth: 0.74 },
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const supportsMouseParallax = window.matchMedia('(hover: hover) and (pointer: fine)');

export function initializeAmbientBackground() {
  if (reducedMotion.matches) {
    return;
  }

  document.querySelectorAll('main > section').forEach((section, sectionIndex) => {
    const layer = document.createElement('div');
    layer.className = 'ambient-background';
    layer.setAttribute('aria-hidden', 'true');

    particleDesign.forEach((particle) => {
      const item = document.createElement('span');
      item.className = `ambient-item ambient-item--${particle.shape}`;
      const horizontalOffset = [0, 8, -6, 11, -9][sectionIndex % 5];
      const verticalOffset = [0, -7, 8, 11, -5][sectionIndex % 5];
      item.style.left = `${Math.max(4, Math.min(96, particle.x + horizontalOffset))}%`;
      item.style.top = `${Math.max(4, Math.min(96, particle.y + verticalOffset))}%`;
      item.style.setProperty('--item-size', `${particle.size}px`);
      item.style.setProperty('--item-opacity', particle.opacity);
      item.style.setProperty('--item-duration', `${particle.duration}s`);
      item.style.setProperty('--item-delay', `${particle.delay}s`);
      item.dataset.depth = String(particle.depth);

      const shape = document.createElement('span');
      shape.className = 'ambient-shape';
      item.append(shape);
      layer.append(item);
    });

    section.prepend(layer);

    if (supportsMouseParallax.matches) {
      const items = [...layer.children];

      section.addEventListener('pointermove', (event) => {
        const bounds = section.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        items.forEach((item) => {
          const depth = Number(item.dataset.depth);
          item.style.setProperty('--parallax-x', `${x * 30 * depth}px`);
          item.style.setProperty('--parallax-y', `${y * 22 * depth}px`);
        });
      }, { passive: true });

      section.addEventListener('pointerleave', () => {
        items.forEach((item) => {
          item.style.setProperty('--parallax-x', '0px');
          item.style.setProperty('--parallax-y', '0px');
        });
      }, { passive: true });
    }
  });
}

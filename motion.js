const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsPointerHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!prefersReducedMotion && supportsPointerHover) {
  const hero = document.querySelector('.hero');
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;

    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;

    pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      document.body.classList.add('cursor-active');
      document.documentElement.style.setProperty('--pointer-x', `${pointerX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${pointerY}px`);

      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      if (pointerX >= bounds.left && pointerX <= bounds.right && pointerY >= bounds.top && pointerY <= bounds.bottom) {
        const x = (pointerX - bounds.left) / bounds.width - 0.5;
        const y = (pointerY - bounds.top) / bounds.height - 0.5;
        hero.style.setProperty('--parallax-x', `${-x * 18}px`);
        hero.style.setProperty('--parallax-y', `${-y * 12}px`);
      } else {
        hero.style.setProperty('--parallax-x', '0px');
        hero.style.setProperty('--parallax-y', '0px');
      }
    });
  });

  document.querySelectorAll('.game-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty('--tilt-x', `${x * 7}deg`);
      card.style.setProperty('--tilt-y', `${-y * 7}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });

  document.addEventListener('pointerout', (event) => {
    if (event.relatedTarget) return;
    document.body.classList.remove('cursor-active');
    if (hero) {
      hero.style.setProperty('--parallax-x', '0px');
      hero.style.setProperty('--parallax-y', '0px');
    }
  });
}

if (!prefersReducedMotion) {
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const animate = (element, properties, options) => {
    const firstFrame = {};
    const lastFrame = {};

    Object.entries(properties).forEach(([property, values]) => {
      if (property === 'y' || property === 'scale') return;
      firstFrame[property] = values[0];
      lastFrame[property] = values[1];
    });

    const firstTransform = [];
    const lastTransform = [];
    if (properties.y) {
      firstTransform.push(`translateY(${properties.y[0]}px)`);
      lastTransform.push(`translateY(${properties.y[1]}px)`);
    }
    if (properties.scale) {
      firstTransform.push(`scale(${properties.scale[0]})`);
      lastTransform.push(`scale(${properties.scale[1]})`);
    }
    if (firstTransform.length) {
      firstFrame.transform = firstTransform.join(' ');
      lastFrame.transform = lastTransform.join(' ');
    }

    element.animate([firstFrame, lastFrame], {
      duration: options.duration * 1000,
      delay: (options.delay || 0) * 1000,
      easing,
      fill: 'both'
    });
  };

  animate(document.querySelector('.topbar'), { opacity: [0, 1], y: [-12, 0] }, { duration: 0.55 });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const sectionCards = entry.target.matches('.game-grid, .gift-grid')
        ? Array.from(entry.target.querySelectorAll('.game-card:not(.hidden), .gift-card'))
        : null;

      if (sectionCards) {
        sectionCards.forEach((card, index) => {
          animate(card, { opacity: [0, 1] }, { duration: 0.55, delay: index * 0.08 });
        });
      } else {
        animate(entry.target, { opacity: [0, 1], y: [18, 0] }, { duration: 0.65 });
      }

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.section-heading, .filter-row, .game-grid, .gift-grid, .how-section, footer')
    .forEach((element) => revealObserver.observe(element));

  const checkoutModal = document.querySelector('.checkout-modal');
  const modalBackdrop = document.getElementById('checkoutModal');
  const modalObserver = new MutationObserver(() => {
    const isOpen = modalBackdrop.classList.contains('open');
    animate(checkoutModal, isOpen
      ? { opacity: [0, 1], y: [18, 0], scale: [0.97, 1] }
      : { opacity: [1, 0], y: [0, 12], scale: [1, 0.98] },
    { duration: isOpen ? 0.34 : 0.2 });
  });
  modalObserver.observe(modalBackdrop, { attributes: true, attributeFilter: ['class'] });
}

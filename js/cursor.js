document.addEventListener('DOMContentLoaded', () => {
  const isDesktopPointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 991;
  if (!isDesktopPointer) return;

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  const interactiveSelector = 'a, button, input, textarea, select, label, .project-card, .serv, .skill-card, .timeline-content, .cert-card';
  const state = {
    mouseX: window.innerWidth / 2,
    mouseY: window.innerHeight / 2,
    ringX: window.innerWidth / 2,
    ringY: window.innerHeight / 2,
    visible: false
  };

  document.body.classList.add('custom-cursor-enabled');

  function setPosition(element, x, y) {
    element.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }

  function animateRing() {
    state.ringX += (state.mouseX - state.ringX) * 0.16;
    state.ringY += (state.mouseY - state.ringY) * 0.16;

    setPosition(ring, state.ringX, state.ringY);
    requestAnimationFrame(animateRing);
  }

  animateRing();

  window.addEventListener('mousemove', (event) => {
    state.mouseX = event.clientX;
    state.mouseY = event.clientY;
    setPosition(dot, state.mouseX, state.mouseY);

    if (!state.visible) {
      state.visible = true;
      document.body.classList.add('cursor-visible');
    }
  });

  document.addEventListener('mouseover', (event) => {
    if (event.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hovering');
    }
  });

  document.addEventListener('mouseout', (event) => {
    if (event.target.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hovering');
    }
  });

  document.addEventListener('mousedown', () => {
    document.body.classList.add('cursor-pressed');
  });

  document.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-pressed');
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-visible', 'cursor-hovering', 'cursor-pressed');
    state.visible = false;
  });

  window.addEventListener('blur', () => {
    document.body.classList.remove('cursor-visible', 'cursor-hovering', 'cursor-pressed');
    state.visible = false;
  });
});

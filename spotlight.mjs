function initializeSpotlight() {
  const track = document.querySelector('.spotlight-track');
  if (!track || track.dataset.ready) return;
  track.dataset.ready = 'true';
  const controls = track.nextElementSibling;
  const tabs = [...controls.querySelectorAll('[data-slide]')];
  const count = controls.querySelector('.spotlight-count');
  let drag, ignoreClick = false;
  const index = () => Math.round(track.scrollLeft / track.clientWidth) || 0;
  function show(slide) {
    const target = Math.max(0, Math.min(tabs.length - 1, slide));
    track.scrollTo({ left: target * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    show(button.dataset.slide === undefined ? index() + Number(button.dataset.step) : Number(button.dataset.slide));
  });
  track.addEventListener('scroll', () => {
    const active = index();
    tabs.forEach((tab, i) => {
      if (i === active) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
    count.textContent = `${active + 1} / ${tabs.length}`;
  }, { passive: true });
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('pointerdown', event => {
    ignoreClick = false;
    if (event.pointerType === 'mouse' && event.button === 0) {
      drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft, slide: index(), moved: false };
    }
  });
  window.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id || !track.isConnected) return;
    if (!(event.buttons & 1)) { drag = undefined; track.classList.remove('is-dragging'); return; }
    const delta = event.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) < 8) return;
    if (!drag.moved) {
      drag.moved = true;
      track.setPointerCapture(event.pointerId);
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.left - delta;
  }, { signal: (() => {
    const controller = new AbortController();
    document.addEventListener('momonova:page', () => { if (!track.isConnected) controller.abort(); }, { signal: controller.signal });
    return controller.signal;
  })() });
  function finish(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const delta = event.clientX - drag.x;
    if (drag.moved) {
      ignoreClick = true;
      track.classList.remove('is-dragging');
      show(event.type === 'pointerup' && Math.abs(delta) > 24 ? drag.slide - Math.sign(delta) : index());
    }
    drag = undefined;
  }
  track.addEventListener('pointerup', finish);
  track.addEventListener('pointercancel', finish);
  track.addEventListener('click', event => {
    if (ignoreClick && event.detail !== 0) { event.preventDefault(); event.stopImmediatePropagation(); ignoreClick = false; }
  }, true);
}
initializeSpotlight();
document.addEventListener('momonova:page', initializeSpotlight);

(() => {
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let active = null;

  function reset() {
    if (!active) return;
    active.classList.remove('id-tilting');
    for (const key of ['--tx', '--ty', '--gx', '--gy']) active.style.removeProperty(key);
    active = null;
  }

  function move(event) {
    const host = motion.matches && event.pointerType === 'mouse' && event.target instanceof Element
      ? event.target.closest('.industrial [data-id-tilt]:not(:disabled):not([aria-disabled="true"])')
      : null;
    if (host !== active) reset();
    const face = host?.firstElementChild;
    if (!face?.matches('.id-card:not([data-state="blind"])') || !face.offsetWidth || !face.offsetHeight) return reset();

    // Measure the untransformed hit target. The caption is outside the moving face.
    const rect = host.getBoundingClientRect();
    const angle = (parseFloat(getComputedStyle(host).getPropertyValue('--rot')) || 0) * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const dx = event.clientX - rect.left - rect.width / 2;
    const dy = event.clientY - rect.top - rect.height / 2;
    const rise = getComputedStyle(face).getPropertyValue('--rise').trim();
    const offset = rise.endsWith('%') ? parseFloat(rise) * face.offsetHeight / 100 : parseFloat(rise) || 0;
    const clamp = n => Math.max(-1, Math.min(1, n));
    const x = clamp((dx * cos + dy * sin + host.offsetWidth / 2 - face.offsetLeft) * 2 / face.offsetWidth - 1);
    const y = clamp((dy * cos - dx * sin + host.offsetHeight / 2 - face.offsetTop - offset) * 2 / face.offsetHeight - 1);
    host.style.setProperty('--tx', x.toFixed(3));
    host.style.setProperty('--ty', y.toFixed(3));
    host.style.setProperty('--gx', `${(50 + 50 * x).toFixed(1)}%`);
    host.style.setProperty('--gy', `${(50 + 50 * y).toFixed(1)}%`);
    host.classList.add('id-tilting');
    active = host;
  }

  document.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerout', event => {
    if (active && (!(event.relatedTarget instanceof Node) || !active.contains(event.relatedTarget))) reset();
  });
  document.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  motion.addEventListener('change', reset);
})();

(() => {
  const root = document.querySelector('#orrery'),
    q = (s) => root.querySelector(s);
  let phase = 0,
    loops = 0,
    running = false,
    last = 0,
    raf = 0;
  const period = () => Number(q('#period').value),
    ry = () => (q('#shape').value === 'circle' ? 132 : 92);
  function draw() {
    const theta = phase * 2 * Math.PI,
      x = 200 + 132 * Math.cos(theta),
      y = 160 + ry() * Math.sin(theta);
    q('#track').setAttribute('ry', ry());
    q('#planet').setAttribute('cx', x);
    q('#planet').setAttribute('cy', y);
    q('#arm').setAttribute('x2', x);
    q('#arm').setAttribute('y2', y);
    q('#phase').value = Math.round(phase * 100);
    q('#phase-out').textContent = Math.round(phase * 100) + '%';
    q('#phase-read').textContent = (phase * 360).toFixed(1) + '°';
    q('#period-out').textContent = period() + ' s';
    q('#loops').textContent = loops;
    q('#state').textContent = running ? 'RUNNING' : 'STOPPED';
    q('#play').textContent = running ? 'Pause model' : 'Start model';
    q('#play').setAttribute('aria-pressed', String(running));
    root.dispatchEvent(
      new CustomEvent('sora-orbit-change', {
        bubbles: true,
        detail: { phase, loops, period: period(), shape: q('#shape').value, running }
      })
    );
  }
  function tick(t) {
    if (!running) return;
    const next = phase + (t - last) / (period() * 1000);
    loops += Math.floor(next);
    phase = next % 1;
    last = t;
    draw();
    raf = requestAnimationFrame(tick);
  }
  function pause() {
    if (running) {
      running = false;
      cancelAnimationFrame(raf);
    }
    q('#status').textContent = 'Paused. Use the phase slider to inspect.';
    draw();
  }
  q('#play').addEventListener('click', () => {
    if (running) {
      pause();
      return;
    }
    running = true;
    last = performance.now();
    q('#status').textContent = 'Model moving using elapsed browser time.';
    draw();
    raf = requestAnimationFrame(tick);
  });
  q('#phase').addEventListener('input', () => {
    const next = Number(q('#phase').value) / 100;
    pause();
    phase = next;
    draw();
  });
  q('#period').addEventListener('input', draw);
  q('#shape').addEventListener('change', draw);
  q('#reset').addEventListener('click', () => {
    pause();
    phase = 0;
    loops = 0;
    q('#period').value = 8;
    q('#shape').value = 'ellipse';
    draw();
  });
  draw();
})();

(() => {
  const root = document.querySelector('#folio'),
    q = (s) => root.querySelector(s),
    names = [
      'New moon',
      'Waxing crescent',
      'First quarter',
      'Waxing gibbous',
      'Full moon',
      'Waning gibbous',
      'Last quarter',
      'Waning crescent'
    ],
    values = [0, 12, 25, 38, 50, 62, 75, 88];
  const buttons = names.map((name, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.addEventListener('click', () => {
      q('#phase').value = values[i];
      render();
    });
    q('#presets').append(b);
    return b;
  });
  function render() {
    const v = Number(q('#phase').value),
      p = v / 100,
      cos = Math.cos(p * 2 * Math.PI),
      f = (1 - cos) / 2,
      index = Math.round(p * 8) % 8,
      rx = Math.abs(92 * cos);
    let d = '';
    if (v === 50) d = 'M 140 33 A 92 92 0 1 1 140 217 A 92 92 0 1 1 140 33 Z';
    else if (v !== 0 && v !== 100) {
      const waxing = p < 0.5,
        outer = waxing ? 1 : 0,
        inner = waxing ? (cos < 0 ? 1 : 0) : cos < 0 ? 0 : 1;
      d =
        'M 140 33 A 92 92 0 0 ' +
        outer +
        ' 140 217 ' +
        (rx < 0.00001 ? 'L 140 33' : 'A ' + rx + ' 92 0 0 ' + inner + ' 140 33') +
        ' Z';
    }
    q('#lit').setAttribute('d', d);
    q('#fraction').value = f;
    q('#illumination').textContent = (f * 100).toFixed(1) + '%';
    q('#position').textContent = v + '%';
    q('#phase-name').textContent = names[index].toUpperCase();
    q('#moon-title').textContent =
      names[index] + ', ' + (f * 100).toFixed(1) + ' percent illuminated';
    q('#speech').textContent = '“' + (f * 100).toFixed(1) + ' percent of the disk is lit.”';
    q('#status').textContent = names[index] + ' · illustrative cycle position ' + v + '%.';
    buttons.forEach((b, i) =>
      b.setAttribute('aria-pressed', String(values[i] === v || (i === 0 && v === 100)))
    );
    root.dispatchEvent(
      new CustomEvent('sora-phase-change', {
        bubbles: true,
        detail: { phase: p, illuminatedFraction: f, label: names[index] }
      })
    );
  }
  q('#phase').addEventListener('input', render);
  q('#reset').addEventListener('click', () => {
    q('#phase').value = 25;
    render();
  });
  render();
})();

(() => {
  const root = document.querySelector('#balance'),
    q = (s) => root.querySelector(s);
  function render() {
    const a = Number(q('#a').value),
      b = Number(q('#b').value),
      ratio = 10 ** (0.4 * (b - a)),
      ar = 80 * Math.sqrt(Math.min(1, ratio)),
      br = 80 * Math.sqrt(Math.min(1, 1 / ratio));
    q('#a-out').textContent = a.toFixed(1) + ' mag';
    q('#b-out').textContent = b.toFixed(1) + ' mag';
    q('#disc-a').setAttribute('r', ar);
    q('#disc-b').setAttribute('r', br);
    q('#ratio').textContent = ratio.toFixed(3) + '×';
    const winner = a === b ? 'EQUAL LIGHT' : a < b ? 'A BRIGHTER' : 'B BRIGHTER';
    q('#winner').textContent = winner;
    q('#comparison-title').textContent =
      'Relative flux A over B ' + ratio.toFixed(3) + ', ' + winner.toLowerCase();
    q('#speech').textContent =
      a === b
        ? '“Both lights have equal flux.”'
        : '“' +
          (a < b ? 'A' : 'B') +
          ' is ' +
          Math.max(ratio, 1 / ratio).toFixed(2) +
          ' times brighter.”';
    q('#status').textContent =
      a === b
        ? 'Equal magnitudes, equal model flux.'
        : (a < b ? 'A' : 'B') +
          ' is ' +
          Math.max(ratio, 1 / ratio).toFixed(2) +
          '× brighter than ' +
          (a < b ? 'B' : 'A') +
          '.';
    root.dispatchEvent(
      new CustomEvent('sora-magnitude-change', { bubbles: true, detail: { a, b, ratio } })
    );
  }
  ['a', 'b'].forEach((id) => q('#' + id).addEventListener('input', render));
  q('#swap').addEventListener('click', () => {
    const a = q('#a').value;
    q('#a').value = q('#b').value;
    q('#b').value = a;
    render();
  });
  q('#equal').addEventListener('click', () => {
    q('#b').value = q('#a').value;
    render();
  });
  q('#reset').addEventListener('click', () => {
    q('#a').value = 1;
    q('#b').value = 3.5;
    render();
  });
  render();
})();

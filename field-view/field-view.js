(() => {
  const root = document.querySelector('#finder'),
    q = (s) => root.querySelector(s),
    ns = 'http://www.w3.org/2000/svg',
    points = [
      [-23, 20],
      [-11, 9],
      [-7, -3],
      [0, 0],
      [5, 6],
      [12, -8],
      [24, 15],
      [19, -23],
      [-17, -19],
      [3, -14]
    ];
  const nodes = points.map(([x, y], i) => {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', 180 + 6 * x);
    c.setAttribute('cy', 180 - 6 * y);
    c.setAttribute('r', i === 3 ? 5 : 3);
    c.dataset.x = x;
    c.dataset.y = y;
    q('#points').append(c);
    return c;
  });
  const angle = (d, f) => (2 * Math.atan(d / (2 * f)) * 180) / Math.PI;
  function render() {
    const w = Number(q('#width').value),
      h = Number(q('#height').value),
      f = Number(q('#focal').value),
      a = angle(w, f),
      b = angle(h, f);
    q('#width-out').textContent = w + ' mm';
    q('#height-out').textContent = h + ' mm';
    q('#focal-out').textContent = f + ' mm';
    q('#horizontal').textContent = a.toFixed(2) + '°';
    q('#vertical').textContent = b.toFixed(2) + '°';
    const frame = q('#frame');
    frame.setAttribute('width', a * 6);
    frame.setAttribute('height', b * 6);
    frame.setAttribute('x', 180 - a * 3);
    frame.setAttribute('y', 180 - b * 3);
    let count = 0;
    nodes.forEach((n, i) => {
      const [x, y] = points[i],
        inside = Math.abs(x) <= a / 2 && Math.abs(y) <= b / 2;
      n.dataset.inside = String(inside);
      n.setAttribute('fill', inside ? '#f4d28e' : '#8099b5');
      if (inside) count++;
    });
    q('#visible').textContent = count + ' / ' + points.length + ' POINTS';
    q('#speech').textContent = '“' + count + ' invented stars fit in the frame.”';
    q('#status').textContent =
      'Model frame: ' + a.toFixed(2) + '° × ' + b.toFixed(2) + '°; ' + count + ' points inside.';
    root.dispatchEvent(
      new CustomEvent('sora-frame-change', {
        bubbles: true,
        detail: { horizontal: a, vertical: b, visible: count }
      })
    );
  }
  ['width', 'height', 'focal'].forEach((id) => q('#' + id).addEventListener('input', render));
  q('#reset').addEventListener('click', () => {
    q('#width').value = 24;
    q('#height').value = 16;
    q('#focal').value = 60;
    render();
  });
  render();
})();

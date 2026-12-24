(() => {
  const root = document.querySelector('#chart'),
    q = (s) => root.querySelector(s),
    stars = [
      { id: 'A', x: 54, y: 67 },
      { id: 'B', x: 195, y: 39 },
      { id: 'C', x: 334, y: 67 },
      { id: 'D', x: 110, y: 151 },
      { id: 'E', x: 261, y: 139 },
      { id: 'F', x: 346, y: 202 },
      { id: 'G', x: 63, y: 250 },
      { id: 'H', x: 205, y: 258 }
    ],
    path = [],
    ns = 'http://www.w3.org/2000/svg';
  const buttons = stars.map((star) => {
    const b = document.createElement('button'),
      letter = document.createElement('b');
    b.type = 'button';
    b.className = 'star';
    b.style.left = star.x / 4 + '%';
    b.style.top = star.y / 3 + '%';
    b.setAttribute('aria-label', 'Star ' + star.id);
    letter.textContent = star.id;
    b.append('✦', letter);
    b.addEventListener('click', () => {
      if (path.includes(star.id)) {
        q('#status').textContent = 'That star is already on the path.';
        return;
      }
      path.push(star.id);
      render('Star ' + star.id + ' connected.');
    });
    q('#star-buttons').append(b);
    return b;
  });
  function render(status) {
    q('#lines').replaceChildren();
    q('#path-list').replaceChildren();
    path.forEach((id, i) => {
      const s = stars.find((x) => x.id === id);
      const li = document.createElement('li');
      li.textContent = 'Star ' + id + ' · chart (' + s.x + ', ' + s.y + ')';
      q('#path-list').append(li);
      if (i) {
        const p = stars.find((x) => x.id === path[i - 1]),
          line = document.createElementNS(ns, 'line');
        Object.entries({
          x1: p.x,
          y1: p.y,
          x2: s.x,
          y2: s.y,
          stroke: '#edc785',
          'stroke-width': '2.5',
          'stroke-linecap': 'round'
        }).forEach(([k, v]) => line.setAttribute(k, v));
        q('#lines').append(line);
      }
    });
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(path.includes(stars[i].id))));
    q('#count').textContent = path.length + ' STARS / ' + Math.max(0, path.length - 1) + ' LINKS';
    q('#speech').textContent = path.length
      ? '“' + path.length + ' points of light in your drawing.”'
      : '“A shape is only a thread away.”';
    q('#undo').disabled = !path.length;
    q('#clear').disabled = !path.length;
    q('#export').disabled = !path.length;
    q('#status').textContent = status;
    root.dispatchEvent(
      new CustomEvent('sora-chart-change', { bubbles: true, detail: { stars: [...path] } })
    );
  }
  q('#undo').addEventListener('click', () => {
    const id = path.pop();
    render('Removed star ' + id + '.');
  });
  q('#clear').addEventListener('click', () => {
    path.length = 0;
    render('Path cleared.');
  });
  q('#export').addEventListener('click', () => {
    const data = {
      name: q('#name').value.trim() || 'Untitled',
      coordinateSystem: 'fictional chart pixels, 400 × 300',
      stars: path.map((id) => stars.find((x) => x.id === id))
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' })
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sora-star-thread.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    q('#status').textContent = 'Local chart JSON downloaded.';
  });
  render('Choose any numbered star to start.');
})();

(() => {
  const root = document.querySelector('#ledger'),
    q = (s) => root.querySelector(s);
  let entries = [
      {
        id: 1,
        title: 'Example: crescent sketch',
        category: 'Sketch',
        date: '',
        note: 'Fictional example: a curved sliver of light in a drawing.'
      },
      {
        id: 2,
        title: 'Example: cloud study',
        category: 'Question',
        date: '',
        note: 'Fictional example: how would a cloud change the view?'
      }
    ],
    next = 3,
    editing = null,
    removed = [];
  function reset() {
    editing = null;
    q('#form').reset();
    q('#form-title').textContent = 'Record a note';
    q('#save').textContent = 'Add note';
    q('#cancel').hidden = true;
  }
  function edit(id) {
    const e = entries.find((n) => n.id === id);
    editing = id;
    q('#title').value = e.title;
    q('#category').value = e.category;
    q('#date').value = e.date;
    q('#note').value = e.note;
    q('#form-title').textContent = 'Edit note';
    q('#save').textContent = 'Save edit';
    q('#cancel').hidden = false;
    q('#title').focus();
    q('#status').textContent = 'Editing page ' + id + '.';
  }
  function render(message) {
    const term = q('#search').value.trim().toLowerCase(),
      filtered = entries.filter((e) =>
        [e.title, e.category, e.date, e.note].join(' ').toLowerCase().includes(term)
      );
    q('#pages').replaceChildren();
    filtered.forEach((e) => {
      const article = document.createElement('article'),
        small = document.createElement('small'),
        h = document.createElement('h3'),
        p = document.createElement('p'),
        actions = document.createElement('div');
      article.className = 'page';
      article.dataset.id = e.id;
      small.textContent =
        'PAGE ' +
        String(e.id).padStart(2, '0') +
        ' / ' +
        e.category.toUpperCase() +
        (e.date ? ' / ' + e.date : '');
      h.textContent = e.title;
      p.textContent = e.note;
      actions.className = 'actions';
      const editButton = document.createElement('button'),
        remove = document.createElement('button');
      editButton.type = remove.type = 'button';
      editButton.textContent = 'Edit';
      remove.textContent = 'Remove';
      editButton.setAttribute('aria-label', 'Edit page ' + e.id);
      remove.setAttribute('aria-label', 'Remove page ' + e.id);
      editButton.addEventListener('click', () => edit(e.id));
      remove.addEventListener('click', () => {
        const index = entries.findIndex((n) => n.id === e.id);
        removed.push({ entry: entries[index], index });
        entries.splice(index, 1);
        if (editing === e.id) reset();
        render('Removed page ' + e.id + '.');
      });
      actions.append(editButton, remove);
      article.append(small, h, p, actions);
      q('#pages').append(article);
    });
    q('#count').textContent = filtered.length + ' / ' + entries.length + ' PAGES';
    q('#speech').textContent = '“' + entries.length + ' pages in your little journal.”';
    q('#undo').disabled = !removed.length;
    q('#export').disabled = !entries.length;
    if (message !== undefined) q('#status').textContent = message;
    root.dispatchEvent(
      new CustomEvent('sora-ledger-change', { bubbles: true, detail: { count: entries.length } })
    );
  }
  q('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = q('#title').value.trim(),
      note = q('#note').value.trim();
    if (!title || !note) {
      q('#status').textContent = 'Add a title and a note first.';
      return;
    }
    const saving = editing !== null,
      entry = {
        id: saving ? editing : next++,
        title,
        category: q('#category').value,
        date: q('#date').value,
        note
      };
    if (saving) entries = entries.map((n) => (n.id === editing ? entry : n));
    else entries.push(entry);
    reset();
    q('#search').value = '';
    render((saving ? 'Edited' : 'Added') + ' page ' + entry.id + '.');
  });
  q('#cancel').addEventListener('click', () => {
    reset();
    render('Edit cancelled.');
  });
  q('#search').addEventListener('input', () => render());
  q('#undo').addEventListener('click', () => {
    const { entry, index } = removed.pop();
    entries.splice(Math.min(index, entries.length), 0, entry);
    q('#search').value = '';
    render('Restored page ' + entry.id + '.');
  });
  q('#export').addEventListener('click', () => {
    const url = URL.createObjectURL(
      new Blob(
        [JSON.stringify({ journal: 'Sora Observatory local notes', entries }, null, 2) + '\n'],
        { type: 'application/json' }
      )
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sora-night-ledger.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    q('#status').textContent = 'Downloaded all ' + entries.length + ' journal pages.';
  });
  render('Add a note or edit an example page.');
})();

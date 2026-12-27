(() => {
  const list = document.querySelector('.bibliography');
  const toolbar = list.querySelector('.pub-toolbar');
  const search = toolbar.querySelector('input');
  const reset = toolbar.querySelector('.pub-reset');
  const status = toolbar.querySelector('[role="status"]');
  const sections = [...list.querySelectorAll('section[data-category]')];
  const buttons = [...toolbar.querySelectorAll('[data-filter]')];
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const papers = [...list.querySelectorAll('li')].map(row => ({
    row,
    text: normalize(row.textContent),
    category: row.closest('section').dataset.category,
    highlight: !!row.querySelector('.publication-highlight')
  }));
  let filter = 'all';

  function matches(paper, category) {
    return category === 'all' || category === paper.category ||
      (category === 'highlights' && paper.highlight);
  }

  function update() {
    const terms = normalize(search.value.trim()).split(/\s+/);
    let count = 0;
    for (const paper of papers) {
      paper.row.hidden = !matches(paper, filter) || !terms.every(term => paper.text.includes(term));
      if (!paper.row.hidden) count++;
    }
    for (const section of sections) {
      section.hidden = !section.querySelector('li:not([hidden])');
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button.dataset.filter === filter);
    }
    status.textContent = count ? count + ' of ' + papers.length + ' publications' : 'No matching publications';
    reset.hidden = filter === 'all' && !search.value;
  }

  for (const button of buttons) {
    const category = button.dataset.filter;
    const total = papers.filter(paper => matches(paper, category)).length;
    button.append(' (' + total + ')');
    button.addEventListener('click', () => {
      filter = category;
      update();
    });
  }
  search.addEventListener('input', update);
  reset.addEventListener('click', () => {
    filter = 'all';
    search.value = '';
    update();
    search.focus();
  });
  update();
  toolbar.hidden = false;
})();

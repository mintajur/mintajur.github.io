(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));

  document.querySelectorAll('[data-profile]').forEach(link => {
    const key = link.dataset.profile;
    const url = window.SITE_PROFILES?.[key];
    if (url && /^https:\/\//i.test(url)) link.href = url;
    else {
      link.classList.add('profile-pending');
      link.title = 'Add your profile URL in config.js';
      link.addEventListener('click', event => {
        if (link.getAttribute('href') === '#') event.preventDefault();
      });
    }
  });

  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.publication')];
  const search = document.getElementById('publication-search');
  const noResults = document.getElementById('no-results');
  let activeFilter = 'all';
  function filterPublications() {
    const term = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const typeMatch = activeFilter === 'all' || card.dataset.type === activeFilter;
      const textMatch = card.textContent.toLowerCase().includes(term);
      const show = typeMatch && textMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    if (noResults) noResults.hidden = visible !== 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    buttons.forEach(item => item.classList.toggle('active', item === button));
    filterPublications();
  }));
  search?.addEventListener('input', filterPublications);
  document.getElementById('year').textContent = new Date().getFullYear();
})();

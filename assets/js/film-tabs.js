const filmTabList = document.querySelector('.film-tabs');
const filmTabs = Array.from(filmTabList.querySelectorAll('[role="tab"]'));
const filmPanels = filmTabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

for (const [index, panel] of filmPanels.entries()) {
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', filmTabs[index].id);
  panel.tabIndex = 0;
}

function selectFilmTab(index) {
  const restoreFocus = filmTabs.includes(document.activeElement)
    || filmPanels.some((panel, i) => i !== index && panel.contains(document.activeElement));
  for (const [i, tab] of filmTabs.entries()) {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    filmPanels[i].hidden = i !== index;
  }
  if (restoreFocus) filmTabs[index].focus({ preventScroll: true });
}

function syncFilmTab() {
  const index = filmPanels.findIndex((panel) => location.hash === '#' + panel.id);
  selectFilmTab(Math.max(0, index));
}

function openFilmTab(index) {
  const hash = '#' + filmPanels[index].id;
  if (location.hash !== hash) history.pushState(null, '', hash);
  selectFilmTab(index);
}

for (const [index, tab] of filmTabs.entries()) {
  tab.addEventListener('click', () => openFilmTab(index));
  tab.addEventListener('keydown', (event) => {
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (index + filmTabs.length - 1) % filmTabs.length; break;
      case 'ArrowRight': next = (index + 1) % filmTabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = filmTabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    openFilmTab(next);
  });
}

syncFilmTab();
filmTabList.hidden = false;
window.addEventListener('hashchange', syncFilmTab);

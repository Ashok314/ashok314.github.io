for (const filters of document.querySelectorAll('.review-filters')) {
  const shelf = filters.nextElementSibling;
  const noMatches = shelf.nextElementSibling;
  const shelfEntries = Array.from(shelf.children, (item) => ({
    item,
    genres: JSON.parse(item.dataset.genres) || [],
  }));
  let language = '';
  let genre = '';

  for (const button of filters.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      if (button.dataset.language !== undefined) {
        language = button.dataset.language;
      } else {
        genre = button.dataset.genre;
      }
      for (const option of button.parentElement.querySelectorAll('button')) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      let hasMatches = false;
      for (const { item, genres } of shelfEntries) {
        item.hidden = (language !== '' && item.dataset.language !== language)
          || (genre !== '' && !genres.includes(genre));
        if (!item.hidden) hasMatches = true;
      }
      noMatches.hidden = hasMatches;
    });
  }
  filters.hidden = false;
}

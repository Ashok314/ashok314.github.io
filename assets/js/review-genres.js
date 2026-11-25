const genreFilter = document.querySelector('.review-genre-filter');
const genreButtons = genreFilter.querySelectorAll('button[data-genre]');
const shelfEntries = Array.from(genreFilter.nextElementSibling.children, (item) => ({
  item,
  genres: JSON.parse(item.dataset.genres) || [],
}));

for (const button of genreButtons) {
  button.addEventListener('click', () => {
    const genre = button.dataset.genre;
    for (const option of genreButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const { item, genres } of shelfEntries) {
      item.hidden = genre !== '' && !genres.includes(genre);
    }
  });
}
genreFilter.hidden = false;

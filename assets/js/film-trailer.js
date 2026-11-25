const trailerLink = document.getElementById('film-trailer');
const youtubeLink = document.getElementById('film-youtube');
const filmScreen = document.querySelector('.film-screen');
const trailerUrl = new URL(trailerLink.href);
const videoId = trailerUrl.hostname === 'youtu.be'
  ? trailerUrl.pathname.slice(1)
  : ['www.youtube.com', 'youtube.com', 'm.youtube.com'].includes(trailerUrl.hostname)
    ? trailerUrl.searchParams.get('v')
    : null;

if (videoId && /^[\w-]{11}$/.test(videoId)) {
  trailerLink.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        filmScreen.clientWidth < 200 || filmScreen.clientHeight < 200) return;

    event.preventDefault();
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
    player.title = trailerLink.textContent.trim();
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    filmScreen.replaceChildren(player);
    trailerLink.hidden = true;
    youtubeLink.hidden = false;
    player.focus();
  });
}

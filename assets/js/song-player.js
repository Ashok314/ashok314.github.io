const songPlay = document.querySelector('[data-song-play]');
const songStop = document.querySelector('[data-song-stop]');
const songVideo = document.querySelector('[data-song-video]');
const songDeck = document.querySelector('[data-song-deck]');
const songVolume = document.querySelector('[data-song-volume]');
const songUrl = new URL(songPlay.href);
const songHost = songUrl.hostname.replace(/^www\./, '');
const songId = songHost === 'youtu.be' ? songUrl.pathname.split('/')[1]
  : ['youtube.com', 'm.youtube.com'].includes(songHost)
    ? songUrl.searchParams.get('v')
    : null;

let youtubeAPI;
let player;
let loadRequest = 0;

function loadYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  youtubeAPI ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.addEventListener('error', reject, { once: true });
    document.head.append(script);
  });
  return youtubeAPI;
}

function updateVolume() {
  const value = Number(songVolume.value);
  songDeck.style.setProperty('--volume-angle', `${value * 2.7 - 135}deg`);
  if (!songVolume.disabled) player?.setVolume(value);
}

if (songUrl.protocol === 'https:' && /^[\w-]{11}$/.test(songId ?? '')) {
  songPlay.addEventListener('click', async (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        songVideo.parentElement.clientWidth < 200) return;

    event.preventDefault();
    if (!songVideo.hidden) return;
    const request = ++loadRequest;
    const iframe = document.createElement('iframe');
    const params = new URLSearchParams({ autoplay: '1', playsinline: '1', enablejsapi: '1' });
    if (location.origin !== 'null') params.set('origin', location.origin);
    iframe.src = `https://www.youtube-nocookie.com/embed/${songId}?${params}`;
    iframe.title = songVideo.dataset.title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    songVideo.replaceChildren(iframe);
    songVideo.hidden = false;
    songPlay.setAttribute('aria-disabled', 'true');
    songStop.disabled = false;
    songStop.focus();

    try {
      const YouTube = await loadYouTubeAPI();
      if (request !== loadRequest) return;
      player = new YouTube.Player(iframe, {
        events: {
          onReady({ target }) {
            if (request !== loadRequest) return;
            songVolume.disabled = false;
            target.setVolume(Number(songVolume.value));
            songDeck.classList.toggle('is-playing', target.getPlayerState() === YouTube.PlayerState.PLAYING);
          },
          onStateChange({ data }) {
            if (request === loadRequest) songDeck.classList.toggle('is-playing', data === YouTube.PlayerState.PLAYING);
          },
        },
      });
    } catch {
      // The iframe and direct YouTube link still work without the control API.
    }
  });

  songStop.addEventListener('click', () => {
    loadRequest++;
    player?.destroy();
    player = undefined;
    songVideo.replaceChildren();
    songVideo.hidden = true;
    songStop.disabled = true;
    songVolume.disabled = true;
    songDeck.classList.remove('is-playing');
    songPlay.removeAttribute('aria-disabled');
    songPlay.focus();
  });

  songVolume.addEventListener('input', updateVolume);
  updateVolume();
}

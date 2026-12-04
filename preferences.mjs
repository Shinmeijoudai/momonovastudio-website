import { languages } from './languages.mjs?v=account';

const language = document.querySelector('#site-language');
const languageLabels = document.querySelectorAll('#site-language-label, #site-language-select-label');
const playerLabel = document.querySelector('#site-player-label');
const music = document.querySelector('#site-music');
const toggle = document.querySelector('#site-music-toggle');
const icon = document.querySelector('#site-music-icon');
const volume = document.querySelector('#site-volume');
const volumeLabel = document.querySelector('#site-volume-label');
const volumeLabels = {
  en: 'Music volume', ja: '音楽の音量', ko: '음악 볼륨',
  'zh-CN': '音乐音量', 'zh-TW': '音樂音量', es: 'Volumen de la música',
  'pt-BR': 'Volume da música', id: 'Volume musik', th: 'ระดับเสียงเพลง',
  vi: 'Âm lượng nhạc', fil: 'Lakas ng musika',
};
const stored = key => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch {}
};
const languageKey = 'momonova-language';
const musicKey = 'momonova-music-paused';
const volumeKey = 'momonova-volume';
const defaultLocale = 'en';
let locale = defaultLocale;
let pausedByVisitor = stored(musicKey) === '1';
let attemptedOnGesture = false;
const savedVolume = stored(volumeKey);
if (savedVolume !== null && Number.isFinite(Number(savedVolume))) volume.value = savedVolume;
music.volume = Number(volume.value) / 100;
music.muted = Number(volume.value) === 0;

volume.addEventListener('input', () => {
  music.volume = Number(volume.value) / 100;
  music.muted = Number(volume.value) === 0;
  save(volumeKey, volume.value);
  renderMusic();
});

function renderMusic() {
  const label = languages[locale][music.paused ? 2 : 3];
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
  icon.src = music.paused ? '/assets/controls/play.svg' : '/assets/controls/pause.svg';
  document.querySelector('.player-trigger')?.classList.toggle('is-off', music.paused || music.muted);
}

function applyLanguage(value) {
  locale = Object.hasOwn(languages, value) ? value : defaultLocale;
  const words = languages[locale];
  language.value = locale;
  languageLabels.forEach(label => { label.textContent = words[1]; label.lang = locale; });
  playerLabel.textContent = words[6];
  playerLabel.lang = locale;
  toggle.lang = locale;
  volumeLabel.lang = locale;
  volumeLabel.textContent = volumeLabels[locale];
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = words[Number(element.dataset.copy)];
    element.lang = locale;
  });
  renderMusic();
}

// Music continues across pages: the position is saved when a page closes and resumed on the next.
const positionKey = 'momonova-music-position';
let resumeFrom = null;
try { resumeFrom = JSON.parse(sessionStorage.getItem(positionKey)); } catch {}
const savePosition = () => {
  try { sessionStorage.setItem(positionKey, JSON.stringify({ t: music.currentTime || 0, at: Date.now(), playing: !music.paused })); } catch {}
};
window.addEventListener('pagehide', savePosition);
function seekToSaved() {
  if (!resumeFrom || !Number.isFinite(resumeFrom.t)) return;
  const target = resumeFrom.t + (resumeFrom.playing ? (Date.now() - resumeFrom.at) / 1000 : 0);
  resumeFrom = null;
  const apply = () => { music.currentTime = music.duration ? target % music.duration : target; };
  if (music.readyState >= 1) apply(); else music.addEventListener('loadedmetadata', apply, { once: true });
}

async function playMusic() {
  if (pausedByVisitor) return;
  seekToSaved();
  try { await music.play(); } catch { renderMusic(); }
}

// Hand audio over to the game: website music pauses whenever game audio starts,
// in this tab or any other, and when the visitor opens the Play Demo.
// This never changes the visitor's own pause or mute choice.
if ('BroadcastChannel' in window) {
  new BroadcastChannel('momonova-audio').addEventListener('message', event => {
    if (event.data?.type === 'game-audio' && !music.paused) music.pause();
  });
}
document.addEventListener('click', event => {
  if (!event.target.closest?.('a[href^="/play"]')) return;
  attemptedOnGesture = true;
  savePosition();
  music.pause();
}, true);

language.addEventListener('change', () => {
  applyLanguage(language.value);
  save(languageKey, locale);
});
music.addEventListener('play', renderMusic);
music.addEventListener('pause', renderMusic);
toggle.addEventListener('click', () => {
  attemptedOnGesture = true;
  pausedByVisitor = !music.paused;
  save(musicKey, pausedByVisitor ? '1' : '0');
  if (pausedByVisitor) music.pause();
  else playMusic();
});
for (const event of ['click', 'keydown']) {
  document.addEventListener(event, event => {
    if (attemptedOnGesture || event.target.closest?.('#site-music-toggle')) return;
    attemptedOnGesture = true;
    playMusic();
  });
}
applyLanguage(stored(languageKey));
playMusic();

const preferences = document.querySelector('.site-preferences');
const menus = preferences.querySelectorAll('details');
for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (!menu.open) return;
    for (const other of menus) if (other !== menu) other.open = false;
  });
}
document.addEventListener('click', event => {
  if (preferences.contains(event.target)) return;
  for (const menu of menus) menu.open = false;
});
preferences.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  const openMenu = event.target.closest('details[open]');
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  }
});


// Keep the header and its audio element mounted while switching website pages.
let navigation;
function canNavigate(url) {
  return url.origin === location.origin && url.pathname.endsWith('/') &&
    !url.pathname.startsWith('/play/') && !url.pathname.startsWith('/api/');
}
async function navigate(url, push) {
  navigation?.abort();
  const controller = new AbortController();
  navigation = controller;
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw Error();
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    if (controller.signal.aborted) return;
    const next = ['main#main', 'footer', '#welcome'].map(selector =>
      [document.querySelector(selector), page.querySelector(selector)]);
    if (!next[0][0] || !next[0][1] || !next[1][0] || !next[1][1]) throw Error();
    if (push) history.pushState(null, '', url);
    for (const [current, incoming] of next) {
      if (current && incoming) current.replaceWith(incoming);
      else if (current) current.remove();
      else if (incoming) document.body.append(incoming);
    }
    document.title = page.title;
    document.querySelector('.nav')?.classList.remove('open');
    document.querySelector('.menu')?.setAttribute('aria-expanded', 'false');
    applyLanguage(locale);
    document.dispatchEvent(new Event('momonova:page'));
    const main = document.querySelector('#main');
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    const anchor = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  } catch {
    if (!controller.signal.aborted) {
      if (push) location.assign(url);
      else location.reload();
    }
  }
}
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const url = new URL(link.href);
  if (!canNavigate(url) || (url.pathname === location.pathname && url.search === location.search)) return;
  event.preventDefault();
  navigate(url, true);
});
window.addEventListener('popstate', () => {
  const url = new URL(location.href);
  if (canNavigate(url)) navigate(url, false);
  else location.reload();
});

// Close a header menu after one of its links is used, since the header stays on screen between pages.
preferences.addEventListener('click', event => {
  const link = event.target.closest('.preference-panel a');
  if (link) link.closest('details').open = false;
});

const storageKey = 'nsg-kage-language-choice';
const requested = new URLSearchParams(location.search).get('lang');
const supported = value => value === 'en' || value === 'ko';
let saved;

try {
  saved = localStorage.getItem(storageKey);
  if (supported(requested)) localStorage.setItem(storageKey, requested);
} catch {
  // 저장소를 사용할 수 없어도 URL로 언어를 선택할 수 있다.
}

// 한국에만 출시하므로 기본 언어는 한국어
const language = supported(requested) ? requested : supported(saved) ? saved : 'ko';
document.documentElement.lang = language;
document.title = language === 'ko' ? '포켓 비트 : 타워 디펜스 인크리멘탈 | NovaSolidGames' : 'Pocket Beat TD | NovaSolidGames';

document.querySelectorAll('[data-language]').forEach(link => {
  if (link.dataset.language === language) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
});

document.querySelectorAll('[data-studio]').forEach(link => {
  link.href = `../?lang=${language}#pathways`;
});

const storageKey = 'nsg-kage-language-choice';
const requested = new URLSearchParams(location.search).get('lang');
const supported = value => value === 'en' || value === 'ko' || value === 'ja' || value === 'zh';
let saved;

try {
  saved = localStorage.getItem(storageKey);
  if (supported(requested)) localStorage.setItem(storageKey, requested);
} catch {
  // 저장소를 사용할 수 없어도 URL로 언어를 선택할 수 있다.
}

// 고른 적이 없으면 브라우저 언어로: 한국어, 일본어, 번체 중국어(대만 · 홍콩), 그 밖은 영어
const browser = (navigator.languages && navigator.languages[0]) || navigator.language || '';
const fromBrowser = (() => {
  const value = browser.toLowerCase();
  if (value.startsWith('ko')) return 'ko';
  if (value.startsWith('ja')) return 'ja';
  if (value === 'zh-tw' || value === 'zh-hk' || value === 'zh-mo' || value.startsWith('zh-hant')) return 'zh';
  return 'en';
})();
const language = supported(requested) ? requested : supported(saved) ? saved : fromBrowser;
const titles = {
  ko: '포켓 비트 : 타워 디펜스 인크리멘탈 | NovaSolidGames',
  en: 'Pocket Beat TD | NovaSolidGames',
  ja: 'Pocket Beat TD | NovaSolidGames',
  zh: 'Pocket Beat TD | NovaSolidGames',
};
document.documentElement.lang = language === 'zh' ? 'zh-Hant' : language;
document.title = titles[language];

document.querySelectorAll('[data-language]').forEach(link => {
  if (link.dataset.language === language) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
});

document.querySelectorAll('[data-studio]').forEach(link => {
  link.href = `../?lang=${language}#pathways`;
});

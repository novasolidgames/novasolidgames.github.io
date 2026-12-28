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

// 고른 적이 없으면 브라우저 언어로: 한국어, 일본어, 번체 중국어(대만, 홍콩), 그 밖은 영어
const browser = (navigator.languages && navigator.languages[0]) || navigator.language || '';
const fromBrowser = (() => {
  const value = browser.toLowerCase();
  if (value.startsWith('ko')) return 'ko';
  if (value.startsWith('ja')) return 'ja';
  if (value === 'zh-tw' || value === 'zh-hk' || value === 'zh-mo' || value.startsWith('zh-hant')) return 'zh';
  return 'en';
})();
const language = supported(requested) ? requested : supported(saved) ? saved : fromBrowser;
const title = { ko: '도토리 휴게소', en: 'Acorn Rest Stop', ja: 'どんぐりサービスエリア', zh: '橡實休息站' }[language];
document.documentElement.lang = language === 'zh' ? 'zh-Hant' : language;
document.title = `${title} | NovaSolidGames`;

document.querySelectorAll('[data-language]').forEach(link => {
  if (link.dataset.language === language) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
});

document.querySelectorAll('[data-studio]').forEach(link => {
  link.href = `../?lang=${language}#pathways`;
});

// Site root: send the visitor to a saved language or to the browser language; English by default.
// Without JavaScript the page simply shows three language buttons.
(function () {
  var supported = ['kk', 'ru', 'en'];
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* storage blocked */ }
  var browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  var lang = supported.indexOf(saved) >= 0 ? saved : browser.slice(0, 2).toLowerCase();
  if (supported.indexOf(lang) < 0) lang = 'en';
  window.location.replace(lang + '/index.html');
})();

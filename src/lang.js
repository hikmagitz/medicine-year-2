// The language of the site: English (default) or French. The choice is kept in this browser.
// A link ending in ?lang=fr (or ?lang=en) also sets it, so a French link can be shared.
// T('English', 'Français') returns the text in the reader's language.
const KEY = 'medicine-y2-lang';
export const LANG = (() => {
  const asked = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('lang');
  try {
    if (asked === 'fr' || asked === 'en') localStorage.setItem(KEY, asked);
    return (asked || localStorage.getItem(KEY)) === 'fr' ? 'fr' : 'en';
  } catch { return asked === 'fr' ? 'fr' : 'en'; }
})();
export const FR = LANG === 'fr';
export const T = (en, fr) => FR && fr != null ? fr : en;
// Switching reloads the page, so every text, lesson and tool is drawn again in the new language.
export const setLang = l => {
  try { localStorage.setItem(KEY, l); } catch { }
  const u = new URL(location.href);
  if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u.href); } else location.reload();
};

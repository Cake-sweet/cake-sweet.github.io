/**
 * ============================================================
 *  LINGUE
 * ============================================================
 *  Per aggiungere una lingua (es. spagnolo):
 *   1. aggiungila a `languages` qui sotto;
 *   2. aggiungi le sue traduzioni in src/i18n/ui.ts;
 *   3. (facoltativo) aggiungi la chiave `es` ai testi in src/data/:
 *      dove manca, viene usato il testo nella lingua predefinita.
 *  La pagina viene creata automaticamente su /es/.
 */

export const languages = {
  it: { label: 'Italiano', short: 'IT', locale: 'it_IT', hreflang: 'it-IT' },
  en: { label: 'English', short: 'EN', locale: 'en_US', hreflang: 'en-US' },
} as const;

export type Lang = keyof typeof languages;

/** Lingua del sito principale (servita su "/", le altre su "/<lingua>/") */
export const defaultLang: Lang = 'it';

export const langs = Object.keys(languages) as Lang[];

/**
 * Un testo tradotto: o una stringa uguale per tutte le lingue
 * (es. nomi di tecnologie), o un oggetto { it: '…', en: '…' }.
 * La lingua predefinita è obbligatoria, le altre facoltative.
 */
export type Localized<T = string> = T | ({ [K in typeof defaultLang]: T } & Partial<Record<Lang, T>>);

/** Restituisce il testo nella lingua richiesta (o in quella predefinita se manca). */
export function t<T>(value: Localized<T>, lang: Lang): T {
  if (value !== null && typeof value === 'object' && !Array.isArray(value) && defaultLang in value) {
    const map = value as Partial<Record<Lang, T>>;
    return (map[lang] ?? map[defaultLang]) as T;
  }
  return value as T;
}

/** Ricava la lingua dall'URL della pagina (es. /en/ → "en"). */
export function getLang(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return langs.includes(first as Lang) ? (first as Lang) : defaultLang;
}

/** Percorso di una pagina in una lingua: ("/", "en") → "/en/" */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Parametri per le route dinamiche [...lang] (undefined = lingua predefinita) */
export function langPaths() {
  return langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang } }));
}

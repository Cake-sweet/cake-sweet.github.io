/**
 * Testi fissi dell'interfaccia (bottoni, etichette, messaggi).
 * I contenuti personali sono invece in src/data/.
 */
import { defaultLang, type Lang } from './index';

export const ui = {
  it: {
    'hero.greeting': 'Ciao, sono',
    'hero.contact': 'Contattami',
    'hero.cv': 'Scarica CV',
    'hero.photoAlt': 'Foto di',
    'nav.toggleTheme': 'Cambia tema chiaro/scuro',
    'nav.openMenu': 'Apri il menu',
    'nav.language': 'Lingua',
    'nav.skip': 'Vai al contenuto',
    'projects.source': 'Codice sorgente',
    'projects.demo': 'Demo',
    'footer.madeWith': 'Realizzato con',
    '404.label': 'Errore 404',
    '404.title': 'Pagina non trovata',
    '404.shell': 'nessun file o directory con questo nome',
    '404.text': 'Il link potrebbe essere sbagliato o la pagina potrebbe essere stata spostata.',
    '404.home': 'Torna alla home',
  },
  en: {
    'hero.greeting': 'Hi, I’m',
    'hero.contact': 'Get in touch',
    'hero.cv': 'Download CV',
    'hero.photoAlt': 'Photo of',
    'nav.toggleTheme': 'Toggle light/dark theme',
    'nav.openMenu': 'Open menu',
    'nav.language': 'Language',
    'nav.skip': 'Skip to content',
    'projects.source': 'Source code',
    'projects.demo': 'Live demo',
    'footer.madeWith': 'Built with',
    '404.label': 'Error 404',
    '404.title': 'Page not found',
    '404.shell': 'no such file or directory',
    '404.text': 'The link may be broken, or the page may have been moved.',
    '404.home': 'Back to home',
  },
} satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

/** Restituisce una funzione di traduzione per la lingua data: tr('hero.contact') */
export function useTranslations(lang: Lang) {
  return (key: UiKey): string =>
    (ui[lang] as Partial<Record<UiKey, string>>)[key] ?? ui[defaultLang][key];
}

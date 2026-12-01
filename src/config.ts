/**
 * ============================================================
 *  CONFIGURAZIONE DEL SITO
 * ============================================================
 *  Impostazioni generali: SEO, tema predefinito, sezioni mostrate
 *  e loro ordine. I contenuti veri e propri sono in src/data/,
 *  le lingue disponibili in src/i18n/index.ts.
 *
 *  I testi tradotti si scrivono così: { it: '…', en: '…' }
 */
import type { Localized } from './i18n';

export type SectionId = 'about' | 'education' | 'skills' | 'projects' | 'interests' | 'contact';

export const site = {
  /** URL pubblico del sito (usato per SEO e anteprime social) */
  url: 'https://lorenzodigiand.github.io',
  /** Titolo nella scheda del browser */
  title: 'Lorenzo Di Giandomenico Portfolio',
  /** Descrizione per motori di ricerca e anteprime social */
  description: {
    it: 'Portfolio personale: formazione in Informatica, progetti, passioni e contatti.',
    en: 'Personal portfolio: Computer Science background, projects, interests and contacts.',
  } as Localized,
  /** Tema iniziale per chi visita il sito la prima volta: 'dark' | 'light' */
  defaultTheme: 'dark' as 'dark' | 'light',
  /** Mostra il pulsante per cambiare tema chiaro/scuro */
  showThemeToggle: true,

  /**
   * Sezioni della pagina, nell'ordine in cui compaiono.
   * Per nasconderne una, toglila dalla lista; per spostarla, cambia l'ordine.
   * `label` è il testo nel menu di navigazione.
   */
  sections: [
    { id: 'about', label: { it: 'Chi sono', en: 'About' } },
    { id: 'education', label: { it: 'Formazione', en: 'Education' } },
    { id: 'skills', label: { it: 'Competenze', en: 'Skills' } },
    { id: 'projects', label: { it: 'Progetti', en: 'Projects' } },
    { id: 'interests', label: { it: 'Passioni', en: 'Interests' } },
    { id: 'contact', label: { it: 'Contatti', en: 'Contact' } },
  ] satisfies { id: SectionId; label: Localized }[],
};

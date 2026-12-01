/**
 * ============================================================
 *  CONFIGURAZIONE DEL SITO
 * ============================================================
 *  Impostazioni generali: SEO, tema predefinito, sezioni mostrate
 *  e loro ordine. I contenuti veri e propri sono in src/data/.
 */

export type SectionId = 'about' | 'education' | 'skills' | 'projects' | 'interests' | 'contact';

export const site = {
  /** URL pubblico del sito (usato per SEO e anteprime social) */
  url: 'https://lorenzodigiand.github.io',
  /** Titolo nella scheda del browser */
  title: 'Lorenzo Di Giandomenico Portfolio',
  /** Descrizione per motori di ricerca e anteprime social */
  description: 'Portfolio personale: formazione in Informatica, progetti, passioni e contatti.',
  /** Lingua della pagina */
  lang: 'it',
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
    { id: 'about', label: 'Chi sono' },
    { id: 'education', label: 'Formazione' },
    { id: 'skills', label: 'Competenze' },
    { id: 'projects', label: 'Progetti' },
    { id: 'interests', label: 'Passioni' },
    { id: 'contact', label: 'Contatti' },
  ] satisfies { id: SectionId; label: string }[],
};

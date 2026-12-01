/**
 * ============================================================
 *  PROFILO — chi sei, presentazione e contatti.
 * ============================================================
 *  Tutti i testi marcati TODO sono segnaposto da sostituire.
 *  Le icone accettano i nomi di https://lucide.dev/icons
 *  (in kebab-case, es. "graduation-cap") oppure "github" / "linkedin".
 */

export const profile = {
  firstName: 'Lorenzo',
  lastName: 'Di Giandomenico', // TODO
  /** Ruolo mostrato sotto al nome */
  role: 'Studente Magistrale di Informatica', // TODO
  /** Frase breve d'impatto nella hero */
  tagline:
    'Mi appassiona costruire software chiaro, veloce e ben progettato, dal backend alle interfacce.', // TODO
  location: 'Italia', // TODO
  /** Badge di stato nella hero (lascia stringa vuota per nasconderlo) */
  status: 'Aperto a stage e collaborazioni', // TODO
  /**
   * Foto profilo: metti il file in /public (es. public/avatar.jpg)
   * e scrivi qui '/avatar.jpg'. Se vuoto, vengono mostrate le iniziali.
   */
  avatar: '',
  /** CV scaricabile: metti il PDF in /public (es. public/cv.pdf). Vuoto = nessun bottone. */
  cv: '',

  /** Paragrafi della sezione "Chi sono" */
  about: [
    'Ciao! Sono Lorenzo, studente magistrale di Informatica con la passione per lo sviluppo software e per tutto ciò che sta dietro a un sistema ben fatto.', // TODO
    'Durante gli studi ho approfondito algoritmi, sistemi operativi, reti e basi di dati, e nel tempo libero sperimento con nuovi linguaggi e strumenti.', // TODO
    'Mi piace imparare costruendo: ogni progetto è un’occasione per capire qualcosa di nuovo.', // TODO
  ],

  /** Piccoli dati in evidenza accanto al "Chi sono" (opzionale, può essere vuoto) */
  highlights: [
    { label: 'Anni di studio', value: '5' }, // TODO
    { label: 'Progetti', value: '10+' }, // TODO
    { label: 'Linguaggi', value: '6' }, // TODO
  ],
};

/** Testo introduttivo della sezione Contatti */
export const contactIntro =
  'Che si tratti di un’opportunità, una collaborazione o solo due chiacchiere, scrivimi pure: rispondo volentieri.';

/** Contatti e social. L'ordine qui è l'ordine sul sito. */
export const socials = [
  {
    label: 'Email',
    handle: 'lorenzodigiand@gmail.com', // TODO
    href: 'mailto:lorenzodigiand@gmail.com', // TODO
    icon: 'mail',
  },
  {
    label: 'GitHub',
    handle: '@lorenzodigiand',
    href: 'https://github.com/lorenzodigiand',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'Lorenzo Di Giandomenico', // TODO
    href: 'https://www.linkedin.com/in/lorenzo-di-giandomenico-ba193a389', // TODO
    icon: 'linkedin',
  },
];

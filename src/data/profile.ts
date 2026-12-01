/**
 * ============================================================
 *  PROFILO — chi sei, presentazione e contatti.
 * ============================================================
 *  Testi tradotti: { it: '…', en: '…' }. Una stringa semplice
 *  vale per tutte le lingue. Se una traduzione manca, si usa l'italiano.
 *  Le icone accettano i nomi di https://lucide.dev/icons
 *  (in kebab-case, es. "graduation-cap") oppure "github" / "linkedin".
 */
import type { Localized } from '../i18n';

export const profile = {
  firstName: 'Lorenzo',
  lastName: 'Di Giandomenico',
  /** Ruolo mostrato sotto al nome */
  role: {
    it: 'Studente Magistrale di Informatica',
    en: 'MSc Computer Science Student',
  } as Localized,
  /** Frase breve d'impatto nella hero */
  tagline: {
    it: 'Mi appassiona costruire software chiaro, veloce e ben progettato, dal backend alle interfacce.',
    en: 'I love building clear, fast and well-designed software, from the backend to the interface.',
  } as Localized,
  location: { it: 'Teramo, Italia', en: 'Teramo, Italy' } as Localized,
  /** Badge di stato nella hero (lascia stringa vuota per nasconderlo) */
  status: {
    it: 'Aperto a stage e collaborazioni',
    en: 'Open to internships and collaborations',
  } as Localized,
  /**
   * Foto profilo: metti il file in src/assets/ (es. src/assets/avatar.jpg)
   * e scrivi qui solo il nome del file. Viene ottimizzata automaticamente
   * e usata anche nell'immagine di anteprima social.
   * Se vuoto, vengono mostrate le iniziali.
   */
  avatar: 'avatar.jpg',
  /**
   * CV scaricabile: metti il PDF in /public (es. public/cv.pdf) e scrivi '/cv.pdf'.
   * Puoi indicarne uno per lingua: { it: '/cv-it.pdf', en: '/cv-en.pdf' }.
   * Vuoto = nessun bottone.
   */
  cv: '' as Localized,

  /** Paragrafi della sezione "Chi sono" */
  about: {
    it: [
      'Ciao! Sono Lorenzo, studente magistrale di Informatica con la passione per lo sviluppo software e per tutto ciò che sta dietro a un sistema ben fatto.', // TODO
      'Durante gli studi ho approfondito algoritmi, sistemi operativi, reti e basi di dati, e nel tempo libero sperimento con nuovi linguaggi e strumenti.', // TODO
      'Mi piace imparare costruendo: ogni progetto è un’occasione per capire qualcosa di nuovo.',
    ],
    en: [
      'Hi! I’m Lorenzo, an MSc Computer Science student with a passion for software development and for everything that goes into a well-built system.',
      'During my studies I’ve gone deep into algorithms, operating systems, networks and databases, and in my spare time I experiment with new languages and tools.',
      'I like to learn by building: every project is a chance to understand something new.',
    ],
  } as Localized<string[]>,

  /** Piccoli dati in evidenza accanto al "Chi sono" (opzionale, può essere vuoto) */
  highlights: [
    { label: { it: 'Anni di studio Universitari', en: 'Years at university' }, value: '5' },
    { label: { it: 'Progetti', en: 'Projects' }, value: '6+' },
    { label: { it: 'Linguaggi di Programmazione', en: 'Programming languages' }, value: '7+' },
  ] as { label: Localized; value: string }[],
};

/** Testo introduttivo della sezione Contatti */
export const contactIntro: Localized = {
  it: 'Che si tratti di un’opportunità, una collaborazione o solo due chiacchiere, scrivimi pure: rispondo volentieri appena possibile.',
  en: 'Whether it’s an opportunity, a collaboration or just a chat, feel free to reach out: I’ll get back to you as soon as I can.',
};

/** Contatti e social. L'ordine qui è l'ordine sul sito. */
export const socials: { label: Localized; handle: string; href: string; icon: string }[] = [
  {
    label: 'Email',
    handle: 'lorenzodigiand@gmail.com',
    href: 'mailto:lorenzodigiand@gmail.com',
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
    handle: 'Lorenzo Di Giandomenico',
    href: 'https://www.linkedin.com/in/lorenzo-di-giandomenico-ba193a389',
    icon: 'linkedin',
  },
];

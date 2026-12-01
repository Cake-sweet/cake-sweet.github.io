/**
 * FORMAZIONE — percorso di studi, dal più recente al più vecchio.
 * Campi opzionali: location, grade, description, highlights.
 * Testi tradotti: { it: '…', en: '…' } (una stringa semplice vale per tutte le lingue).
 */
import type { Localized } from '../i18n';

export interface EducationItem {
  title: Localized;
  institution: Localized;
  period: Localized;
  location?: Localized;
  grade?: string;
  description?: Localized;
  highlights?: Localized<string[]>;
}

export const education: EducationItem[] = [
  {
    title: { it: 'Laurea Magistrale in Informatica', en: 'MSc in Computer Science' },
    institution: { it: 'Università degli studi dell\'Aquila', en: 'University of L\'Aquila' },
    period: { it: '2025 — in corso', en: '2025 — present' },
    location: 'L\'Aquila',
    description: {
      it: 'Curriculum ASE: Advanced Software Engineering.',
      en: 'ASE curriculum: Advanced Software Engineering.',
    },
    highlights: {
      it: ['Ingegneria del Software', 'Machine Learning', 'Software Quality'],
      en: ['Software Engineering', 'Machine Learning', 'Software Quality'],
    },
  },
  {
    title: { it: 'Laurea Triennale in Informatica', en: 'BSc in Computer Science' },
    institution: { it: 'Università degli studi dell\'Aquila', en: 'University of L\'Aquila' },
    period: '2022 — 2025',
    location: 'L\'Aquila',
    grade: '110/110',
    description: {
      it: 'Tesi: Un’applicazione per il monitoraggio e la valutazione dei processi di insegnamento-apprendimento.',
      en: 'Thesis: An application for monitoring and assessing teaching and learning processes.',
    },
    highlights: {
      it: ['Algoritmi e strutture dati', 'Sistemi operativi', 'Basi di dati', 'Reti'],
      en: ['Algorithms and data structures', 'Operating systems', 'Databases', 'Networks'],
    },
  },
  {
    title: {
      it: 'Diploma di Maturità Tecnica Ragioneria Programmatori',
      en: 'Technical High School Diploma in Accounting and Programming',
    },
    institution: 'Istituto Tecnico Pascal-Comi-Forti',
    period: '2017 — 2022',
    location: 'Teramo',
  },
];

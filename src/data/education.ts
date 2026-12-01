/**
 * FORMAZIONE — percorso di studi, dal più recente al più vecchio.
 * Campi opzionali: grade, description, highlights.
 */

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  location?: string;
  grade?: string;
  description?: string;
  highlights?: string[];
}

export const education: EducationItem[] = [
  {
    title: 'Laurea Magistrale in Informatica', // TODO
    institution: 'Università degli studi dell\'Aquila',
    period: '2025 — in corso',
    location: 'L\'Aquila',
    description: 'Curriculum ASE: Advanced Software Engineering.',
    highlights: ['Ingegneria del Software', 'Machine Learning', 'Software Quality'],
  },
  {
    title: 'Laurea Triennale in Informatica', // TODO
    institution: 'Università degli studi dell\'Aquila',
    period: '2022 — 2025',
    location: 'L\'Aquila',
    grade: '110/110',
    description: 'Tesi: Un’applicazione per il monitoraggio e la valutazione dei processi di insegnamento-apprendimento.',
    highlights: ['Algoritmi e strutture dati', 'Sistemi operativi', 'Basi di dati', 'Reti'],
  },
  {
    title: 'Diploma di Maturità Tecnica - Ragioneria Programmatori', // TODO
    institution: 'Istituto Tecnico Pascal-Comi-Forti',
    period: '2017 — 2022',
    location: 'Teramo',
  },
];

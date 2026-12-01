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
    institution: 'Università di …',
    period: '2025 — in corso',
    location: 'Città',
    description: 'Curriculum in …: sistemi distribuiti, machine learning, sicurezza.',
    highlights: ['Sistemi distribuiti', 'Machine Learning', 'Sicurezza informatica'],
  },
  {
    title: 'Laurea Triennale in Informatica', // TODO
    institution: 'Università di …',
    period: '2022 — 2025',
    location: 'Città',
    grade: '110/110',
    description: 'Tesi: “Titolo della tesi” — breve descrizione di cosa hai fatto.',
    highlights: ['Algoritmi e strutture dati', 'Sistemi operativi', 'Basi di dati', 'Reti'],
  },
  {
    title: 'Diploma di Liceo Scientifico', // TODO
    institution: 'Istituto …',
    period: '2017 — 2022',
    location: 'Città',
  },
];

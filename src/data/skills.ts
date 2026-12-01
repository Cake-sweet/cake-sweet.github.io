/**
 * COMPETENZE — raggruppate per categoria.
 * Aggiungi, togli o rinomina liberamente categorie e voci.
 * Testi tradotti: { it: '…', en: '…' } (una stringa semplice vale per tutte le lingue).
 */
import type { Localized } from '../i18n';

export interface SkillGroup {
  title: Localized;
  icon: string; // nome icona Lucide, es. "code", "database", "wrench"
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: { it: 'Linguaggi', en: 'Languages' },
    icon: 'code',
    items: ['Java', 'Python', 'C', 'HTML & CSS', 'SQL', 'Bash'],
  },
  {
    title: 'Web & Framework',
    icon: 'layout-template',
    items: ['Astro', 'React', 'Node.js', 'Tailwind CSS', 'SOAP & REST API'],
  },
  {
    title: { it: 'Dati & Sistemi', en: 'Data & Systems' },
    icon: 'database',
    items: ['MySQL', 'SQLite', 'Linux', 'Docker'],
  },
  {
    title: { it: 'Strumenti', en: 'Tools' },
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'LLMs'],
  },
];

/**
 * COMPETENZE — raggruppate per categoria.
 * Aggiungi, togli o rinomina liberamente categorie e voci.
 */

export interface SkillGroup {
  title: string;
  icon: string; // nome icona Lucide, es. "code", "database", "wrench"
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Linguaggi',
    icon: 'code',
    items: ['Java', 'Python', 'C', 'HTML & CSS', 'SQL', 'Bash'],
  },
  {
    title: 'Web & Framework',
    icon: 'layout-template',
    items: ['Astro', 'React', 'Node.js', 'Tailwind CSS', 'SOAP & REST API'],
  },
  {
    title: 'Dati & Sistemi',
    icon: 'database',
    items: ['MySQL', 'SQLite', 'Linux', 'Docker'],
  },
  {
    title: 'Strumenti',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'VS Code', 'LLMs'],
  },
];

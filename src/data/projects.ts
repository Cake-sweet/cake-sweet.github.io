/**
 * PROGETTI — i lavori da mettere in vetrina.
 * `repo` e `demo` sono opzionali. `featured: true` dà alla card più risalto.
 */

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Portfolio personale',
    description:
      'Questo sito: statico, veloce e facilmente personalizzabile. Realizzato con Astro e Tailwind CSS, pubblicato su GitHub Pages con deploy automatico.',
    tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    repo: 'https://github.com/lorenzodigiand/lorenzodigiand.github.io',
    demo: 'https://lorenzodigiand.github.io',
    featured: true,
  },
  {
    title: 'SoccorsoWeb',
    description: 'Web-App per inviare richieste di soccorso in caso di emergenza senza necessità di registrazione. La piattaforma è pensata per supportare realtà locali nella convalida e nella gestione di tali richieste, trasformandole in missioni completamente tracciabili..',
    tags: ['Java', 'Jakarta EE', 'Apache FreeMarker', 'MySQL'],
    repo: 'https://github.com/UniPrograms/SoccorsoWeb',
  },
  {
    title: 'Clash of Univaq',
    description: 'Progetto per il corso di Laboratorio di Programmazione ad Oggetti A.A 2022/23.',
    tags: ['Java', 'Git', 'Maven'],
    repo: 'https://github.com/lorenzodigiand/Clash-of-Univaq',
  },
];

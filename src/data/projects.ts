/**
 * PROGETTI — i lavori da mettere in vetrina.
 * `repo` e `demo` sono opzionali. `featured: true` dà alla card più risalto.
 * Testi tradotti: { it: '…', en: '…' } (una stringa semplice vale per tutte le lingue).
 */
import type { Localized } from '../i18n';

export interface Project {
  title: Localized;
  description: Localized;
  tags: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: { it: 'Portfolio personale', en: 'Personal portfolio' },
    description: {
      it: 'Questo sito: statico, veloce e facilmente personalizzabile. Realizzato con Astro e Tailwind CSS, pubblicato su GitHub Pages con deploy automatico.',
      en: 'This website: static, fast and easy to customise. Built with Astro and Tailwind CSS, published on GitHub Pages with automated deployment.',
    },
    tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    repo: 'https://github.com/lorenzodigiand/lorenzodigiand.github.io',
    demo: 'https://lorenzodigiand.github.io',
    featured: true,
  },
  {
    title: 'SoccorsoWeb',
    description: {
      it: 'Web-App per inviare richieste di soccorso in caso di emergenza senza necessità di registrazione. La piattaforma è pensata per supportare realtà locali nella convalida e nella gestione di tali richieste, trasformandole in missioni completamente tracciabili.',
      en: 'A web app for sending emergency rescue requests without having to register. The platform helps local organisations validate and manage these requests, turning them into fully traceable missions.',
    },
    tags: ['Java', 'Jakarta EE', 'Apache FreeMarker', 'MySQL'],
    repo: 'https://github.com/UniPrograms/SoccorsoWeb',
  },
  {
    title: 'Clash of Univaq',
    description: {
      it: 'Progetto per il corso di Laboratorio di Programmazione ad Oggetti A.A 2022/23.',
      en: 'Project for the Object-Oriented Programming Lab course, academic year 2022/23.',
    },
    tags: ['Java', 'Git', 'Maven'],
    repo: 'https://github.com/lorenzodigiand/Clash-of-Univaq',
  },
];

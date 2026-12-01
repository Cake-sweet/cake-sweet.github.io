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
    title: 'Nome progetto', // TODO
    description: 'Una o due righe su cosa fa, che problema risolve e cosa hai imparato realizzandolo.',
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    repo: 'https://github.com/lorenzodigiand',
  },
  {
    title: 'Progetto universitario', // TODO
    description: 'Descrizione di un progetto d’esame o di gruppo di cui vai fiero.',
    tags: ['Java', 'Algoritmi'],
    repo: 'https://github.com/lorenzodigiand',
  },
];

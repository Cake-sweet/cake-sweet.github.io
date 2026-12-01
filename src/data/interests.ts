/**
 * PASSIONI — un accenno a chi sei fuori dallo studio.
 * Icone: nomi da https://lucide.dev/icons (es. "music", "camera", "mountain", "gamepad-2").
 */

export interface Interest {
  title: string;
  icon: string;
  description: string;
}

export const interests: Interest[] = [
  {
    title: 'Open source',
    icon: 'git-branch',
    description: 'Mi piace esplorare e conoscere nuovi progetti open source.',
  },
  {
    title: 'Musica',
    icon: 'music',
    description: 'Ascolto di tutto, e ogni tanto provo a suonare qualcosa.',
  },
  {
    title: 'Manga',
    icon: 'book-image',
    description: 'Amo leggere nel tempo libero fumetti, specialmente Manga giapponesi.',
  },
  {
    title: 'Videogiochi',
    icon: 'gamepad-2',
    description: 'Da giocatore e da curioso di come sono fatti dietro le quinte.',
  },
];

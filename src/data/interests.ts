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
    title: 'Open source', // TODO
    icon: 'git-branch',
    description: 'Mi piace esplorare progetti open source e contribuire quando posso.',
  },
  {
    title: 'Musica', // TODO
    icon: 'music',
    description: 'Ascolto di tutto, e ogni tanto provo a suonare qualcosa.',
  },
  {
    title: 'Montagna', // TODO
    icon: 'mountain',
    description: 'Il modo migliore per staccare dallo schermo è un sentiero in quota.',
  },
  {
    title: 'Videogiochi', // TODO
    icon: 'gamepad-2',
    description: 'Da giocatore e da curioso di come sono fatti dietro le quinte.',
  },
];

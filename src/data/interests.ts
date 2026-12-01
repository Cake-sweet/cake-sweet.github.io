/**
 * PASSIONI — un accenno a chi sei fuori dallo studio.
 * Icone: nomi da https://lucide.dev/icons (es. "music", "camera", "mountain", "gamepad-2").
 * Testi tradotti: { it: '…', en: '…' } (una stringa semplice vale per tutte le lingue).
 */
import type { Localized } from '../i18n';

export interface Interest {
  title: Localized;
  icon: string;
  description: Localized;
}

export const interests: Interest[] = [
  {
    title: 'Open source',
    icon: 'git-branch',
    description: {
      it: 'Mi piace esplorare e conoscere nuovi progetti open source.',
      en: 'I enjoy exploring and discovering new open source projects.',
    },
  },
  {
    title: { it: 'Musica', en: 'Music' },
    icon: 'music',
    description: {
      it: 'Ascolto di tutto, e ogni tanto provo a suonare qualcosa.',
      en: 'I listen to a bit of everything, and every now and then I try to play something.',
    },
  },
  {
    title: 'Manga',
    icon: 'book-image',
    description: {
      it: 'Amo leggere nel tempo libero fumetti, specialmente Manga giapponesi.',
      en: 'In my free time I love reading comics, especially Japanese manga.',
    },
  },
  {
    title: { it: 'Videogiochi', en: 'Video games' },
    icon: 'gamepad-2',
    description: {
      it: 'Da giocatore e da curioso di come sono fatti dietro le quinte.',
      en: 'Both as a player and as someone curious about how they work behind the scenes.',
    },
  },
];

import type { Station } from './examTypes';
import { focusStations } from './examFocus';
import { stationsPart1 } from './examStations1';
import { stationsPart2 } from './examStations2';
import { stationsPart3 } from './examStations3';

export const STATIONS: Station[] = [...focusStations, ...stationsPart1, ...stationsPart2, ...stationsPart3];

/** Original reading texts in the style of a "Vrai / Faux / On ne sait pas" exercise. */
export const READING = {
  texts: [
    'Au premier étage, il y a Nadia. Elle a 31 ans et elle est médecin. Elle travaille à l’hôpital. Elle aime le calme et la lecture.',
    'Au deuxième étage, je m’appelle Karim et ma femme s’appelle Julie. Nous avons un fils et un chat. Nous détestons le métro. J’étudie le droit.',
    'Au troisième étage, c’est la famille Morel : Paul, Anne et Zoé. Ils adorent la musique. Paul joue du violon et Zoé joue de la batterie. Anne parle italien.',
  ],
  statements: [
    ['La famille Morel, c’est trois personnes.', 'Vrai'],
    ['Nadia travaille dans une banque.', 'Faux'],
    ['Nadia est mariée.', 'On ne sait pas'],
    ['Karim étudie le journalisme.', 'Faux'],
    ['Karim a un enfant.', 'Vrai'],
    ['Julie parle anglais.', 'On ne sait pas'],
    ['Zoé joue de la batterie.', 'Vrai'],
    ['Anne parle espagnol.', 'On ne sait pas'],
  ] as [string, 'Vrai' | 'Faux' | 'On ne sait pas'][],
};

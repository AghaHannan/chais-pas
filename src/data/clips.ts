import type { Clip } from '../types/lesson';
import { buildClip } from './buildClip';
import { UNITS } from './lessons';

const extraClips: Clip[] = [
  buildClip(
    {
      id: 'x-meteo', title: 'Le bulletin météo du matin',
      summary: { fr: 'La météo en France pour la journée.', en: 'A French morning weather bulletin.' },
      level: 'A2', theme: 'Actualités', register: 'Courant',
      speakers: [{ id: 'm', name: 'Présentateur', pitch: 0.9, voiceIndex: 0 }],
    },
    [
      ['m', 'Bonjour à tous, voici la météo de ce samedi.', 'Hello everyone, here is Saturday’s weather.'],
      ['m', 'Dans le nord, le ciel sera gris avec de la pluie dès le matin.', 'In the north, grey skies with rain from the morning.'],
      ['m', 'À Paris, quelques éclaircies sont attendues dans l’après-midi.', 'In Paris, some sunny spells expected in the afternoon.'],
      ['m', 'Dans le sud, le soleil brille, mais le vent souffle fort près de Marseille.', 'In the south it is sunny, but windy near Marseille.'],
      ['m', 'Côté températures, il fera sept degrés à Lille et quinze à Nice.', 'Seven degrees in Lille and fifteen in Nice.'],
    ],
  ),
  buildClip(
    {
      id: 'x-vocal', title: 'Un message vocal entre potes',
      summary: { fr: 'Théo propose une soirée à son amie.', en: 'Théo suggests an evening out in casual French.' },
      level: 'B1', theme: 'Vie quotidienne', register: 'Familier',
      speakers: [{ id: 't', name: 'Théo', pitch: 1.05, voiceIndex: 0 }],
    },
    [
      ['t', 'Salut, c’est moi ! T’es dispo ce soir ou pas ?', 'Hey, it’s me! Are you free tonight or not?'],
      ['t', 'Y a un concert gratos à côté de la fac, ça te dit ?', 'There’s a free gig next to uni, fancy it?'],
      ['t', 'Chais pas qui joue, mais bon, ça peut être sympa.', 'No idea who’s playing, but it could be nice.'],
      ['t', 'Après, on pourrait se faire un kebab, j’ai trop la dalle ces temps-ci.', 'Then we could grab a kebab, I’m always starving lately.'],
      ['t', 'Allez, tiens-moi au jus. Bisous !', 'Right, keep me posted. Love!'],
    ],
  ),
  buildClip(
    {
      id: 'x-vernissage', title: 'Discours de vernissage',
      summary: { fr: 'La directrice d’un musée ouvre une exposition.', en: 'A museum director opens an exhibition.' },
      level: 'B2', theme: 'Culture', register: 'Soutenu',
      speakers: [{ id: 'd', name: 'La directrice', pitch: 1, voiceIndex: 0 }],
    },
    [
      ['d', 'Mesdames, Messieurs, c’est avec un immense plaisir que je vous accueille ce soir.', 'Ladies and gentlemen, it is a great pleasure to welcome you.'],
      ['d', 'Cette exposition n’aurait pu voir le jour sans le concours de nos partenaires.', 'This exhibition could not have happened without our partners.'],
      ['d', 'Qu’il me soit permis de leur exprimer notre profonde gratitude.', 'Allow me to express our deep gratitude to them.'],
      ['d', 'Les œuvres réunies ici interrogent notre rapport à la ville et à la mémoire.', 'The works gathered here question our relation to city and memory.'],
      ['d', 'Je vous invite à présent à les découvrir à votre guise.', 'I now invite you to explore them as you please.'],
    ],
  ),
];

export const CLIPS: Clip[] = [...UNITS.map((u) => u.clip), ...extraClips];

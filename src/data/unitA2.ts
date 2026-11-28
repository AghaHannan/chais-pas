import type { Unit } from '../types/lesson';
import { buildClip } from './buildClip';

export const unitA2: Unit = {
  id: 'a2-sncf',
  number: 2,
  goal: {
    fr: 'Comprendre une annonce en gare et demander son chemin dans les transports.',
    en: 'Understand a station announcement and ask the way on public transport.',
  },
  clip: buildClip(
    {
      id: 'a2-sncf',
      title: 'Retard en gare du Nord',
      summary: { fr: 'Une annonce SNCF, puis une voyageuse demande de l’aide.', en: 'An SNCF-style announcement, then a traveller asks for help.' },
      level: 'A2',
      theme: 'Vie quotidienne',
      register: 'Courant',
      speakers: [
        { id: 'a', name: 'Annonce', pitch: 1.05, voiceIndex: 0 },
        { id: 'v', name: 'Inès', pitch: 1.2, voiceIndex: 1 },
        { id: 'g', name: 'Agent', pitch: 0.8, voiceIndex: 2 },
      ],
    },
    [
      ['a', 'Votre attention, s’il vous plaît.', 'Your attention, please.'],
      ['a', 'Le TGV numéro sept mille vingt-trois à destination de Lille Europe est annoncé avec un retard de vingt minutes.', 'TGV number 7023 to Lille Europe is announced twenty minutes late.'],
      ['a', 'Ce retard est dû à un incident de signalisation. Nous vous prions de nous excuser.', 'The delay is due to a signalling problem. We apologise.'],
      ['v', 'Excusez-moi, monsieur. Le train pour Lille part de quelle voie ?', 'Excuse me. Which platform does the Lille train leave from?'],
      ['g', 'La voie n’est pas encore affichée. Regardez le tableau des départs.', 'The platform is not shown yet. Check the departures board.'],
      ['v', 'D’accord. Et pour aller à Châtelet, je prends quel métro ?', 'OK. And to get to Châtelet, which metro do I take?'],
      ['g', 'Prenez le RER B ou le RER D, direction sud. C’est direct.', 'Take RER B or RER D southbound. It is direct.'],
      ['v', 'Il faut un autre ticket ?', 'Do I need another ticket?'],
      ['g', 'Oui, il vous faut un titre de transport valide avant de passer les portillons.', 'Yes, you need a valid ticket before going through the gates.'],
      ['v', 'Merci. J’ai le temps de faire l’aller-retour ?', 'Thanks. Do I have time to go there and back?'],
      ['g', 'Franchement, non. Restez en gare, ça vaut mieux.', 'Honestly, no. Better stay in the station.'],
      ['a', 'Le TGV à destination de Lille Europe partira voie huit. Veuillez préparer vos billets.', 'The TGV to Lille Europe will leave from platform eight. Please have your tickets ready.'],
    ],
  ),
  vocab: [
    { id: 'a2v1', fr: 'à destination de', ipa: '/a dɛs.ti.na.sjɔ̃ də/', register: 'Soutenu', meaning: { fr: 'Qui va vers (formule des annonces).', en: 'bound for' }, example: 'Le train à destination de Lyon.' },
    { id: 'a2v2', fr: 'la voie', ipa: '/la vwa/', register: 'Courant', meaning: { fr: 'L’emplacement du train : « voie 8 ».', en: 'track, platform' }, example: 'Le train part voie huit.' },
    { id: 'a2v3', fr: 'un retard', ipa: '/œ̃ ʁə.taʁ/', register: 'Courant', meaning: { fr: 'Quand on arrive après l’heure prévue.', en: 'a delay' }, example: 'Il y a vingt minutes de retard.' },
    { id: 'a2v4', fr: 'une correspondance', ipa: '/yn kɔ.ʁɛs.pɔ̃.dɑ̃s/', register: 'Courant', meaning: { fr: 'Changement de train ou de ligne.', en: 'a connection, a change' }, example: 'J’ai une correspondance à Arras.' },
    { id: 'a2v5', fr: 'un titre de transport', ipa: '/œ̃ titʁ də tʁɑ̃s.pɔʁ/', register: 'Soutenu', meaning: { fr: 'Nom officiel d’un ticket, d’un billet ou d’un abonnement.', en: 'a valid fare: ticket or pass' }, example: 'Il vous faut un titre de transport valide.' },
    { id: 'a2v6', fr: 'Ça vaut mieux.', ipa: '/sa vo mjø/', register: 'Courant', meaning: { fr: 'C’est préférable.', en: 'That’s better, you’d better.' }, example: 'Partez tôt, ça vaut mieux.' },
  ],
  questions: [
    { id: 'q1', kind: 'gist', prompt: { fr: 'Quel est le problème principal ?', en: 'What is the main problem?' }, options: ['Le train est supprimé', 'Le train est en retard', 'La gare est fermée'], answer: 1, explanation: { fr: 'L’annonce parle d’un retard, pas d’une suppression.', en: 'The announcement says delayed, not cancelled.' }, lineId: 'l2' },
    { id: 'q2', kind: 'detail', prompt: { fr: 'Quelle est la cause du retard ?', en: 'What caused the delay?' }, options: ['Une grève', 'La météo', 'Un incident de signalisation'], answer: 2, explanation: { fr: '« Dû à un incident de signalisation ».', en: '“Dû à” means “due to”.' }, lineId: 'l3' },
    { id: 'q3', kind: 'detail', prompt: { fr: 'Que doit faire Inès pour connaître la voie ?', en: 'How can Inès find the platform?' }, options: ['Regarder le tableau des départs', 'Appeler la SNCF', 'Attendre dans le train'], answer: 0, explanation: { fr: 'L’agent dit de regarder le tableau.', en: 'The agent tells her to check the board.' }, lineId: 'l5' },
    { id: 'q4', kind: 'detail', prompt: { fr: 'De quelle voie partira le TGV ?', en: 'Which platform will the TGV use?' }, options: ['Voie 18', 'Voie 8', 'Voie 3'], answer: 1, explanation: { fr: 'La dernière annonce dit « voie huit ».', en: 'The last announcement says “voie huit”.' }, lineId: 'l12' },
  ],
  spotlight: [
    { written: 'Il faut un autre ticket ?', spoken: 'Faut un autre ticket ?', ipa: '/fo.tœ̃.notʁ ti.kɛ/', note: { fr: '« Il » tombe souvent devant « faut ».', en: '“Il” is often dropped before “faut”.' } },
    { written: 'La voie n’est pas encore affichée.', spoken: 'La voie est pas encore affichée.', ipa: '/la vwa ɛ pa ɑ̃.kɔʁ a.fi.ʃe/', note: { fr: 'À l’oral, le « ne » de la négation disparaît très souvent.', en: 'Spoken French very often drops the negative “ne”.' } },
    { written: 'Je prends quel métro ?', spoken: 'J’prends quel métro ?', ipa: '/ʃpʁɑ̃ kɛl me.tʁo/', note: { fr: 'Devant [p], le [ʒ] de « j’ » se prononce presque [ʃ].', en: 'Before [p], “j’” sounds almost like [ʃ].' } },
    { written: 'vingt minutes / vingt heures', spoken: 'vin’ minutes / vingt‿heures', ipa: '/vɛ̃ mi.nyt/ /vɛ̃.tœʁ/', note: { fr: 'Le « t » s’entend en liaison devant une voyelle.', en: 'The “t” is heard only in liaison before a vowel sound.' } },
  ],
  speaking: [
    { phrase: 'Excusez-moi, le train pour Lille part de quelle voie ?', tip: { fr: 'Montez la voix à la fin de la question.', en: 'Raise your pitch at the end of the question.' } },
    { phrase: 'Pourriez-vous me renseigner, s’il vous plaît ?', tip: { fr: '« Renseigner » : le groupe « gn » se dit [ɲ].', en: '“gn” in “renseigner” is [ɲ].' } },
  ],
  blanks: [
    { id: 'b1', before: 'Le train à destination', after: 'Lille est en retard.', answers: ['de'], hint: { fr: 'une préposition', en: 'a preposition' } },
    { id: 'b2', before: 'Le train part de quelle', after: '?', answers: ['voie'], hint: { fr: 'où se trouve le train', en: 'where the train stands' } },
    { id: 'b3', before: 'Ce retard est', after: 'à un incident.', answers: ['dû'], hint: { fr: 'participe passé de devoir', en: 'past participle of devoir' } },
    { id: 'b4', before: 'Il vous', after: 'un ticket valide.', answers: ['faut'], hint: { fr: 'verbe falloir', en: 'verb falloir' } },
  ],
  writing: {
    prompt: { fr: 'Votre train a du retard. Écrivez un SMS à un ami : le problème, la durée, votre nouvelle heure d’arrivée.', en: 'Your train is late. Text a friend: the problem, how long, your new arrival time.' },
    model: 'Salut ! Mon train a vingt minutes de retard à cause d’un problème de signalisation. J’arriverai vers 18 h 30 au lieu de 18 h 10. Désolé, à tout à l’heure !',
    checklist: [
      { fr: 'J’ai donné la cause avec « à cause de ».', en: 'I gave the cause with “à cause de”.' },
      { fr: 'J’ai utilisé le futur : « j’arriverai » ou « je vais arriver ».', en: 'I used a future form.' },
      { fr: 'J’ai indiqué une heure.', en: 'I gave a time.' },
    ],
  },
  mission: {
    title: { fr: 'Demandez un renseignement', en: 'Ask for information' },
    detail: { fr: 'À un guichet, dans un café ou à un camarade, posez une vraie question avec « Pourriez-vous me renseigner ? » (ou « Tu peux me renseigner ? » à un camarade).', en: 'At a ticket desk, a café or with a classmate, ask a real question with “Pourriez-vous me renseigner ?” (or “Tu peux me renseigner ?” to a classmate).' },
    phrase: 'Pourriez-vous me renseigner, s’il vous plaît ?',
  },
};

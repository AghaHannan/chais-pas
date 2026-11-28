import type { Unit } from '../types/lesson';
import { buildClip } from './buildClip';

export const unitA1: Unit = {
  id: 'a1-boulangerie',
  number: 1,
  goal: {
    fr: 'Saluer, commander, demander le prix et prendre congé poliment.',
    en: 'Greet, order, ask the price and say goodbye politely.',
  },
  clip: buildClip(
    {
      id: 'a1-boulangerie',
      title: 'À la boulangerie du quartier',
      summary: { fr: 'Camille achète son pain un samedi matin.', en: 'Camille buys bread on a Saturday morning.' },
      level: 'A1',
      theme: 'Vie quotidienne',
      register: 'Courant',
      speakers: [
        { id: 'b', name: 'La boulangère', pitch: 1.15, voiceIndex: 0 },
        { id: 'c', name: 'Camille', pitch: 0.9, voiceIndex: 1 },
      ],
    },
    [
      ['b', 'Bonjour ! Qu’est-ce que je vous sers ?', 'Hello! What can I get you?'],
      ['c', 'Bonjour madame. Je voudrais une baguette tradition, s’il vous plaît.', 'Hello. I would like a traditional baguette, please.'],
      ['b', 'Bien cuite ou pas trop cuite ?', 'Well done or not too well done?'],
      ['c', 'Pas trop cuite, s’il vous plaît.', 'Not too well done, please.'],
      ['b', 'Voilà. Et avec ceci ?', 'Here you are. Anything else?'],
      ['c', 'Je vais prendre aussi deux croissants au beurre.', 'I will also take two butter croissants.'],
      ['b', 'Très bien. Ce sera tout ?', 'Very good. Will that be all?'],
      ['c', 'Oui, ce sera tout. Ça fait combien ?', 'Yes, that is all. How much is it?'],
      ['b', 'Alors, ça fait trois euros soixante-dix.', 'So, that comes to three euros seventy.'],
      ['c', 'Je peux payer par carte ?', 'Can I pay by card?'],
      ['b', 'Bien sûr, allez-y.', 'Of course, go ahead.'],
      ['c', 'Merci beaucoup. Bonne journée !', 'Thank you very much. Have a good day!'],
      ['b', 'Merci, à vous aussi. Au revoir !', 'Thanks, you too. Goodbye!'],
    ],
  ),
  vocab: [
    { id: 'a1v1', fr: 'Je voudrais…', ipa: '/ʒə vu.dʁɛ/', register: 'Courant', meaning: { fr: 'Formule polie pour demander quelque chose.', en: 'I would like…' }, example: 'Je voudrais une baguette.' },
    { id: 'a1v2', fr: 's’il vous plaît', ipa: '/sil vu plɛ/', register: 'Courant', meaning: { fr: 'On l’ajoute à toute demande.', en: 'please (formal or plural)' }, example: 'Un café, s’il vous plaît.' },
    { id: 'a1v3', fr: 'Et avec ceci ?', ipa: '/e a.vɛk sə.si/', register: 'Courant', meaning: { fr: 'Le commerçant demande si vous voulez autre chose.', en: 'Anything else?' }, example: 'Voilà. Et avec ceci ?' },
    { id: 'a1v4', fr: 'Ça fait combien ?', ipa: '/sa fɛ kɔ̃.bjɛ̃/', register: 'Courant', meaning: { fr: 'Pour demander le prix total.', en: 'How much is it?' }, example: 'Deux croissants, ça fait combien ?' },
    { id: 'a1v5', fr: 'bien cuit(e)', ipa: '/bjɛ̃ kɥi(t)/', register: 'Courant', meaning: { fr: 'Cuit longtemps, avec une croûte dorée.', en: 'well baked' }, example: 'Une baguette bien cuite.' },
    { id: 'a1v6', fr: 'Bonne journée !', ipa: '/bɔn ʒuʁ.ne/', register: 'Courant', meaning: { fr: 'Pour dire au revoir pendant la journée.', en: 'Have a good day!' }, example: 'Merci, bonne journée !' },
  ],
  questions: [
    { id: 'q1', kind: 'gist', prompt: { fr: 'Où se passe la scène ?', en: 'Where does the scene take place?' }, options: ['Dans un restaurant', 'Dans une boulangerie', 'À la poste'], answer: 1, explanation: { fr: 'On parle de baguette et de croissants.', en: 'They talk about a baguette and croissants.' }, lineId: 'l2' },
    { id: 'q2', kind: 'detail', prompt: { fr: 'Comment Camille veut-elle sa baguette ?', en: 'How does Camille want the baguette?' }, options: ['Bien cuite', 'Pas trop cuite', 'Tranchée'], answer: 1, explanation: { fr: 'Camille répond : « Pas trop cuite ».', en: 'Camille answers “Pas trop cuite”.' }, lineId: 'l4' },
    { id: 'q3', kind: 'detail', prompt: { fr: 'Combien de croissants prend Camille ?', en: 'How many croissants does Camille take?' }, options: ['Un', 'Deux', 'Douze'], answer: 1, explanation: { fr: '« Deux croissants au beurre ».', en: '“Two butter croissants”.' }, lineId: 'l6' },
    { id: 'q4', kind: 'detail', prompt: { fr: 'Quel est le prix total ?', en: 'What is the total?' }, options: ['3,70 €', '3,60 €', '13,70 €'], answer: 0, explanation: { fr: '« Trois euros soixante-dix » = 3,70 €.', en: '“Soixante-dix” is seventy (sixty-ten).' }, lineId: 'l9' },
  ],
  spotlight: [
    { written: 'Je voudrais', spoken: 'J’voudrais', ipa: '/ʒvu.dʁɛ/', note: { fr: 'Le « e » de « je » disparaît souvent à l’oral.', en: 'The “e” in “je” is often dropped in speech.' } },
    { written: 'Qu’est-ce que je vous sers ?', spoken: 'Qu’est-ce que j’vous sers ?', ipa: '/kɛs kə ʒvu sɛʁ/', note: { fr: 'Question rapide et très fréquente chez les commerçants.', en: 'A fast, very common shopkeeper question.' } },
    { written: 'deux euros / trois euros', spoken: 'deux‿euros / trois‿euros', ipa: '/dø.zø.ʁo/ /tʁwa.zø.ʁo/', note: { fr: 'Liaison obligatoire : on entend un [z].', en: 'Compulsory liaison: you hear a [z].' } },
    { written: 'S’il vous plaît', spoken: 'S’iou plaît', ipa: '/siu.plɛ/', note: { fr: 'Forme très réduite, qu’on reconnaît mais qu’il n’est pas nécessaire d’imiter.', en: 'A heavily reduced form: recognise it, no need to copy it.' } },
  ],
  speaking: [
    { phrase: 'Bonjour, je voudrais une baguette, s’il vous plaît.', tip: { fr: 'Le son [u] de « voudrais » : arrondissez bien les lèvres.', en: 'Round your lips for the [u] in “voudrais”.' } },
    { phrase: 'Ça fait combien ?', tip: { fr: '« Combien » contient deux voyelles nasales.', en: '“Combien” has two nasal vowels.' } },
  ],
  blanks: [
    { id: 'b1', before: 'Bonjour, je', after: 'une baguette, s’il vous plaît.', answers: ['voudrais'], hint: { fr: 'verbe vouloir, au conditionnel', en: 'vouloir, conditional' } },
    { id: 'b2', before: 'Et avec', after: '?', answers: ['ceci', 'ça'], hint: { fr: 'la question du commerçant', en: 'the shopkeeper’s question' } },
    { id: 'b3', before: 'Ça fait', after: '?', answers: ['combien'], hint: { fr: 'pour le prix', en: 'asking the price' } },
    { id: 'b4', before: 'Je peux payer', after: 'carte ?', answers: ['par'], hint: { fr: 'une préposition', en: 'a preposition' } },
  ],
  writing: {
    prompt: { fr: 'Vous entrez dans une boulangerie. Écrivez 3 ou 4 phrases : saluez, commandez deux choses, demandez le prix.', en: 'You walk into a bakery. Write 3 or 4 sentences: greet, order two things, ask the price.' },
    model: 'Bonjour monsieur. Je voudrais un pain aux céréales et un pain au chocolat, s’il vous plaît. Ça fait combien ? Merci, bonne journée !',
    checklist: [
      { fr: 'J’ai salué avant de commander.', en: 'I greeted before ordering.' },
      { fr: 'J’ai utilisé « je voudrais » ou « je vais prendre ».', en: 'I used “je voudrais” or “je vais prendre”.' },
      { fr: 'J’ai ajouté « s’il vous plaît ».', en: 'I added “s’il vous plaît”.' },
    ],
  },
  mission: {
    title: { fr: 'Commandez sans montrer du doigt', en: 'Order without pointing' },
    detail: { fr: 'Dans une vraie boulangerie, dites « Bonjour », commandez avec une phrase complète et terminez par « Bonne journée ».', en: 'In a real bakery, say “Bonjour”, order in a full sentence and finish with “Bonne journée”.' },
    phrase: 'Bonjour, je voudrais une tradition, s’il vous plaît.',
  },
};

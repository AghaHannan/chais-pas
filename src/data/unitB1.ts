import type { Unit } from '../types/lesson';
import { buildClip } from './buildClip';

export const unitB1: Unit = {
  id: 'b1-universite',
  number: 3,
  goal: {
    fr: 'Donner son avis, nuancer, répondre à un désaccord et comprendre des expressions imagées.',
    en: 'Give an opinion, qualify it, answer disagreement and understand idioms.',
  },
  clip: buildClip(
    {
      id: 'b1-universite',
      title: 'En TD : faut-il bannir l’ordinateur ?',
      summary: { fr: 'Débat entre une chargée de TD et deux étudiants.', en: 'A tutorial debate between a tutor and two students.' },
      level: 'B1',
      theme: 'Université',
      register: 'Courant',
      speakers: [
        { id: 'p', name: 'Mme Delorme', pitch: 1, voiceIndex: 0 },
        { id: 'y', name: 'Yanis', pitch: 0.85, voiceIndex: 1 },
        { id: 'c', name: 'Chloé', pitch: 1.25, voiceIndex: 2 },
      ],
    },
    [
      ['p', 'Aujourd’hui, la question est simple : faut-il interdire les ordinateurs en cours ?', 'Today’s question is simple: should computers be banned in class?'],
      ['y', 'À mon avis, non. Moi, je prends mes notes beaucoup plus vite au clavier.', 'In my opinion, no. I take notes much faster on a keyboard.'],
      ['c', 'Je ne suis pas tout à fait d’accord. On finit toujours par regarder ses messages.', 'I don’t entirely agree. You always end up checking your messages.'],
      ['y', 'Ça dépend des gens ! Si le cours est intéressant, je ne décroche pas.', 'It depends on the person! If the class is interesting, I don’t tune out.'],
      ['c', 'Peut-être, mais à la main, on est obligé de reformuler. Du coup, on retient mieux.', 'Maybe, but by hand you have to rephrase, so you remember better.'],
      ['p', 'Chloé marque un point. Yanis, qu’est-ce que vous répondez à cela ?', 'Chloé has a point. Yanis, what do you say to that?'],
      ['y', 'Je réponds que, sans mon ordi, je serais complètement dans les choux.', 'I say that without my laptop I would be completely lost.'],
      ['y', 'La semaine dernière, mon binôme m’a posé un lapin, et heureusement que j’avais tous les fichiers.', 'Last week my project partner stood me up, and luckily I had all the files.'],
      ['p', 'Évitons de nous éloigner du sujet. Quelqu’un voit-il un compromis ?', 'Let’s not stray from the topic. Does anyone see a compromise?'],
      ['c', 'On pourrait couper la poire en deux : ordinateur autorisé en TP, mais pas en amphi.', 'We could meet halfway: laptops allowed in practicals, not in lectures.'],
      ['y', 'Franchement, ça me va. Même si je vais avoir le cafard en amphi.', 'Honestly, that works for me. Even if I’ll feel down in lectures.'],
      ['p', 'Très bien. Pour la semaine prochaine, rédigez vos arguments en une page.', 'Very good. For next week, write your arguments on one page.'],
    ],
  ),
  vocab: [
    { id: 'b1v1', fr: 'À mon avis', ipa: '/a mɔ̃.na.vi/', register: 'Courant', meaning: { fr: 'Pour introduire une opinion.', en: 'In my opinion' }, example: 'À mon avis, c’est une bonne idée.' },
    { id: 'b1v2', fr: 'du coup', ipa: '/dy ku/', register: 'Familier', meaning: { fr: 'Donc, par conséquent (très fréquent à l’oral).', en: 'so, as a result' }, example: 'Le métro était bloqué, du coup je suis en retard.' },
    { id: 'b1v3', fr: 'être dans les choux', ipa: '/ɛtʁ dɑ̃ le ʃu/', register: 'Familier', meaning: { fr: 'Être en grande difficulté ou loin derrière.', en: 'to be in trouble, far behind' }, example: 'Sans révisions, je suis dans les choux.' },
    { id: 'b1v4', fr: 'poser un lapin', ipa: '/po.ze œ̃ la.pɛ̃/', register: 'Familier', meaning: { fr: 'Ne pas venir à un rendez-vous sans prévenir.', en: 'to stand someone up' }, example: 'Il m’a posé un lapin.' },
    { id: 'b1v5', fr: 'couper la poire en deux', ipa: '/ku.pe la pwaʁ ɑ̃ dø/', register: 'Courant', meaning: { fr: 'Trouver un compromis.', en: 'to meet halfway' }, example: 'Coupons la poire en deux.' },
    { id: 'b1v6', fr: 'avoir le cafard', ipa: '/a.vwaʁ lə ka.faʁ/', register: 'Familier', meaning: { fr: 'Se sentir triste, démoralisé.', en: 'to feel down' }, example: 'Le dimanche soir, j’ai le cafard.' },
  ],
  questions: [
    { id: 'q1', kind: 'gist', prompt: { fr: 'Quelle est la question débattue ?', en: 'What is being debated?' }, options: ['La durée des cours', 'La place de l’ordinateur en cours', 'Le prix des ordinateurs'], answer: 1, explanation: { fr: 'La question est posée dès le début.', en: 'The question is asked at the start.' }, lineId: 'l1' },
    { id: 'q2', kind: 'detail', prompt: { fr: 'Selon Chloé, pourquoi écrire à la main aide-t-il ?', en: 'Why does Chloé think handwriting helps?' }, options: ['On écrit plus vite', 'On est obligé de reformuler', 'C’est plus joli'], answer: 1, explanation: { fr: 'Reformuler aide à retenir, selon elle.', en: 'She argues that rephrasing helps memory.' }, lineId: 'l5' },
    { id: 'q3', kind: 'detail', prompt: { fr: 'Qu’a fait le binôme de Yanis ?', en: 'What did Yanis’s partner do?' }, options: ['Il lui a offert un lapin', 'Il n’est pas venu au rendez-vous', 'Il a supprimé les fichiers'], answer: 1, explanation: { fr: '« Poser un lapin » = ne pas venir.', en: '“Poser un lapin” means standing someone up.' }, lineId: 'l8' },
    { id: 'q4', kind: 'detail', prompt: { fr: 'Quel compromis propose Chloé ?', en: 'What compromise does Chloé suggest?' }, options: ['Autorisé en TP, pas en amphi', 'Autorisé en amphi, pas en TP', 'Autorisé un jour sur deux'], answer: 0, explanation: { fr: 'TP = travaux pratiques ; amphi = amphithéâtre.', en: 'TP = practical class; amphi = lecture hall.' }, lineId: 'l10' },
  ],
  spotlight: [
    { written: 'Je ne suis pas d’accord.', spoken: 'Chuis pas d’accord.', ipa: '/ʃɥi pa da.kɔʁ/', note: { fr: '« Je suis » fusionne en « chuis » dans la conversation détendue.', en: '“Je suis” merges into “chuis” in relaxed speech.' } },
    { written: 'Je ne sais pas.', spoken: 'Chais pas.', ipa: '/ʃɛ pa/', note: { fr: 'Chute du « ne » et assimilation [ʒ] + [s]. À éviter à l’écrit et dans un oral formel.', en: '“Ne” drops and [ʒ]+[s] merge. Avoid in writing and formal speech.' } },
    { written: 'Tu as les fichiers ?', spoken: 'T’as les fichiers ?', ipa: '/ta le fi.ʃje/', note: { fr: '« Tu » perd sa voyelle devant une voyelle.', en: '“Tu” loses its vowel before a vowel.' } },
    { written: 'Qu’est-ce qu’il y a ?', spoken: 'Qu’est-ce qu’y a ?', ipa: '/kɛs ki.ja/', note: { fr: '« Il y a » se réduit à « y a ».', en: '“Il y a” shrinks to “y a”.' } },
  ],
  speaking: [
    { phrase: 'Je ne suis pas tout à fait d’accord avec toi.', tip: { fr: 'Enchaînez « tout‿à fait » : [tu.ta.fɛ].', en: 'Link “tout à fait”: [tu.ta.fɛ].' } },
    { phrase: 'On pourrait couper la poire en deux.', tip: { fr: '« Poire » : [pwaʁ], avec un r doux au fond de la gorge.', en: '“Poire” [pwaʁ] ends with a soft back-of-throat r.' } },
  ],
  blanks: [
    { id: 'b1', before: 'À mon', after: ', c’est une mauvaise idée.', answers: ['avis'], hint: { fr: 'opinion', en: 'opinion' } },
    { id: 'b2', before: 'Je ne suis pas tout à fait', after: '.', answers: ['d’accord', "d'accord"], hint: { fr: 'exprimer le désaccord', en: 'expressing disagreement' } },
    { id: 'b3', before: 'Si le cours', after: 'intéressant, je ne décroche pas.', answers: ['est'], hint: { fr: 'si + présent', en: 'si + present tense' } },
    { id: 'b4', before: 'Sans mon ordinateur, je', after: 'perdu. (être, conditionnel)', answers: ['serais'], hint: { fr: 'conditionnel présent', en: 'present conditional' } },
  ],
  writing: {
    prompt: { fr: 'Et vous ? Donnez votre avis en 60 à 90 mots avec un argument, une concession et une conclusion.', en: 'What about you? Give your view in 60 to 90 words: one argument, one concession, one conclusion.' },
    model: 'À mon avis, il ne faut pas interdire les ordinateurs à l’université. D’abord, ils permettent de classer ses notes et de les partager facilement. Certes, certains étudiants se laissent distraire par les réseaux sociaux. Cependant, un adulte doit apprendre à gérer son attention. Pour conclure, je préfère des règles discutées avec la classe à une interdiction générale : chacun comprendrait mieux pourquoi il faut parfois fermer son écran.',
    checklist: [
      { fr: 'J’ai annoncé mon opinion clairement.', en: 'I stated my opinion clearly.' },
      { fr: 'J’ai fait une concession (certes…, cependant…).', en: 'I conceded a point (certes…, cependant…).' },
      { fr: 'J’ai conclu.', en: 'I wrote a conclusion.' },
    ],
  },
  mission: {
    title: { fr: 'Nuancez un désaccord en vrai', en: 'Disagree politely for real' },
    detail: { fr: 'En cours ou entre amis, répondez à une opinion avec « Je ne suis pas tout à fait d’accord, parce que… ».', en: 'In class or with friends, answer an opinion with “Je ne suis pas tout à fait d’accord, parce que…”.' },
    phrase: 'Je ne suis pas tout à fait d’accord, parce que…',
  },
};

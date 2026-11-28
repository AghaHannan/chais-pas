import type { Unit } from '../types/lesson';
import { buildClip } from './buildClip';

export const unitB2: Unit = {
  id: 'b2-radio',
  number: 4,
  goal: {
    fr: 'Suivre un débat radiophonique, repérer les positions et passer d’un registre à l’autre.',
    en: 'Follow a radio debate, identify positions and switch between registers.',
  },
  clip: buildClip(
    {
      id: 'b2-radio',
      title: 'Débat radio : le français s’appauvrit-il ?',
      summary: { fr: 'Émission fictive sur l’argot, le verlan et la norme.', en: 'A fictional radio show on slang, verlan and the standard.' },
      level: 'B2',
      theme: 'Culture',
      register: 'Courant',
      speakers: [
        { id: 'h', name: 'L’animatrice', pitch: 1.1, voiceIndex: 0 },
        { id: 'm', name: 'M. Garnier, professeur', pitch: 0.75, voiceIndex: 1 },
        { id: 's', name: 'Sarah, autrice', pitch: 1.2, voiceIndex: 2 },
      ],
    },
    [
      ['h', 'Bonsoir à toutes et à tous. Ce soir, une question qui fâche : notre langue serait-elle en train de s’appauvrir ?', 'Good evening all. Tonight, a touchy question: is our language getting poorer?'],
      ['m', 'Je le crains. Nombre de mes élèves peinent à passer d’un registre familier à un registre soutenu.', 'I fear so. Many of my pupils struggle to move from informal to formal register.'],
      ['s', 'Permettez-moi de nuancer. Un jeune qui parle verlan manipule les syllabes : c’est tout sauf pauvre.', 'Let me qualify that. A young person using verlan plays with syllables: anything but poor.'],
      ['m', 'Encore faut-il qu’il sache aussi rédiger une lettre de motivation.', 'They still need to be able to write a cover letter.'],
      ['s', 'Bien sûr ! Mais personne ne prétend que « c’est relou » doive remplacer « c’est pénible ».', 'Of course! But nobody claims “c’est relou” should replace “c’est pénible”.'],
      ['h', 'Pourtant, certains auditeurs nous écrivent qu’ils ne comprennent plus leurs propres enfants.', 'Yet some listeners write that they no longer understand their own children.'],
      ['s', 'Chaque génération a eu son argot. Le mot « bagnole », jugé vulgaire autrefois, ne choque plus grand monde.', 'Every generation has had slang. “Bagnole”, once thought vulgar, shocks few people now.'],
      ['m', 'Soit. Ce qui m’inquiète, ce n’est pas le mot nouveau, c’est la disparition des nuances.', 'Granted. What worries me is not new words but the loss of nuance.'],
      ['s', 'Sur ce point, je vous rejoins : l’enjeu, c’est de disposer de plusieurs registres et de choisir le bon.', 'There I agree: what matters is having several registers and choosing the right one.'],
      ['m', 'Autrement dit, enrichir plutôt qu’interdire. Je peux souscrire à cette formule.', 'In other words, enrich rather than ban. I can sign up to that.'],
      ['h', 'Un terrain d’entente, donc. On se retrouve après la pause pour vos appels.', 'Common ground, then. Back after the break with your calls.'],
    ],
  ),
  vocab: [
    { id: 'b2v1', fr: 's’appauvrir', ipa: '/sa.po.vʁiʁ/', register: 'Soutenu', meaning: { fr: 'Devenir moins riche, perdre en variété.', en: 'to become impoverished' }, example: 'Une langue peut-elle s’appauvrir ?' },
    { id: 'b2v2', fr: 'Encore faut-il que…', ipa: '/ɑ̃.kɔʁ fo.til kə/', register: 'Soutenu', meaning: { fr: 'Pose une condition (suivi du subjonctif).', en: 'But it still requires that… (+ subjunctive)' }, example: 'Encore faut-il qu’il le sache.' },
    { id: 'b2v3', fr: 'relou', ipa: '/ʁə.lu/', register: 'Familier', meaning: { fr: 'Verlan de « lourd » : pénible, agaçant.', en: 'annoying (verlan of “lourd”)' }, example: 'Ce devoir est relou.' },
    { id: 'b2v4', fr: 'la bagnole', ipa: '/la ba.ɲɔl/', register: 'Familier', meaning: { fr: 'La voiture.', en: 'car (informal)' }, example: 'Il a changé de bagnole.' },
    { id: 'b2v5', fr: 'Je vous rejoins.', ipa: '/ʒə vu ʁə.ʒwɛ̃/', register: 'Soutenu', meaning: { fr: 'Je suis d’accord avec vous sur ce point.', en: 'I agree with you there.' }, example: 'Sur le fond, je vous rejoins.' },
    { id: 'b2v6', fr: 'un terrain d’entente', ipa: '/œ̃ tɛ.ʁɛ̃ dɑ̃.tɑ̃t/', register: 'Courant', meaning: { fr: 'Un point sur lequel on s’accorde.', en: 'common ground' }, example: 'Ils ont trouvé un terrain d’entente.' },
  ],
  questions: [
    { id: 'q1', kind: 'gist', prompt: { fr: 'Comment se termine le débat ?', en: 'How does the debate end?' }, options: ['Chacun campe sur sa position', 'Les invités trouvent un terrain d’entente', 'L’animatrice interdit le verlan'], answer: 1, explanation: { fr: 'Ils s’accordent : enrichir plutôt qu’interdire.', en: 'They agree: enrich rather than ban.' }, lineId: 'l10' },
    { id: 'q2', kind: 'detail', prompt: { fr: 'Quelle difficulté M. Garnier observe-t-il ?', en: 'What difficulty does M. Garnier see?' }, options: ['Passer du registre familier au soutenu', 'Lire à voix haute', 'Apprendre des langues étrangères'], answer: 0, explanation: { fr: 'Il parle du passage d’un registre à l’autre.', en: 'He mentions switching registers.' }, lineId: 'l2' },
    { id: 'q3', kind: 'detail', prompt: { fr: 'Pourquoi Sarah cite-t-elle « bagnole » ?', en: 'Why does Sarah mention “bagnole”?' }, options: ['Pour critiquer les voitures', 'Pour montrer que la perception d’un mot évolue', 'Pour corriger l’animatrice'], answer: 1, explanation: { fr: 'Un mot jugé vulgaire peut se banaliser.', en: 'A word once judged vulgar can become ordinary.' }, lineId: 'l7' },
    { id: 'q4', kind: 'detail', prompt: { fr: 'Qu’est-ce qui inquiète vraiment M. Garnier ?', en: 'What really worries M. Garnier?' }, options: ['Les mots nouveaux', 'La disparition des nuances', 'Les appels des auditeurs'], answer: 1, explanation: { fr: 'Il le précise après « Soit ».', en: 'He says so after “Soit” (granted).' }, lineId: 'l8' },
  ],
  spotlight: [
    { written: 'C’est lourd. (soutenu : C’est pénible.)', spoken: 'C’est relou.', ipa: '/sɛ ʁə.lu/', note: { fr: 'Le verlan inverse les syllabes. Réservé aux échanges entre proches.', en: 'Verlan reverses syllables. Keep it for friends.' } },
    { written: 'Il n’y a pas de problème.', spoken: 'Y a pas de souci.', ipa: '/ja pa d(ə) su.si/', note: { fr: 'Chute de « il » et de « ne » ; « souci » remplace souvent « problème ».', en: '“Il” and “ne” drop; “souci” often replaces “problème”.' } },
    { written: 'Tu ne trouves pas cela étrange ?', spoken: 'Tu trouves pas ça chelou ?', ipa: '/ty tʁuv pa sa ʃə.lu/', note: { fr: '« Chelou » est le verlan de « louche ».', en: '“Chelou” is verlan for “louche” (dodgy).' } },
    { written: 'un grand écrivain', spoken: 'un grand‿écrivain', ipa: '/œ̃ gʁɑ̃.te.kʁi.vɛ̃/', note: { fr: 'En liaison, le « d » se prononce [t].', en: 'In liaison, final “d” is pronounced [t].' } },
  ],
  speaking: [
    { phrase: 'Permettez-moi de nuancer votre propos.', tip: { fr: 'Débit posé : c’est une formule soutenue.', en: 'Say it calmly: this is formal register.' } },
    { phrase: 'Sur ce point, je vous rejoins tout à fait.', tip: { fr: '« Rejoins » finit par la nasale [wɛ̃].', en: '“Rejoins” ends in the nasal [wɛ̃].' } },
  ],
  blanks: [
    { id: 'b1', before: 'Encore faut-il qu’il', after: 'rédiger. (savoir, subjonctif)', answers: ['sache'], hint: { fr: 'subjonctif présent', en: 'present subjunctive' } },
    { id: 'b2', before: 'La langue serait-elle en train de s’', after: '?', answers: ['appauvrir'], hint: { fr: 'devenir pauvre', en: 'to become poor' } },
    { id: 'b3', before: 'Enrichir', after: 'qu’interdire.', answers: ['plutôt'], hint: { fr: 'préférence', en: 'preference' } },
    { id: 'b4', before: 'Ce', after: 'm’inquiète, c’est la perte des nuances.', answers: ['qui'], hint: { fr: 'pronom relatif sujet', en: 'subject relative pronoun' } },
  ],
  writing: {
    prompt: { fr: 'Écrivez un message à l’émission (80 à 110 mots) en registre soutenu : prenez position et donnez un exemple.', en: 'Write to the show (80 to 110 words) in formal register: take a side and give an example.' },
    model: 'Madame, ayant écouté avec attention votre émission, je souhaiterais apporter ma contribution. Il me semble que la langue française ne s’appauvrit pas : elle se transforme. Certes, certains tours familiers se répandent, mais ils coexistent avec une expression plus soignée. Ainsi, un étudiant peut écrire « c’est relou » à un ami et rédiger, le même jour, un courriel irréprochable à son professeur. L’essentiel est donc que l’école donne à chacun la maîtrise de ces différents registres. Je vous prie d’agréer, Madame, l’expression de mes salutations distinguées.',
    checklist: [
      { fr: 'Aucune contraction orale, négations complètes.', en: 'No spoken contractions, full negation.' },
      { fr: 'Un exemple concret.', en: 'A concrete example.' },
      { fr: 'Une formule d’appel et une formule de politesse.', en: 'An opening and a formal sign-off.' },
    ],
  },
  mission: {
    title: { fr: 'Chasse aux registres', en: 'Register hunt' },
    detail: { fr: 'Écoutez 5 minutes d’une radio française. Notez deux tournures soutenues et deux familières, puis reformulez-en une dans l’autre registre à voix haute.', en: 'Listen to 5 minutes of French radio. Note two formal and two informal phrases, then rephrase one in the other register aloud.' },
    phrase: 'Permettez-moi de nuancer.',
  },
};

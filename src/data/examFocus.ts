import { mc, order, type } from './examTypes';
import type { Station } from './examTypes';

export const focusStations: Station[] = [
  {
    id: 'oral', emoji: '🗣️', title: 'EXAM · Speaking', hook: 'Introduce yourself and someone else, with rich likes and dislikes.', minutes: 40,
    lessons: [
      { heading: 'Yourself: a rich model (swap in your details)', rows: [
        ['Bonjour ! Je m’appelle Sami. Mon prénom, c’est S, A, M, I.', 'greeting, name, spell it'],
        ['J’ai vingt-six ans. Je suis né au Maroc et je suis marocain.', 'age, born, nationality'],
        ['J’habite à Lille, en France. Je suis étudiant en informatique.', 'city, country, studies'],
        ['Je parle arabe et anglais, et un peu français. Je ne parle pas espagnol.', 'languages'],
        ['J’ai un frère et deux sœurs. Je suis célibataire.', 'family'],
        ['J’adore voyager et j’aime beaucoup le cinéma, surtout les films d’action.', 'likes'],
        ['J’aime aussi cuisiner, parce que c’est amusant.', 'reason'],
        ['Par contre, je n’aime pas le métro et je déteste la cigarette.', 'dislikes'],
        ['Mon sport préféré, c’est le football. Et toi ?', 'favourite + question back'],
      ] },
      { heading: 'Someone else: a friend or family member', rows: [
        ['Je vous présente ma sœur. Elle s’appelle Sara.', 'present + name'],
        ['Elle a vingt-deux ans. Elle est marocaine.', 'age, nationality (feminine!)'],
        ['Elle habite à Rabat, au Maroc. Elle est étudiante en médecine.', 'city, job'],
        ['Elle parle arabe et français.', 'languages'],
        ['Elle est célibataire et elle n’a pas d’enfants.', 'status'],
        ['Elle adore la lecture et la musique, mais elle déteste le sport.', 'tastes'],
        ['Mon ami s’appelle Ali. Il aime les jeux vidéo. Son plat préféré, c’est la pizza.', 'male version: il, son'],
      ], tip: 'Je → il / elle: j’ai → il a, je suis → il est, j’habite → il habite, j’aime → il aime. “mon / ma / mes” become “son / sa / ses”.' },
      { heading: 'Say it better than “j’aime”', rows: [
        ['J’adore… / J’aime beaucoup…', 'I love / I really like'],
        ['J’aime bien… / J’aime un peu…', 'I quite like / a little'],
        ['Je n’aime pas beaucoup…', 'I don’t much like'],
        ['Je n’aime pas du tout… / Je déteste…', 'not at all / I hate'],
        ['Mon film préféré, c’est… / Ma musique préférée, c’est…', 'favourite (m. / f.)'],
        ['et, aussi, mais, par contre, surtout, parce que', 'and, also, but, however, especially, because'],
      ] },
      { heading: 'Give a reason: parce que c’est…', rows: [['intéressant, amusant, génial, relaxant', 'interesting, fun, great, relaxing'], ['délicieux, beau, utile, facile', 'delicious, beautiful, useful, easy'], ['ennuyeux, difficile, fatigant, cher', 'boring, hard, tiring, expensive'], ['mauvais pour la santé', 'bad for your health']] },
      { heading: 'Things to talk about', rows: [['le football, le cricket, la natation, le vélo', 'football, cricket, swimming, cycling'], ['la lecture, le cinéma, la musique, la danse', 'reading, cinema, music, dance'], ['voyager, cuisiner, dormir, marcher, chanter', 'to travel, cook, sleep, walk, sing'], ['regarder des séries, jouer aux jeux vidéo, écouter la radio', 'series, video games, radio'], ['le riz, le piment, le fromage, le chocolat, le café, le thé', 'rice, chilli, cheese, chocolate, coffee, tea'], ['la pizza, la viande, les pâtes, les fast-foods', 'pizza, meat, pasta, fast food'], ['la plage, les musées, la mode, la politique, les animaux', 'beach, museums, fashion, politics, animals']], tip: 'In the exam give at least 3 likes, 2 dislikes and 1 “parce que”.' },
    ],
    cards: [['surtout', 'especially'], ['par contre', 'however'], ['parce que', 'because'], ['pas du tout', 'not at all'], ['ennuyeux', 'boring'], ['amusant', 'fun'], ['délicieux', 'delicious'], ['fatigant', 'tiring'], ['la natation', 'swimming'], ['chanter', 'to sing'], ['préféré', 'favourite']],
    questions: [
      order('Say: “I don’t like the metro at all.”', 'Je n’aime pas du tout le métro.'),
      order('Say: “I love travelling because it is interesting.”', 'J’adore voyager parce que c’est intéressant.'),
      mc('About your sister: “J’ai 20 ans” becomes:', ['Elle a 20 ans.', 'Elle est 20 ans.', 'Elle ai 20 ans.']),
      mc('About your brother: “Mon sport préféré” becomes:', ['Son sport préféré', 'Sa sport préféré', 'Ses sport préféré']),
      type('Elle ___ appelle Sara. (two characters)', ['s’', 's']),
      type('Il ___ à Lyon. (habiter)', 'habite'),
      type('Mon amie est ___ . (italien)', 'italienne'),
      type('Ma musique ___ , c’est le rap. (favourite)', 'préférée'),
    ],
  },
  {
    id: 'ecrit', emoji: '✍️', title: 'EXAM · Writing', hook: 'Write two short texts and check them.', minutes: 30,
    lessons: [
      { heading: 'Plan for any presentation text', rows: [['1. Bonjour + name', 'Je m’appelle… / Il s’appelle…'], ['2. Age + nationality', 'J’ai… ans. Je suis…'], ['3. City + country', 'J’habite à…, en / au…'], ['4. Job + languages', 'Je suis étudiant(e). Je parle…'], ['5. Family', 'J’ai un frère…'], ['6. Likes + dislikes + reason', 'J’adore… mais je déteste… parce que…'], ['7. End', 'Au revoir ! / À bientôt !']] },
      { heading: 'Proofread: 7 quick checks', rows: [['Capital letter and full stop', 'every sentence'], ['j’ai … ans', 'avoir, and “ans” with s'], ['No un / une before a job', 'Je suis étudiant.'], ['Feminine adjectives', 'française, italienne'], ['Nationalities and languages after être / parler', 'small letter'], ['ne … pas around the verb', 'Je n’aime pas'], ['Accents', 'très, préféré, français, étudiant']] },
    ],
    cards: [['à bientôt', 'see you soon'], ['aussi', 'also'], ['mais', 'but'], ['très', 'very'], ['un peu', 'a little'], ['mon ami', 'my friend (m.)'], ['mon amie', 'my friend (f.)']],
    questions: [
      mc('Which age sentence is correct?', ['J’ai vingt ans.', 'Je suis vingt ans.', 'J’ai vingt an.']),
      mc('Which job sentence is correct?', ['Je suis ingénieur.', 'Je suis un ingénieur.', 'J’ai ingénieur.']),
      mc('Which country sentence is correct?', ['Elle habite en Italie.', 'Elle habite au Italie.', 'Elle habite à Italie.']),
      mc('Which language sentence is correct?', ['Je parle français.', 'Je parle le Français.', 'Je parler français.']),
      order('Write: “I like coffee but I don’t like tea.”', 'J’aime le café mais je n’aime pas le thé.'),
      type('Correct this word: etudiant', 'étudiant'),
      type('Correct this word: francais', 'français'),
    ],
  },
  {
    id: 'ecoute', emoji: '🎧', title: 'EXAM · Listening: names, dates, numbers', hook: 'Alexandre, not Alixandre.', minutes: 30,
    lessons: [
      { heading: 'The sounds that trick you', rows: [['E = “euh” but I = “ee”', 'Alexandre has an E: a, elle, e, ixe…'], ['G = “zhé” but J = “zhee”', 'Georges'], ['B = “bé” but V = “vé”', ''], ['M = “emme” but N = “enne”', ''], ['U = round-lip “ee” but OU = “oo”', ''], ['deux L / deux N', 'double letter: Isabelle, Anne']], tip: 'While listening write letter by letter. Do not guess the spelling from English.' },
      { heading: 'Reading a date', rows: [['mardi 1er décembre 2026', 'mardi premier décembre deux mille vingt-six'], ['le 14 juillet', 'le quatorze juillet'], ['jour – mois – année', 'day, month, year: 03/05 = 3 May'], ['2000 / 2004 / 2026', 'deux mille / deux mille quatre / deux mille vingt-six'], ['1998', 'mille neuf cent quatre-vingt-dix-huit'], ['Quelle est la date aujourd’hui ?', 'What is the date today?']] },
      { heading: 'Number traps', rows: [['six / seize / soixante', '6 / 16 / 60'], ['treize / trente', '13 / 30'], ['quatre / quatorze / quarante', '4 / 14 / 40'], ['soixante-douze / soixante-deux', '72 / 62'], ['quatre-vingts / quatre-vingt-dix', '80 / 90']] },
    ],
    cards: [['deux mille vingt-six', '2026'], ['seize', '16'], ['soixante', '60'], ['treize', '13'], ['trente', '30'], ['soixante-douze', '72'], ['le premier', 'the 1st']],
    questions: [
      type('Spelled: a – elle – e – ixe – a – enne – dé – erre – e. Write the name.', 'Alexandre'),
      type('Spelled: i – esse – a – bé – e – deux elle – e. Write the name.', 'Isabelle'),
      type('Spelled: gé – e – o – erre – gé – e – esse. Write the name.', 'Georges'),
      type('Spelled: vé – i – ku – té – o – i – erre – e. Write the name.', 'Victoire'),
      type('Spelled: ji – u – elle – i – e – enne. Write the name.', 'Julien'),
      mc('“le seize mars deux mille quatre”', ['16/03/2004', '06/03/2004', '16/03/2014']),
      mc('“le treize août deux mille vingt-six”', ['13/08/2026', '30/08/2026', '13/08/2016']),
      mc('“le premier décembre deux mille vingt-six”', ['01/12/2026', '10/12/2026', '01/02/2026']),
      mc('“soixante-seize”', ['76', '66', '716']),
      mc('“quatre-vingt-quatorze”', ['94', '84', '414']),
    ],
  },
];

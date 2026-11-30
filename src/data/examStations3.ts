import { mc, order, type } from './examTypes';
import type { Station } from './examTypes';

const art = (noun: string, right: string) => mc(`___ ${noun}`, [right, ...['le', 'la', 'l’', 'les'].filter((a) => a !== right)]);

export const stationsPart3: Station[] = [
  {
    id: 'date', emoji: '📅', title: 'Days, months, seasons, the date', hook: 'Never miss a birthday (or a deadline) again.', minutes: 15,
    lessons: [
      { heading: 'Les jours de la semaine', rows: [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday']], tip: 'Small letters, no capital. “la semaine” = 5 working days + “le week-end” = 2 days.' },
      { heading: 'Les mois de l’année', rows: [['janvier, février, mars', 'January, February, March'], ['avril, mai, juin', 'April, May, June'], ['juillet, août, septembre', 'July, August, September'], ['octobre, novembre, décembre', 'October, November, December']] },
      { heading: 'Les saisons', rows: [['le printemps', 'spring 🌷'], ['l’été (m.)', 'summer ☀️'], ['l’automne (m.)', 'autumn 🍂'], ['l’hiver (m.)', 'winter ❄️']] },
      { heading: 'Saying the date', rows: [['Aujourd’hui, nous sommes le 30 novembre.', 'Today is 30 November.'], ['Hier, nous étions le 29.', 'Yesterday was the 29th.'], ['Demain, nous serons le 1er décembre.', 'Tomorrow will be 1 December.'], ['lundi 1er mars', '1st = premier. All other days use the plain number: le deux, le trois.'], ['Mon anniversaire, c’est le…', 'My birthday is on…']], tip: 'Le + number + month. No “of”: le trois mai.' },
      { heading: 'Counting questions', rows: [['Combien de jours y a-t-il dans une semaine ?', 'sept'], ['Combien de mois y a-t-il dans une année ?', 'douze'], ['Combien de semaines y a-t-il dans un mois ?', 'quatre'], ['Combien de saisons y a-t-il ?', 'quatre']] },
    ],
    cards: [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday'], ['le printemps', 'spring'], ['l’été', 'summer'], ['l’automne', 'autumn'], ['l’hiver', 'winter'], ['hier', 'yesterday'], ['demain', 'tomorrow'], ['aujourd’hui', 'today']],
    questions: [
      type('The day after mardi is ___.', 'mercredi'),
      type('The day before samedi is ___.', 'vendredi'),
      type('The month after juillet is ___.', 'août'),
      type('Write in French: February', 'février'),
      mc('“Today is 1 December”:', ['Nous sommes le premier décembre.', 'Nous sommes le un décembre.', 'Nous sommes premier de décembre.']),
      mc('Snow and cold: which season?', ['l’hiver', 'l’été', 'le printemps']),
      mc('Falling leaves: which season?', ['l’automne', 'l’hiver', 'l’été']),
      type('Combien de mois y a-t-il dans une année ? (in letters)', 'douze'),
      order('Say: “My birthday is 5 June.”', 'Mon anniversaire, c’est le cinq juin.'),
    ],
  },
  {
    id: 'articles', emoji: '🍕', title: 'le, la, l’, les + tastes and countries', hook: 'The Portuguese love museums. Apparently.', minutes: 20,
    lessons: [
      { heading: 'Which article?', rows: [['le', 'masculine: le café, le Sénégal'], ['la', 'feminine: la lutte, la Chine'], ['l’', 'before a vowel or silent h: l’équitation, l’Australie, l’Algérie'], ['les', 'plural: les tapas, les États-Unis, les Pays-Bas']], tip: 'Mon pays, c’est le / la / l’ / les… but J’habite au / en / aux… Different question, different word.' },
      { heading: 'AIMER + article + noun', rows: [['J’aime la lutte.', 'I like wrestling.'], ['Les Chinois aiment le thé.', 'The Chinese like tea.'], ['Les Sénégalais adorent la lutte.', 'The Senegalese love wrestling.'], ['Les Australiens aiment l’équitation.', 'Australians like horse riding.'], ['Les Américains aiment la musique.', 'Americans like music.'], ['Qu’est-ce que les habitants de votre pays aiment ?', 'What do people in your country like?']], tip: 'Nationality as a person gets a capital (les Chinois). As an adjective or language it does not (il est chinois, je parle chinois).' },
      { heading: 'Masculine things (le)', rows: [['le français, le thé, le café, le chocolat', 'French, tea, coffee, chocolate'], ['le fromage, le piment, le riz, le couscous', 'cheese, chilli, rice, couscous'], ['le flamenco, le shopping', 'flamenco, shopping']] },
      { heading: 'Feminine things (la)', rows: [['la plage, la télévision, la viande, la sieste', 'beach, TV, meat, nap'], ['la bière, la cigarette, la danse, la fête', 'beer, cigarette, dance, party'], ['la guitare, la pizza, la Saint-Valentin', 'guitar, pizza, Valentine’s Day'], ['l’argent', 'money (vowel, so l’)']] },
      { heading: 'Plural things (les)', rows: [['les voitures, les fast-foods, les mangas', 'cars, fast food, manga'], ['les pâtes, les restaurants, les tacos', 'pasta, restaurants, tacos']] },
    ],
    cards: [['le thé', 'tea'], ['la lutte', 'wrestling'], ['l’équitation', 'horse riding'], ['la plage', 'beach'], ['l’argent', 'money'], ['le fromage', 'cheese'], ['la viande', 'meat'], ['le riz', 'rice'], ['le piment', 'chilli'], ['la sieste', 'nap'], ['la fête', 'party'], ['les pâtes', 'pasta'], ['les voitures', 'cars']],
    questions: [
      art('plage', 'la'), art('fromage', 'le'), art('argent', 'l’'), art('mangas', 'les'), art('Algérie', 'l’'), art('Chine', 'la'), art('Sénégal', 'le'), art('États-Unis', 'les'), art('viande', 'la'), art('riz', 'le'),
      mc('Karim est ___ frère de Lina.', ['le', 'la', 'les']),
      order('Say: “The Italians love pasta.”', 'Les Italiens adorent les pâtes.'),
      order('Say: “I hate meat.”', 'Je déteste la viande.'),
      type('Les Japonais ___ le riz. (aimer)', 'aiment'),
    ],
  },
  {
    id: 'identite', emoji: '🪪', title: 'ID card, phone number, e-mail', hook: 'Pass the police check and get that number.', minutes: 20,
    lessons: [
      { heading: 'On an identity card', rows: [['le nom', 'surname'], ['le prénom', 'first name'], ['l’âge', 'age'], ['la date de naissance', 'date of birth'], ['le lieu de naissance : né(e) à…', 'born in…'], ['la nationalité', 'nationality']] },
      { heading: 'Formal dialogue (VOUS)', rows: [['Bonjour madame. / Bonsoir monsieur.', 'Use Bonsoir in the evening.'], ['Quel est votre nom ?', 'What is your surname?'], ['Et votre prénom ?', 'And your first name?'], ['Quel âge avez-vous ?', 'How old are you?'], ['Où êtes-vous né(e) ?', 'Where were you born?'], ['Je suis né(e) à Lyon. Et vous ?', 'I was born in Lyon. And you?'], ['Au revoir.', 'Goodbye.']], tip: 'tu → ton / ta (friends). vous → votre (strangers, adults, officials).' },
      { heading: 'Contact details', rows: [['les coordonnées', 'contact details'], ['l’indicatif (+33)', 'country code'], ['le numéro de téléphone', 'phone number'], ['l’adresse e-mail', 'e-mail address'], ['le pseudo', 'username / handle'], ['@ = arobase', '. = point'], ['- = tiret', '_ = tiret du bas'], ['04 43 45 66 77', 'French numbers are read in pairs: zéro quatre, quarante-trois…']] },
      { heading: 'Ask and answer', rows: [['Quel est ton numéro ? / C’est quoi ton numéro ?', 'What’s your number?'], ['Quelle est ton adresse e-mail ?', 'What’s your e-mail?'], ['Quel est ton pseudo sur Instagram ?', 'What’s your Instagram handle?'], ['Mon numéro, c’est le…', 'My number is…'], ['Mon adresse e-mail, c’est…', 'My e-mail is…'], ['Je n’ai pas de téléphone.', 'I don’t have a phone.']], tip: 'Photo of two people swapping numbers? They “échangent leurs coordonnées”. Greeting = “se saluent”, introducing = “se présentent”.' },
    ],
    cards: [['le nom', 'surname'], ['le prénom', 'first name'], ['né(e) à', 'born in'], ['l’indicatif', 'country code'], ['le pseudo', 'username'], ['les coordonnées', 'contact details'], ['arobase', '@'], ['point', '.'], ['tiret', '-'], ['se saluer', 'to greet each other'], ['échanger', 'to exchange']],
    questions: [
      type('Quel est votre ___ ? — Durand. (surname)', 'nom'),
      type('Et votre ___ ? — Camille. (first name)', 'prénom'),
      mc('A police officer asks your age:', ['Quel âge avez-vous ?', 'Tu as quel âge ?', 'Quel âge êtes-vous ?']),
      type('Je suis ___ à Karachi. (born, man)', 'né'),
      type('Read aloud: “sam point ali arobase mail point com” → write the address', 'sam.ali@mail.com'),
      type('In digits, with spaces: zéro six, douze, soixante-quinze, quatre-vingts, quatre-vingt-dix-neuf', ['06 12 75 80 99']),
      type('In digits, with spaces: zéro un, quarante-cinq, vingt-trois, soixante-seize, quatre-vingt-dix-huit', ['01 45 23 76 98']),
      mc('“+33” is:', ['l’indicatif', 'le pseudo', 'le tiret']),
      order('Ask a friend: “What is your e-mail address?”', 'Quelle est ton adresse e-mail ?'),
      order('Say: “I don’t have a phone.”', 'Je n’ai pas de téléphone.'),
    ],
  },
  {
    id: 'actions', emoji: '🏃', title: 'Action verbs and free time', hook: 'What your whole family does on Sunday.', minutes: 25,
    lessons: [
      { heading: '4 steps for any -ER verb', rows: [['1. Take the infinitive', 'regarder'], ['2. Remove -er', 'regard-'], ['3. Add e, es, e, ons, ez, ent', 'je regarde, tu regardes…'], ['4. Say it', 'regarde, regardes, regardent all sound the same']] },
      { heading: '21 useful verbs (1)', rows: [['acheter, adorer, aimer', 'buy, love, like'], ['allumer, appeler, arriver', 'switch on, call, arrive'], ['demander, détester, écouter', 'ask, hate, listen'], ['habiter, inviter, manger', 'live, invite, eat']] },
      { heading: '21 useful verbs (2)', rows: [['parler, penser, poser', 'speak, think, put'], ['regarder, rester, téléphoner', 'watch, stay, phone'], ['travailler, visiter, voyager', 'work, visit, travel']], tip: 'Examples: J’allume la lumière. Je reste à la maison. Je pense à mes vacances. Je visite le musée.' },
      { heading: 'Spelling changes (exam favourite)', rows: [['nous mangeons, nous voyageons', 'keep the e before -ons'], ['j’achète, ils achètent / nous achetons', 'è except with nous and vous'], ['j’appelle, ils appellent / nous appelons', 'll except with nous and vous'], ['j’habite, j’écoute, j’achète', 'je → j’ before vowel or h']] },
      { heading: 'faire (to do)', rows: [['je fais, tu fais', 'il / elle fait'], ['nous faisons, vous faites', 'ils / elles font']] },
      { heading: 'prendre (to take)', rows: [['je prends, tu prends', 'il / elle prend'], ['nous prenons, vous prenez', 'ils / elles prennent']] },
      { heading: 'Free-time combos', rows: [['regarder la télé', 'watch TV'], ['écouter de la musique', 'listen to music'], ['jouer à la console / de la guitare', 'play console games / guitar'], ['faire la fête / du vélo', 'party / cycle'], ['prendre l’avion', 'take a plane'], ['cuisiner, marcher, danser, étudier', 'cook, walk, dance, study']] },
    ],
    cards: [['acheter', 'to buy'], ['allumer', 'to switch on'], ['arriver', 'to arrive'], ['demander', 'to ask'], ['rester', 'to stay'], ['poser', 'to put'], ['marcher', 'to walk'], ['cuisiner', 'to cook'], ['faire la fête', 'to party'], ['faire du vélo', 'to cycle'], ['prendre l’avion', 'to take a plane']],
    questions: [
      type('écouter: j’___', 'écoute'), type('écouter: vous ___', 'écoutez'), type('jouer: nous ___', 'jouons'), type('étudier: ils ___', 'étudient'), type('marcher: tu ___', 'marches'),
      type('manger: nous ___', 'mangeons'), type('voyager: nous ___', 'voyageons'), type('acheter: elle ___', 'achète'), type('appeler: j’___', 'appelle'),
      type('faire: vous ___', 'faites'), type('faire: ils ___', 'font'), type('prendre: nous ___', 'prenons'), type('prendre: elles ___', 'prennent'),
      mc('Complete: Le dimanche, je ___ la télé.', ['regarde', 'écoute', 'joue']),
      mc('Complete: Mon frère ___ à la console.', ['joue', 'fait', 'prend']),
      mc('Complete: Les voisins ___ la fête.', ['font', 'jouent', 'prennent']),
      mc('Complete: Nous ___ l’avion pour aller à Lahore.', ['prenons', 'faisons', 'marchons']),
      order('Say: “My parents dance.”', 'Mes parents dansent.'),
    ],
  },
];

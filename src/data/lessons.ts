import type { Level, Unit } from '../types/lesson';
import { unitA1 } from './unitA1';
import { unitA2 } from './unitA2';
import { unitB1 } from './unitB1';
import { unitB2 } from './unitB2';

export const UNITS: Unit[] = [unitA1, unitA2, unitB1, unitB2];

export const LEVELS: { id: Level; name: string; canDo: { fr: string; en: string } }[] = [
  { id: 'A1', name: 'Découverte', canDo: { fr: 'Se présenter, saluer, faire des demandes simples.', en: 'Introduce yourself, greet, make simple requests.' } },
  { id: 'A2', name: 'Survie', canDo: { fr: 'Se débrouiller dans les situations courantes.', en: 'Get by in routine situations.' } },
  { id: 'B1', name: 'Seuil', canDo: { fr: 'Raconter, donner son avis, suivre une discussion claire.', en: 'Narrate, give opinions, follow clear discussion.' } },
  { id: 'B2', name: 'Avancé', canDo: { fr: 'Débattre et comprendre des échanges complexes.', en: 'Debate and understand complex exchanges.' } },
];

export type Question =
  /** Multiple choice: the first option is the right one; display order is shuffled. */
  | { t: 'mc'; q: string; o: string[]; why?: string }
  /** Typed answer: the first accepted answer is shown as the correction. */
  | { t: 'type'; q: string; a: string[]; why?: string }
  /** Put the words in order. */
  | { t: 'order'; q: string; a: string; why?: string };

export interface Station {
  id: string;
  emoji: string;
  title: string;
  hook: string;
  minutes: number;
  lessons: { heading: string; rows?: [string, string][]; tip?: string }[];
  /** [French, English] pairs used for flashcards and the matching game. */
  cards: [string, string][];
  questions: Question[];
}

export const mc = (q: string, o: string[], why?: string): Question => ({ t: 'mc', q, o, why });
export const type = (q: string, a: string | string[], why?: string): Question => ({ t: 'type', q, a: ([] as string[]).concat(a), why });
export const order = (q: string, a: string, why?: string): Question => ({ t: 'order', q, a, why });

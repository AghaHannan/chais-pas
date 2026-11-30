import { normalize, stripAccents } from './text';

export type Verdict = 'correct' | 'almost' | 'wrong';

const tidy = (s: string) => s.toLowerCase().replace(/'/g, '’').replace(/œ/g, 'oe').replace(/\s+/g, ' ').replace(/\s*[.!?]+$/, '').trim();
const loose = (s: string) => stripAccents(normalize(s.replace(/œ/gi, 'oe')));

/** "almost" means the word is right but an accent, hyphen or apostrophe is not. */
export function checkTyped(input: string, answers: string[]): Verdict {
  if (!input.trim()) return 'wrong';
  if (answers.some((a) => tidy(a) === tidy(input))) return 'correct';
  return answers.some((a) => loose(a) === loose(input)) ? 'almost' : 'wrong';
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

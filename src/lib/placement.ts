import type { Level, PlacementQuestion } from '../types/lesson';

export const ORDER: Level[] = ['A1', 'A2', 'B1', 'B2'];
export const TEST_LENGTH = 6;

export interface Answered {
  question: PlacementQuestion;
  correct: boolean;
}

/** Staircase: start at A2, go up after a right answer and down after a wrong one. */
export function nextQuestion(bank: PlacementQuestion[], history: Answered[]): PlacementQuestion | null {
  if (history.length >= TEST_LENGTH) return null;
  const last = history[history.length - 1];
  let target = 1;
  if (last) {
    target = ORDER.indexOf(last.question.level) + (last.correct ? 1 : -1);
    target = Math.max(0, Math.min(ORDER.length - 1, target));
  }
  const used = new Set(history.map((h) => h.question.id));
  const byDistance = [...ORDER].sort(
    (a, b) => Math.abs(ORDER.indexOf(a) - target) - Math.abs(ORDER.indexOf(b) - target),
  );
  const lastSkill = last?.question.skill;
  for (const level of byDistance) {
    const free = bank.filter((q) => q.level === level && !used.has(q.id));
    if (free.length) return free.find((q) => q.skill !== lastSkill) ?? free[0];
  }
  return null;
}

/** Highest level where at least half of the answers were right; A1 otherwise. */
export function recommendLevel(history: Answered[]): Level {
  for (const level of [...ORDER].reverse()) {
    const at = history.filter((h) => h.question.level === level);
    const right = at.filter((h) => h.correct).length;
    if (right > 0 && right * 2 >= at.length) return level;
  }
  return 'A1';
}

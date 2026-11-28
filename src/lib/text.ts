export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’']/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function stripAccents(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** Marks which target words were recognised, using a longest common subsequence. */
export function compareSpeech(target: string, heard: string): { score: number; words: { word: string; ok: boolean }[] } {
  const a = normalize(target).split(' ').filter(Boolean);
  const b = normalize(heard).split(' ').filter(Boolean);
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const words = a.map((word) => ({ word, ok: false }));
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      words[i].ok = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  // Extra words lower the score too.
  const total = Math.max(a.length, b.length);
  return { score: total ? Math.round(((dp[0][0] ?? 0) / total) * 100) : 0, words };
}

export type BlankResult = 'correct' | 'accent' | 'wrong';

export function checkBlank(input: string, answers: string[]): BlankResult {
  const value = normalize(input);
  if (answers.some((a) => normalize(a) === value)) return 'correct';
  if (answers.some((a) => stripAccents(normalize(a)) === stripAccents(value))) return 'accent';
  return 'wrong';
}

/** Stable, id-based display order so the right answer is not always in the same spot. */
export function optionOrder(id: string, count: number): number[] {
  let seed = 0;
  for (const c of id) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = (seed >>> 16) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

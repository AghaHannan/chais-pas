import { useState } from 'react';

const CHECKS: [string, RegExp][] = [
  ['Name', /appelle/], ['Age (… ans)', /\b(ai|a)\b[^.]*\bans\b/], ['City or country', /habite/], ['Nationality or job (suis / est)', /\b(suis|est)\b/],
  ['Languages', /parle/], ['A like', /(aime|adore)/], ['A dislike', /(déteste|n[’']aime pas)/], ['A linking word (et, mais, aussi, parce que)', /(\bet\b|mais|aussi|parce que|par contre)/],
];

const TASKS = ['Introduce yourself (6 to 8 sentences).', 'Introduce a friend or a family member (6 to 8 sentences). Start with “Je vous présente…”.', 'A new student, Emma, writes: “Salut ! Tu t’appelles comment ? Tu habites où ? Qu’est-ce que tu aimes ?” Answer her.'];

/** Free writing with a rough content checklist. It does not correct grammar. */
export default function Writing() {
  const [task, setTask] = useState(0);
  const [text, setText] = useState('');
  const low = text.toLowerCase();
  return (
    <div className="card space-y-3">
      <h2 className="text-xl font-semibold">Your turn to write</h2>
      <div className="flex gap-2">{TASKS.map((t, i) => <button key={t} type="button" aria-pressed={task === i} className={task === i ? 'btn-primary' : 'btn-secondary'} onClick={() => { setTask(i); setText(''); }}>Task {i + 1}</button>)}</div>
      <p className="font-semibold">{TASKS[task]}</p>
      <textarea lang="fr" rows={7} value={text} onChange={(e) => setText(e.target.value)} aria-label="Your text" spellCheck className="w-full rounded-lg border-2 border-cobalt p-3 font-serif text-lg" />
      <ul className="grid gap-1 text-sm sm:grid-cols-2">{CHECKS.map(([label, re]) => <li key={label}>{re.test(low) ? '✅' : '⬜'} {label}</li>)}</ul>
      <p className="text-sm text-muted">The ticks only check that something is there, not that it is correct. Use the 7 proofreading checks above.</p>
    </div>
  );
}

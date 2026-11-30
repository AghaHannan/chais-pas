import { useMemo, useState } from 'react';
import type { Question } from '../../data/examTypes';
import { checkTyped, shuffle } from '../../lib/exam';
import type { Verdict } from '../../lib/exam';

interface Props {
  question: Question;
  onNext: (right: boolean) => void;
}

/** One question with instant feedback. Remount it (via key) for each new question. */
export default function QuestionCard({ question, onNext }: Props) {
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [text, setText] = useState('');
  const [picked, setPicked] = useState<number[]>([]);
  const words = useMemo(() => (question.t === 'order' ? shuffle(question.a.split(' ').map((w, i) => ({ w, i }))) : []), [question]);
  const options = useMemo(() => (question.t === 'mc' ? shuffle(question.o) : []), [question]);
  const solution = question.t === 'mc' ? question.o[0] : question.t === 'type' ? question.a[0] : question.a;
  const sentence = picked.map((i) => words.find((x) => x.i === i)?.w).join(' ');

  return (
    <div className="card space-y-4">
      <p lang="fr" className="text-lg font-semibold">{question.q}</p>

      {question.t === 'mc' && (
        <div className="grid gap-2">
          {options.map((o) => (
            <button key={o} type="button" lang="fr" disabled={verdict !== null} onClick={() => setVerdict(o === solution ? 'correct' : 'wrong')} className={`min-h-[44px] rounded-lg border px-4 py-2 text-left font-serif ${verdict && o === solution ? 'border-sage bg-sage/10' : 'border-line hover:border-cobalt'}`}>
              {o}
            </button>
          ))}
        </div>
      )}

      {question.t === 'type' && (
        <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (text.trim() && !verdict) setVerdict(checkTyped(text, question.a)); }}>
          <input autoFocus lang="fr" value={text} disabled={verdict !== null} onChange={(e) => setText(e.target.value)} aria-label="Your answer" autoComplete="off" autoCapitalize="off" spellCheck={false} className="min-h-[44px] w-full rounded-lg border-2 border-cobalt px-3 font-serif text-lg" />
          <div className="flex flex-wrap gap-1">
            {['é', 'è', 'ê', 'à', 'ç', 'î', 'ô', 'œ', '’', '-'].map((c) => (
              <button key={c} type="button" disabled={verdict !== null} onClick={() => setText(text + c)} className="h-10 w-9 rounded-md border border-line bg-white">{c}</button>
            ))}
          </div>
          {!verdict && <button type="submit" className="btn-primary w-full" disabled={!text.trim()}>Check</button>}
        </form>
      )}

      {question.t === 'order' && (
        <div className="space-y-3">
          <p lang="fr" className="min-h-[44px] border-b-2 border-cobalt font-serif text-lg">{sentence}</p>
          <div className="flex flex-wrap gap-2">
            {words.map((x) => (
              <button key={x.i} type="button" lang="fr" disabled={picked.includes(x.i) || verdict !== null} onClick={() => setPicked([...picked, x.i])} className="btn-secondary">{x.w}</button>
            ))}
          </div>
          {!verdict && (
            <div className="flex gap-2">
              <button type="button" className="btn-secondary" disabled={!picked.length} onClick={() => setPicked(picked.slice(0, -1))}>Undo</button>
              <button type="button" className="btn-primary flex-1" disabled={picked.length !== words.length} onClick={() => setVerdict(sentence === question.a ? 'correct' : 'wrong')}>Check</button>
            </div>
          )}
        </div>
      )}

      <div role="status">
        {verdict === 'correct' && <p className="font-semibold text-sage">✅ Bravo ! {question.why}</p>}
        {verdict === 'almost' && <p className="font-semibold text-terra-ink">🟡 Almost: check accents and hyphens. Correct: <span lang="fr">{solution}</span></p>}
        {verdict === 'wrong' && <p className="font-semibold text-terra-ink">❌ Answer: <span lang="fr">{solution}</span> {question.why}</p>}
      </div>
      {verdict && <button type="button" autoFocus className="btn-primary w-full" onClick={() => onNext(verdict === 'correct')}>Next</button>}
    </div>
  );
}

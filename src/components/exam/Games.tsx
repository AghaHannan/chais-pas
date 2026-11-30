import { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { Question } from '../../data/examTypes';
import { numberToFrench } from '../../data/numbers';
import { shuffle } from '../../lib/exam';
import { frenchVoices, speak } from '../../lib/speech';
import { useNotebook } from '../../hooks/useNotebook';
import QuestionCard from './QuestionCard';

/** Missed questions go back to the end of the queue until they are right. */
export function Quiz({ questions, onFinish }: { questions: Question[]; onFinish: (firstTry: number) => void }) {
  const [queue, setQueue] = useState(() => shuffle(questions.map((_, i) => i)));
  const [missed, setMissed] = useState<number[]>([]);
  const [turn, setTurn] = useState(0);
  const [streak, setStreak] = useState(0);
  const restart = () => { setQueue(shuffle(questions.map((_, i) => i))); setMissed([]); setStreak(0); setTurn(turn + 1); };

  if (!queue.length) {
    return (
      <div className="card space-y-3 text-center">
        <p className="text-5xl" aria-hidden>🎉</p>
        <p role="status" className="text-xl font-semibold">{questions.length - missed.length} / {questions.length} right first time</p>
        <button type="button" className="btn-primary" onClick={restart}>Play again</button>
      </div>
    );
  }
  const index = queue[0];
  const next = (right: boolean) => {
    const nowMissed = right || missed.includes(index) ? missed : [...missed, index];
    const rest = right ? queue.slice(1) : [...queue.slice(1), index];
    setMissed(nowMissed);
    setStreak(right ? streak + 1 : 0);
    setQueue(rest);
    setTurn(turn + 1);
    if (!rest.length) onFinish(questions.length - nowMissed.length);
  };
  return (
    <div className="space-y-2">
      <p className="flex justify-between text-sm font-semibold text-muted"><span>{queue.length} left</span><span>🔥 Streak: {streak}</span></p>
      <QuestionCard key={turn} question={questions[index]} onNext={next} />
    </div>
  );
}

export function Flashcards({ cards, source }: { cards: [string, string][]; source: string }) {
  const notebook = useNotebook();
  const [queue, setQueue] = useState(cards);
  const [flipped, setFlipped] = useState(false);
  const [reverse, setReverse] = useState(false);
  const card = queue[0];
  const move = (known: boolean) => { setQueue(known ? queue.slice(1) : [...queue.slice(1), card]); setFlipped(false); };

  if (!card) {
    return (
      <div className="card space-y-3 text-center">
        <p className="text-5xl" aria-hidden>🏆</p>
        <p role="status" className="font-semibold">All {cards.length} cards learned.</p>
        <button type="button" className="btn-primary" onClick={() => setQueue(shuffle(cards))}>Shuffle and repeat</button>
      </div>
    );
  }
  const [fr, en] = card;
  const id = `a11:${fr}`;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap justify-between gap-2">
        <span className="text-sm text-muted">{queue.length} cards left</span>
        <button type="button" className="btn text-cobalt underline" onClick={() => { setReverse(!reverse); setFlipped(false); }}>{reverse ? 'English → French' : 'French → English'} (switch)</button>
      </div>
      <button type="button" onClick={() => setFlipped(!flipped)} className={`card flex min-h-[200px] w-full items-center justify-center text-center font-serif text-3xl ${flipped ? '!border-terra' : ''}`}>
        <span aria-live="polite">{flipped !== reverse ? en : fr}</span>
      </button>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="btn-secondary" onClick={() => move(false)}>🔁 Again</button>
        <button type="button" className="btn bg-sage text-white" onClick={() => move(true)}>✅ I know it</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {frenchVoices().length > 0 && <button type="button" className="btn-secondary" onClick={() => speak(fr)}><Volume2 size={18} aria-hidden /> Hear it</button>}
        <button type="button" className="btn-secondary" aria-pressed={notebook.has(id)} onClick={() => notebook.toggle({ id, fr, meaning: { fr: en, en }, context: fr, source })}>
          {notebook.has(id) ? '★ In notebook' : '☆ Save to notebook'}
        </button>
      </div>
    </div>
  );
}

export function MatchPairs({ cards }: { cards: [string, string][] }) {
  const [round, setRound] = useState(0);
  const pairs = useMemo(() => shuffle(cards).slice(0, 6), [cards, round]);
  const right = useMemo(() => shuffle(pairs.map((_, i) => i)), [pairs]);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [message, setMessage] = useState('Tap a French card, then its meaning.');
  const choose = (i: number) => {
    if (selected === null) return setMessage('Pick the French card first.');
    if (selected === i) { setDone([...done, i]); setMessage('✅ Match!'); } else setMessage('❌ Not a pair. Try again.');
    setSelected(null);
  };
  const again = () => { setDone([]); setSelected(null); setRound(round + 1); };
  const cell = 'min-h-[52px] w-full rounded-lg border px-2 text-sm font-semibold';
  return (
    <div className="space-y-3">
      <p role="status" className="text-sm">{done.length === pairs.length ? '🎉 All matched!' : message}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {pairs.map(([fr], i) => <button key={fr} type="button" lang="fr" disabled={done.includes(i)} aria-pressed={selected === i} onClick={() => setSelected(i)} className={`${cell} ${done.includes(i) ? 'border-sage bg-sage/10' : selected === i ? 'border-cobalt bg-cobalt text-white' : 'border-line bg-white'}`}>{fr}</button>)}
        </div>
        <div className="space-y-2">
          {right.map((i) => pairs[i] && <button key={pairs[i][1]} type="button" disabled={done.includes(i)} onClick={() => choose(i)} className={`${cell} ${done.includes(i) ? 'border-sage bg-sage/10' : 'border-line bg-white'}`}>{pairs[i][1]}</button>)}
        </div>
      </div>
      <button type="button" className="btn-secondary" onClick={again}>New round</button>
    </div>
  );
}

/** Endless number drill from 0 to 100. */
export function NumberDrill() {
  const [turn, setTurn] = useState(0);
  const [score, setScore] = useState(0);
  const question = useMemo<Question>(() => {
    const n = Math.floor(Math.random() * 101);
    return Math.random() < 0.5
      ? { t: 'type', q: `Write in French: ${n}`, a: [numberToFrench(n)] }
      : { t: 'type', q: `Write in digits: ${numberToFrench(n)}`, a: [String(n)] };
  }, [turn]);
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-muted">🎲 Number machine. Correct: {score}</p>
      <QuestionCard key={turn} question={question} onNext={(ok) => { setScore(score + (ok ? 1 : 0)); setTurn(turn + 1); }} />
    </div>
  );
}

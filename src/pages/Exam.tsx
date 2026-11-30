import { useState } from 'react';
import { READING, STATIONS } from '../data/examStations';
import type { Question, Station } from '../data/examTypes';
import { mc } from '../data/examTypes';
import { shuffle } from '../lib/exam';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Flashcards, MatchPairs, NumberDrill, Quiz } from '../components/exam/Games';
import QuestionCard from '../components/exam/QuestionCard';
import Dictation from '../components/exam/Dictation';
import Writing from '../components/exam/Writing';
import MyIntro from '../components/exam/MyIntro';

type Stars = Record<string, number>;
const starsFor = (score: number, total: number) => (score / total >= 0.9 ? 3 : score / total >= 0.7 ? 2 : 1);
const Back = () => <a href="#/exam" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-cobalt">← All stations</a>;

const MODES = [['learn', '📖 Learn'], ['cards', '🃏 Flashcards'], ['match', '🧩 Match'], ['quiz', '🎯 Quiz']] as const;

function StationView({ station, onStars }: { station: Station; onStars: (n: number) => void }) {
  const [mode, setMode] = useState<(typeof MODES)[number][0]>('learn');
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Back />
      <h1 className="text-3xl font-semibold">{station.emoji} {station.title}</h1>
      <div role="group" aria-label="Activity" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {MODES.map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className={mode === id ? 'btn-primary' : 'btn-secondary'}>{label}</button>)}
      </div>
      {mode === 'learn' && (
        <>
          {station.lessons.map((lesson) => (
            <section key={lesson.heading} className="card space-y-2">
              <h2 className="text-xl font-semibold">{lesson.heading}</h2>
              {lesson.rows && (
                <dl className="divide-y divide-line">
                  {lesson.rows.map(([fr, en]) => (
                    <div key={fr} className="grid gap-x-4 py-2 sm:grid-cols-2">
                      <dt lang="fr" className="font-serif text-lg">{fr}</dt>
                      <dd className="text-sm text-muted">{en}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {lesson.tip && <p className="rounded-lg border-l-4 border-terra bg-paper p-3 text-sm font-semibold">💡 {lesson.tip}</p>}
            </section>
          ))}
          {(station.id === 'moi' || station.id === 'oral') && <MyIntro />}
          {station.id === 'ecrit' && <Writing />}
          {['ecoute', 'nombres', 'identite', 'alphabet', 'date'].includes(station.id) && <Dictation />}
          <button type="button" className="btn-primary w-full" onClick={() => { setMode('quiz'); window.scrollTo(0, 0); }}>I’m ready: quiz me 🎯</button>
        </>
      )}
      {mode === 'cards' && <Flashcards cards={station.cards} source={station.title} />}
      {mode === 'match' && <MatchPairs cards={station.cards} />}
      {mode === 'quiz' && (
        <>
          <Quiz questions={station.questions} onFinish={(score) => onStars(starsFor(score, station.questions.length))} />
          {station.id === 'nombres' && <NumberDrill />}
        </>
      )}
    </div>
  );
}

/** Two questions from every station plus the reading text, one attempt each, marked out of 20. */
function buildMock(): { reading: Question[]; mixed: Question[] } {
  return {
    mixed: STATIONS.flatMap((s) => shuffle(s.questions).slice(0, 2)),
    reading: shuffle(READING.statements).slice(0, 5).map(([text, answer]) => mc(text, [answer, ...['Vrai', 'Faux', 'On ne sait pas'].filter((x) => x !== answer)])),
  };
}

function MockExam({ onStars }: { onStars: (n: number) => void }) {
  const [paper, setPaper] = useState(buildMock);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const all = [...paper.reading, ...paper.mixed];
  const mark = Math.round((score / all.length) * 200) / 10;
  const next = (right: boolean) => {
    const total = score + (right ? 1 : 0);
    setScore(total);
    setI(i + 1);
    if (i + 1 === all.length) onStars(starsFor(total, all.length));
  };
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Back />
      <h1 className="text-3xl font-semibold">👑 Boss fight: mock exam</h1>
      <p className="text-sm text-muted">A practice paper made for this app, not your teacher’s exam. One try per question.</p>
      {i < all.length ? (
        <>
          <p className="text-sm font-semibold">Question {i + 1} / {all.length}</p>
          {i < paper.reading.length && (
            <div lang="fr" className="card space-y-2 font-serif">{READING.texts.map((t) => <p key={t}>{t}</p>)}</div>
          )}
          <QuestionCard key={`${i}-${all[i].q}`} question={all[i]} onNext={next} />
        </>
      ) : (
        <div className="card space-y-3 text-center">
          <p className="font-serif text-5xl font-bold text-terra-ink">{mark} / 20</p>
          <p role="status">{mark >= 16 ? 'Excellent. Sleep well.' : mark >= 10 ? 'You pass. Replay the stations where you hesitated.' : 'Not yet. Redo the Learn tabs, then try again.'}</p>
          <button type="button" className="btn-primary" onClick={() => { setPaper(buildMock()); setI(0); setScore(0); }}>New mock exam</button>
        </div>
      )}
    </div>
  );
}

export default function Exam({ param }: { param?: string }) {
  const [stars, setStars] = useLocalStorage<Stars>('chaispas.stars', {}, (v) => !!v && typeof v === 'object');
  const award = (id: string, n: number) => setStars((s) => ({ ...s, [id]: Math.max(s[id] ?? 0, n) }));
  const station = STATIONS.find((s) => s.id === param);

  if (station) return <StationView key={station.id} station={station} onStars={(n) => award(station.id, n)} />;
  if (param === 'mock') return <MockExam onStars={(n) => award('mock', n)} />;

  const earned = STATIONS.reduce((sum, s) => sum + (stars[s.id] ?? 0), 0);
  const minutes = STATIONS.reduce((sum, s) => sum + s.minutes, 0);
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="text-3xl font-semibold">A1.1 exam camp</h1>
      <p>{STATIONS.length} stations, then a boss fight. The first three are the three parts of your exam. For each: read <strong>Learn</strong>, then beat the <strong>Quiz</strong>. Flashcards and Match are for the words that won’t stick. About {Math.round(minutes / 60)} hours in total.</p>
      <div className="flex items-center gap-3 font-semibold">
        <progress className="h-3 flex-1 accent-terra" max={STATIONS.length * 3} value={earned} aria-label="Stars earned" />
        ⭐ {earned} / {STATIONS.length * 3}
      </div>
      <p className="card text-sm"><strong>Short on time?</strong> Do 1 to 3 first. Then asking questions, family and the verbs.
        {' '}<a className="font-semibold text-cobalt underline" href="https://wordwall.net/fr/resource/124945677" target="_blank" rel="noreferrer">Name-spelling activity (Wordwall)</a></p>
      <ol className="space-y-3">
        {STATIONS.map((s, i) => (
          <li key={s.id}>
            <a href={`#/exam/${s.id}`} className="card flex items-center gap-4 hover:border-cobalt">
              <span className="text-3xl" aria-hidden>{s.emoji}</span>
              <span className="flex-1">
                <span className="block font-serif text-lg font-semibold text-cobalt">{i + 1}. {s.title}</span>
                <span className="block text-sm text-muted">{s.hook} {s.minutes} min.</span>
              </span>
              <span className="text-sm" aria-label={`${stars[s.id] ?? 0} of 3 stars`}>{'⭐'.repeat(stars[s.id] ?? 0) || '▶'}</span>
            </a>
          </li>
        ))}
      </ol>
      <a href="#/exam/mock" className="btn-primary w-full">👑 Boss fight: mock exam /20 {'⭐'.repeat(stars.mock ?? 0)}</a>
    </div>
  );
}

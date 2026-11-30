import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { numberToFrench } from '../../data/numbers';
import { frenchVoices, speak } from '../../lib/speech';

type Mode = 'numbers' | 'names' | 'dates' | 'phone';
const MODES: [Mode, string][] = [['names', 'Spelled names'], ['dates', 'Dates'], ['numbers', 'Numbers'], ['phone', 'Phone numbers']];
const NAMES = ['Alexandre', 'Isabelle', 'Georges', 'Julien', 'Camille', 'Mathieu', 'Nathalie', 'Yvette', 'Hugues', 'Victoire', 'Benjamin', 'Pauline', 'Jeanne', 'Quentin', 'William'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const LETTERS: Record<string, string> = { a: 'a', b: 'bé', c: 'cé', d: 'dé', e: 'euh', f: 'effe', g: 'gé', h: 'ache', i: 'i', j: 'ji', k: 'ka', l: 'elle', m: 'emme', n: 'enne', o: 'o', p: 'pé', q: 'ku', r: 'erre', s: 'esse', t: 'té', u: 'u', v: 'vé', w: 'double vé', x: 'ixe', y: 'i grec', z: 'zède' };
const rand = (n: number) => Math.floor(Math.random() * n);
const two = (n: number) => String(n).padStart(2, '0');

/** A new item: what is read aloud, and what the learner should type. */
function make(mode: Mode): { spoken: string; answer: string } {
  if (mode === 'names') {
    const name = NAMES[rand(NAMES.length)];
    return { spoken: name.toLowerCase().split('').map((c) => LETTERS[c]).join(', '), answer: name };
  }
  if (mode === 'dates') {
    const day = 1 + rand(28), month = rand(12), year = 1990 + rand(37);
    const yearText = year < 2000 ? `mille neuf cent ${numberToFrench(year - 1900)}` : year === 2000 ? 'deux mille' : `deux mille ${numberToFrench(year - 2000)}`;
    return { spoken: `le ${day === 1 ? 'premier' : numberToFrench(day)} ${MONTHS[month]} ${yearText}`, answer: `${two(day)}/${two(month + 1)}/${year}` };
  }
  if (mode === 'phone') {
    const pairs = [1 + rand(6), rand(100), rand(100), rand(100), rand(100)];
    return { spoken: pairs.map((n) => (n < 10 ? `zéro ${numberToFrench(n)}` : numberToFrench(n))).join(', '), answer: pairs.map(two).join(' ') };
  }
  const n = rand(100);
  return { spoken: numberToFrench(n), answer: String(n) };
}

export default function Dictation() {
  const [ready, setReady] = useState(() => frenchVoices().length > 0);
  const [mode, setMode] = useState<Mode>('names');
  const [item, setItem] = useState(() => make('names'));
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  useEffect(() => {
    const synth = window.speechSynthesis;
    const update = () => setReady(frenchVoices().length > 0);
    synth?.addEventListener?.('voiceschanged', update);
    update();
    return () => synth?.removeEventListener?.('voiceschanged', update);
  }, []);

  const fresh = (next: Mode) => { setMode(next); setItem(make(next)); setText(''); setResult(''); };
  const clean = (s: string) => (mode === 'names' ? s.trim().toLowerCase() : s.replace(/\D/g, ''));

  if (!ready) return <p className="card text-sm">🎧 Listening game: this browser has no French voice. Open this page on your phone, or install a French voice.</p>;
  return (
    <form className="card space-y-3" onSubmit={(e) => { e.preventDefault(); setResult(clean(text) === clean(item.answer) ? '✅ Bravo !' : `❌ It was ${item.answer}`); }}>
      <h2 className="text-xl font-semibold">🎧 Listening game</h2>
      <div className="flex flex-wrap gap-2">{MODES.map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} className={mode === id ? 'btn-primary' : 'btn-secondary'} onClick={() => fresh(id)}>{label}</button>)}</div>
      <button type="button" className="btn-secondary w-full" onClick={() => speak(item.spoken, 0.75)}><Volume2 size={18} aria-hidden /> Play</button>
      <input value={text} onChange={(e) => setText(e.target.value)} aria-label="What you heard" autoComplete="off" spellCheck={false} placeholder={mode === 'dates' ? 'dd/mm/yyyy' : mode === 'names' ? 'the name' : 'digits'} className="min-h-[44px] w-full rounded-lg border-2 border-cobalt px-3 text-lg" />
      <p role="status" className="font-semibold">{result}</p>
      <div className="flex gap-2">
        <button type="submit" className="btn-primary" disabled={!text}>Check</button>
        <button type="button" className="btn-secondary" onClick={() => fresh(mode)}>Next</button>
      </div>
    </form>
  );
}

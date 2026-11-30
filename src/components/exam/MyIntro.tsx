import { useLocalStorage } from '../../hooks/useLocalStorage';
import { numberToFrench } from '../../data/numbers';
import { frenchVoices, speak } from '../../lib/speech';

const FIELDS: [string, string][] = [
  ['name', 'First name'], ['nationality', 'Nationality (French, e.g. pakistanais)'], ['city', 'City'], ['age', 'Age (number)'],
  ['languages', 'Languages (e.g. ourdou et anglais)'], ['job', 'Job (e.g. étudiant)'], ['status', 'célibataire / marié / mariée'],
  ['likes', 'You like… (e.g. le cinéma, voyager)'], ['dislikes', 'You hate… (e.g. le métro)'], ['family', 'Family (e.g. un frère et une sœur)'],
];

/** Builds the learner's own "Présentez-vous" text. Stays in this browser only. */
export default function MyIntro() {
  const [data, setData] = useLocalStorage<Record<string, string>>('chaispas.intro', {}, (v) => !!v && typeof v === 'object');
  const v = (key: string) => (data[key] ?? '').trim();
  const age = Number(v('age'));
  const ageText = Number.isInteger(age) && age > 0 && age <= 100 ? numberToFrench(age) : v('age');
  const text = [
    v('name') && `Bonjour, je m’appelle ${v('name')}.`,
    v('nationality') && `Je suis ${v('nationality')}.`,
    v('city') && `J’habite à ${v('city')}.`,
    v('age') && `J’ai ${ageText} ans.`,
    v('languages') && `Je parle ${v('languages')}.`,
    v('job') && `Je suis ${v('job')}.`,
    v('status') && `Je suis ${v('status')}.`,
    v('family') && `J’ai ${v('family')}.`,
    v('likes') && `J’aime ${v('likes')}.`,
    v('dislikes') && `Je déteste ${v('dislikes')}.`,
  ].filter(Boolean).join(' ');
  return (
    <div className="card space-y-4">
      <h3 className="text-xl font-semibold">Present yourself</h3>
      <p className="text-sm text-muted">Fill in the boxes, then say your text aloud three times without looking. It is saved only in this browser.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {FIELDS.map(([key, label]) => (
          <label key={key} className="text-sm font-semibold">
            {label}
            <input value={data[key] ?? ''} onChange={(e) => setData({ ...data, [key]: e.target.value })} className="mt-1 block min-h-[44px] w-full rounded-lg border border-line px-3 font-normal" />
          </label>
        ))}
      </div>
      {text && (
        <>
          <p lang="fr" className="rounded-lg border-l-4 border-terra bg-paper p-4 font-serif text-lg leading-relaxed">{text}</p>
          {frenchVoices().length > 0 && <button type="button" className="btn-secondary" onClick={() => speak(text)}>🔊 Hear it</button>}
        </>
      )}
    </div>
  );
}

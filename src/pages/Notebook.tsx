import { useState } from 'react';
import { Trash2, Volume2 } from 'lucide-react';
import type { SavedWord } from '../types/lesson';
import { useNotebook } from '../hooks/useNotebook';
import { useI18n } from '../i18n';
import { speak } from '../lib/speech';

function Back({ word }: { word: SavedWord }) {
  const { t, tx, lang } = useI18n();
  return (
    <>
      <span className="block font-semibold">{word.meaning ? tx(word.meaning) : t('noGloss')}</span>
      <span lang="fr" className="mt-2 block font-serif italic">« {word.context} »</span>
      {lang === 'en' && word.contextEn && <span className="mt-1 block text-sm text-muted">{word.contextEn}</span>}
      <span className="mt-2 block text-xs text-muted">{word.source}</span>
    </>
  );
}

function SelfTest({ ids }: { ids: string[] }) {
  const { t } = useI18n();
  const { words, setKnown } = useNotebook();
  const [queue, setQueue] = useState(ids);
  const [flipped, setFlipped] = useState(false);
  const word = words.find((w) => w.id === queue[0]);

  if (!word) {
    return (
      <div className="card space-y-3">
        <p role="status">{t('sessionDone')}</p>
        <button type="button" className="btn-primary" onClick={() => { setQueue(ids); setFlipped(false); }}>{t('restart')}</button>
      </div>
    );
  }
  const answer = (known: boolean) => {
    setKnown(word.id, known);
    setFlipped(false);
    setQueue((q) => q.slice(1));
  };
  return (
    <div className="mx-auto max-w-md space-y-3">
      <p className="text-sm text-muted">{queue.length} {t('toReview')}</p>
      <button type="button" className="card block min-h-[220px] w-full text-center" onClick={() => setFlipped(!flipped)} aria-label={`${t('flip')} : ${word.fr}`}>
        <span aria-live="polite" className="block">
          {flipped ? <Back word={word} /> : <span lang="fr" className="font-serif text-3xl font-semibold text-cobalt">{word.fr}</span>}
        </span>
      </button>
      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="btn-secondary" onClick={() => answer(false)}>{t('again')}</button>
          <button type="button" className="btn bg-sage text-white" onClick={() => answer(true)}>{t('knew')}</button>
        </div>
      ) : (
        <button type="button" className="btn-primary w-full" onClick={() => setFlipped(true)}>{t('flip')}</button>
      )}
    </div>
  );
}

export default function Notebook() {
  const { t } = useI18n();
  const { words, remove } = useNotebook();
  const [testing, setTesting] = useState(false);
  // Words not yet known come first in the self-test.
  const order = [...words].sort((a, b) => Number(a.known) - Number(b.known)).map((w) => w.id);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">{t('notebook')}</h1>
        {words.length > 0 && <button type="button" className="btn-primary" onClick={() => setTesting(!testing)}>{testing ? t('allWords') : t('selfTest')}</button>}
      </div>
      {words.length === 0 ? (
        <p className="card">{t('emptyNotebook')}</p>
      ) : testing ? (
        <SelfTest ids={order} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {words.map((w) => (
            <li key={w.id} className="card space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h2 lang="fr" className="text-2xl font-semibold">{w.fr}</h2>
                <div className="flex gap-1">
                  <button type="button" className="btn-secondary w-11 px-0" onClick={() => speak(w.fr)} aria-label={`${t('hear')} : ${w.fr}`}><Volume2 size={18} aria-hidden /></button>
                  <button type="button" className="btn-secondary w-11 px-0" onClick={() => remove(w.id)} aria-label={`${t('unsave')} : ${w.fr}`}><Trash2 size={18} aria-hidden /></button>
                </div>
              </div>
              <p className="flex gap-2">
                {w.ipa && <span className="text-muted">{w.ipa}</span>}
                {w.register && <span className="chip">{w.register}</span>}
                {w.known && <span className="text-sm font-semibold text-sage">{t('known')}</span>}
              </p>
              <p><Back word={w} /></p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Volume2, X } from 'lucide-react';
import type { Level } from '../types/lesson';
import { PLACEMENT_BANK } from '../data/placement';
import { LEVELS } from '../data/lessons';
import { nextQuestion, recommendLevel, TEST_LENGTH } from '../lib/placement';
import type { Answered } from '../lib/placement';
import { useI18n } from '../i18n';
import { optionOrder } from '../lib/text';
import { frenchVoices, speak, stopSpeaking } from '../lib/speech';

interface Props {
  onClose: () => void;
  onResult: (level: Level) => void;
}

export default function PlacementModal({ onClose, onResult }: Props) {
  const { t, lang } = useI18n();
  const [history, setHistory] = useState<Answered[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const question = nextQuestion(PLACEMENT_BANK, history);
  const level = question ? null : recommendLevel(history);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    return () => {
      stopSpeaking();
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, []);

  // Move focus to the dialog on each new screen so keyboard users start at the top.
  useEffect(() => dialog.current?.focus(), [history.length]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key !== 'Tab' || !dialog.current) return;
    const items = dialog.current.querySelectorAll<HTMLElement>('button:not(:disabled), input');
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  };

  const submit = (correct: boolean) => {
    if (!question) return;
    stopSpeaking();
    const next = [...history, { question, correct }];
    setHistory(next);
    setChoice(null);
    setShowText(false);
    if (next.length >= TEST_LENGTH) onResult(recommendLevel(next));
  };

  const textVisible = question && (question.skill === 'reading' || showText || frenchVoices().length === 0);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-cobalt/50 sm:items-center sm:p-4">
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="placement-title" tabIndex={-1} onKeyDown={onKeyDown} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 sm:rounded-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id="placement-title" className="text-2xl font-semibold">{t('testTitle')}</h2>
          <button type="button" className="btn-secondary w-11 px-0" onClick={onClose} aria-label={t('close')}><X size={18} aria-hidden /></button>
        </div>

        {question ? (
          <div className="mt-3 space-y-4">
            {history.length === 0 && <p className="text-sm text-muted">{t('testIntro')}</p>}
            <div>
              <p className="text-sm font-semibold">{t('question')} {history.length + 1} / {TEST_LENGTH} <span className="chip ml-2">{t(question.skill)}</span></p>
              <progress className="mt-1 h-2 w-full accent-terra" max={TEST_LENGTH} value={history.length} aria-label={t('question')} />
            </div>
            {question.skill === 'listening' && (
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn-primary" onClick={() => speak(question.stimulus)}><Volume2 size={18} aria-hidden /> {t('playAudio')}</button>
                {!textVisible && <button type="button" className="btn text-cobalt underline" onClick={() => setShowText(true)}>{t('showText')}</button>}
              </div>
            )}
            {textVisible && <blockquote lang="fr" className="border-l-4 border-terra pl-3 font-serif text-lg">{question.stimulus}</blockquote>}
            <fieldset className="space-y-2">
              <legend className="mb-2 font-semibold">{lang === 'fr' ? question.question : question.questionEn}</legend>
              {optionOrder(question.id, question.options.length).map((i) => {
                const o = question.options[i];
                return (
                <label key={o} className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3 ${choice === i ? 'border-cobalt bg-cobalt/5' : 'border-line'}`}>
                  <input type="radio" name={question.id} checked={choice === i} onChange={() => setChoice(i)} className="accent-cobalt" />
                  <span lang="fr">{o}</span>
                </label>
                );
              })}
            </fieldset>
            <div className="flex flex-wrap justify-between gap-2">
              <button type="button" className="btn-secondary" onClick={() => submit(false)}>{t('dontKnow')}</button>
              <button type="button" className="btn-primary" disabled={choice === null} onClick={() => submit(choice === question.answer)}>{t('validate')}</button>
            </div>
          </div>
        ) : (
          level && (
            <div className="mt-4 space-y-4">
              <p>{t('result')}</p>
              <p className="font-serif text-5xl font-bold text-terra-ink">{level} <span className="text-2xl text-cobalt">{LEVELS.find((l) => l.id === level)?.name}</span></p>
              <p className="text-sm text-muted">{t('allOpen')}</p>
              <button type="button" className="btn-primary w-full" onClick={onClose}>{t('goPath')}</button>
            </div>
          )
        )}
      </div>
    </div>
  );
}

import { Check, RotateCcw, X } from 'lucide-react';
import type { Question } from '../types/lesson';
import { useI18n } from '../i18n';
import { optionOrder } from '../lib/text';

interface Props {
  questions: Question[];
  answers: Record<string, number>;
  onAnswer: (questionId: string, option: number) => void;
  onReplay: (lineId: string) => void;
}

export default function Comprehension({ questions, answers, onAnswer, onReplay }: Props) {
  const { t, tx } = useI18n();
  return (
    <section className="card space-y-6">
      <h3 className="text-lg font-semibold">{t('compTitle')}</h3>
      {questions.map((q) => {
        const chosen = answers[q.id];
        const correct = chosen === q.answer;
        return (
          <fieldset key={q.id} className="space-y-2">
            <legend className="mb-2 font-semibold">
              <span className="chip mr-2">{t(q.kind)}</span>
              {tx(q.prompt)}
            </legend>
            {optionOrder(q.prompt.fr, q.options.length).map((i) => {
              const option = q.options[i];
              const selected = chosen === i;
              const tone = !selected ? 'border-line hover:border-cobalt' : correct ? 'border-sage bg-sage/10' : 'border-terra bg-terra/10';
              return (
                <button key={option} type="button" aria-pressed={selected} onClick={() => onAnswer(q.id, i)} className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2 text-left ${tone}`}>
                  <span lang="fr">{option}</span>
                  {selected && (correct ? <Check size={18} className="text-sage" aria-hidden /> : <X size={18} className="text-terra-ink" aria-hidden />)}
                </button>
              );
            })}
            <div role="status" className="text-sm">
              {chosen !== undefined && (
                <p className={correct ? 'text-sage' : 'text-terra-ink'}>
                  {correct ? `${t('right')} ${tx(q.explanation)}` : t('wrong')}
                </p>
              )}
            </div>
            <button type="button" className="btn-secondary" onClick={() => onReplay(q.lineId)}>
              <RotateCcw size={16} aria-hidden /> {t('replay')}
            </button>
          </fieldset>
        );
      })}
    </section>
  );
}

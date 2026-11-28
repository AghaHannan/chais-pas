import { useState } from 'react';
import type { Blank, Unit } from '../types/lesson';
import { useI18n } from '../i18n';
import { checkBlank } from '../lib/text';

function BlankRow({ blank }: { blank: Blank }) {
  const { t, tx } = useI18n();
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);
  const result = checked ? checkBlank(value, blank.answers) : null;
  return (
    <form className="space-y-1" onSubmit={(e) => { e.preventDefault(); if (value.trim()) setChecked(true); }}>
      <label className="block leading-loose">
        <span lang="fr">{blank.before} </span>
        <input
          value={value}
          onChange={(e) => { setValue(e.target.value); setChecked(false); }}
          aria-label={tx(blank.hint)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className={`w-36 border-b-2 bg-paper px-2 text-center font-semibold ${result === 'correct' ? 'border-sage text-sage' : result ? 'border-terra' : 'border-cobalt'}`}
        />
        <span lang="fr"> {blank.after}</span>
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs text-muted">{tx(blank.hint)}</span>
        <button type="submit" className="btn-secondary" disabled={!value.trim()}>{t('check')}</button>
        <span role="status" className={`text-sm ${result === 'correct' ? 'text-sage' : 'text-terra-ink'}`}>
          {result === 'correct' && t('right')}
          {result === 'accent' && `${t('accentWarn')} ${blank.answers[0]}`}
          {result === 'wrong' && `${t('answerIs')} ${blank.answers[0]}`}
        </span>
      </div>
    </form>
  );
}

export default function WritingExercise({ unit }: { unit: Unit }) {
  const { t, tx } = useI18n();
  const [text, setText] = useState('');
  const [show, setShow] = useState(false);
  const count = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <section className="card space-y-5">
      <h3 className="text-lg font-semibold">{t('writingTitle')}</h3>
      <div className="space-y-4">
        <h4 className="font-semibold">{t('gaps')}</h4>
        {unit.blanks.map((b) => <BlankRow key={b.id} blank={b} />)}
      </div>
      <div className="space-y-2 border-t border-line pt-4">
        <label htmlFor="writing" className="block font-semibold">{tx(unit.writing.prompt)}</label>
        <textarea id="writing" lang="fr" rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder={t('yourText')} className="w-full rounded-lg border border-line p-3 font-serif" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-muted">{count} {t('words')}</span>
          <button type="button" className="btn-primary" disabled={count < 3} onClick={() => setShow(true)}>{t('showModel')}</button>
        </div>
        {show && (
          <div className="space-y-3 rounded-lg border border-sage bg-sage/5 p-4">
            <h4 className="font-semibold text-sage">{t('model')}</h4>
            <p lang="fr" className="font-serif leading-relaxed">{unit.writing.model}</p>
            <fieldset>
              <legend className="font-semibold">{t('selfCheck')}</legend>
              {unit.writing.checklist.map((c) => (
                <label key={c.fr} className="flex min-h-[36px] items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 accent-sage" /> {tx(c)}
                </label>
              ))}
            </fieldset>
          </div>
        )}
      </div>
    </section>
  );
}

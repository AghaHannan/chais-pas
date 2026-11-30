import { CheckCircle2 } from 'lucide-react';
import type { Progress } from '../types/lesson';
import { LEVELS, UNITS } from '../data/lessons';
import { clipDuration, formatTime } from '../data/buildClip';
import { useI18n } from '../i18n';

export default function Curriculum({ progress, onTest }: { progress: Progress; onTest: () => void }) {
  const { t, tx } = useI18n();
  const done = UNITS.filter((u) => progress.completed.includes(u.id)).length;
  return (
    <div className="space-y-10">
      <section className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">{t('heroTitle')}</h1>
        <p className="text-lg text-muted">{t('heroText')}</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className={progress.placement ? 'btn-secondary' : 'btn-primary'} onClick={onTest}>
            {progress.placement ? t('retakeTest') : t('takeTest')}
          </button>
          <span className="text-sm">
            {progress.placement && <strong className="text-terra-ink">{t('yourLevel')} : {progress.placement}. </strong>}
            {t('allOpen')}
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted">
          <progress className="h-2 w-40 accent-terra" max={UNITS.length} value={done} aria-label={t('unitsDone')} />
          {done} / {UNITS.length} {t('unitsDone')}
        </div>
      </section>

      <a href="#/exam" className="card flex items-center gap-4 !border-terra">
        <span className="text-3xl" aria-hidden>🎓</span>
        <span>
          <span className="block font-serif text-xl font-semibold text-cobalt">A1.1 exam camp</span>
          <span className="block text-sm text-muted">Games, flashcards and a mock exam for beginners.</span>
        </span>
      </a>

      {/* A vertical route, like a line map: one stop per CEFR level. */}
      <ol className="ml-4 border-l-4 border-cobalt">
        {LEVELS.map((level) => (
          <li key={level.id} className="relative pb-10 pl-8 last:pb-0">
            <span className={`absolute -left-[22px] flex h-10 w-10 items-center justify-center rounded-full border-4 border-cobalt text-sm font-extrabold ${progress.placement === level.id ? 'bg-terra text-white' : 'bg-white text-cobalt'}`} aria-hidden>
              {level.id}
            </span>
            <h2 className="text-2xl font-semibold">{level.id} · {level.name}</h2>
            <p className="mb-3 text-muted">{tx(level.canDo)}</p>
            {progress.placement === level.id && <p className="mb-2 text-sm font-semibold text-terra-ink">{t('recommended')}</p>}
            {UNITS.filter((u) => u.clip.level === level.id).map((unit) => {
              const complete = progress.completed.includes(unit.id);
              return (
                <article key={unit.id} className={`card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${progress.placement === level.id ? '!border-terra' : ''}`}>
                  <div>
                    <h3 lang="fr" className="text-xl font-semibold">{unit.clip.title}</h3>
                    <p className="text-sm">{tx(unit.goal)}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="chip">{t('unit')} {unit.number}</span>
                      <span className="chip">{unit.clip.theme}</span>
                      <span className="chip">{formatTime(clipDuration(unit.clip))}</span>
                      {complete && <span className="inline-flex items-center gap-1 text-sm font-semibold text-sage"><CheckCircle2 size={16} aria-hidden /> {t('done')}</span>}
                    </p>
                  </div>
                  <a href={`#/unit/${unit.id}`} className={complete ? 'btn-secondary' : 'btn-primary'}>{complete ? t('review') : t('start')}</a>
                </article>
              );
            })}
          </li>
        ))}
      </ol>
    </div>
  );
}

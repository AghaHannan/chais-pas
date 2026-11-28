import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Target } from 'lucide-react';
import type { Progress, Unit } from '../types/lesson';
import { useDialoguePlayer } from '../hooks/useDialoguePlayer';
import { useI18n } from '../i18n';
import { stopSpeaking } from '../lib/speech';
import MediaPlayer from '../components/MediaPlayer';
import VocabCard from '../components/VocabCard';
import Comprehension from '../components/Comprehension';
import RegisterSpotlight from '../components/RegisterSpotlight';
import SpeakingExercise from '../components/SpeakingExercise';
import WritingExercise from '../components/WritingExercise';

interface Props {
  unit: Unit;
  progress: Progress;
  onComplete: (id: string) => void;
  onMission: (id: string) => void;
}

const STEPS = ['step1', 'step2', 'step3', 'step4'] as const;

export default function UnitView({ unit, progress, onComplete, onMission }: Props) {
  const { t, tx } = useI18n();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const player = useDialoguePlayer(unit.clip);
  const [excerpt, setExcerpt] = useState<number | null>(null);

  const allRight = unit.questions.every((q) => answers[q.id] === q.answer);
  const completed = progress.completed.includes(unit.id);
  const missionDone = progress.missions.includes(unit.id);

  const goTo = (next: number) => {
    player.pause();
    stopSpeaking();
    setExcerpt(null);
    setStep(next);
    window.scrollTo(0, 0);
  };

  // "Revoir l'extrait" plays one line from its timestamp, then stops.
  const replay = (lineId: string) => {
    const index = unit.clip.lines.findIndex((l) => l.id === lineId);
    if (index < 0) return;
    setExcerpt(index);
    player.playLine(index);
  };

  const line = excerpt !== null ? unit.clip.lines[excerpt] : null;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <a href="#/parcours" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-cobalt"><ArrowLeft size={16} aria-hidden /> {t('back')}</a>
      <div>
        <h1 lang="fr" className="text-3xl font-semibold">{unit.clip.title}</h1>
        <p className="text-muted">{unit.clip.level}. {tx(unit.goal)}</p>
      </div>

      <nav>
        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((key, i) => (
            <li key={key}>
              <button type="button" onClick={() => goTo(i)} aria-current={step === i ? 'step' : undefined} className={`h-full w-full border-t-4 pt-2 text-left text-xs font-semibold sm:text-sm ${step === i ? 'border-terra text-cobalt' : i < step ? 'border-cobalt text-cobalt' : 'border-line text-muted'}`}>
                {i + 1}. {t(key)}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {step === 0 && (
        <>
          <p>{t('vocabIntro')}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {unit.vocab.map((v) => <VocabCard key={v.id} item={v} source={unit.clip.title} />)}
          </div>
        </>
      )}

      {step === 1 && <MediaPlayer clip={unit.clip} player={player} />}

      {step === 2 && (
        <div className="space-y-5">
          <Comprehension questions={unit.questions} answers={answers} onAnswer={(id, option) => setAnswers((a) => ({ ...a, [id]: option }))} onReplay={replay} />
          <RegisterSpotlight items={unit.spotlight} />
          <SpeakingExercise items={unit.speaking} />
          <WritingExercise unit={unit} />
        </div>
      )}

      {step === 3 && (
        <section className="card space-y-4">
          <Target size={32} className="text-terra" aria-hidden />
          <h2 className="text-2xl font-semibold">{tx(unit.mission.title)}</h2>
          <p>{tx(unit.mission.detail)}</p>
          <div>
            <p className="text-sm font-semibold text-muted">{t('phraseToUse')}</p>
            <blockquote lang="fr" className="border-l-4 border-terra pl-3 font-serif text-xl">{unit.mission.phrase}</blockquote>
          </div>
          <button type="button" aria-pressed={missionDone} className={missionDone ? 'btn bg-sage text-white' : 'btn-secondary'} onClick={() => onMission(unit.id)}>
            <CheckCircle2 size={18} aria-hidden /> {missionDone ? t('missionDone') : t('markMission')}
          </button>
          <div className="border-t border-line pt-4">
            <button type="button" className="btn-primary" disabled={completed || !allRight} onClick={() => onComplete(unit.id)}>
              {completed ? t('finished') : t('finish')}
            </button>
            {!completed && !allRight && <p className="mt-2 text-sm text-muted">{t('finishHint')}</p>}
          </div>
        </section>
      )}

      {/* Keeps the excerpt being replayed visible while answering. */}
      {step === 2 && line && player.playing && (
        <div role="status" className="sticky bottom-3 flex items-center gap-3 rounded-xl bg-cobalt p-4 text-white">
          <p lang="fr" className="flex-1 font-serif">{line.fr}</p>
          <button type="button" className="btn-secondary" onClick={() => { player.pause(); setExcerpt(null); }}>{t('stop')}</button>
        </div>
      )}

      <div className="flex justify-between gap-3">
        <button type="button" className="btn-secondary" disabled={step === 0} onClick={() => goTo(step - 1)}>{t('previous')}</button>
        <button type="button" className="btn-primary" disabled={step === 3} onClick={() => goTo(step + 1)}>{t('next')}</button>
      </div>
    </div>
  );
}

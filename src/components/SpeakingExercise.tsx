import { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import type { L10n } from '../types/lesson';
import { useI18n } from '../i18n';
import type { Key } from '../i18n';
import { getRecognitionCtor, speak, stopSpeaking } from '../lib/speech';
import type { Recognition } from '../lib/speech';
import { compareSpeech } from '../lib/text';

const MAX_SECONDS = 15;

function PhrasePractice({ phrase, tip }: { phrase: string; tip: L10n }) {
  const { t, tx } = useI18n();
  const Ctor = getRecognitionCtor();
  const [selfMode, setSelfMode] = useState(!Ctor);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [heard, setHeard] = useState('');
  const [error, setError] = useState<Key | null>(null);
  const [rating, setRating] = useState<Key | null>(null);
  const recognition = useRef<Recognition | null>(null);

  const stop = useCallback(() => {
    recognition.current?.stop();
    setRecording(false);
  }, []);

  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  useEffect(() => {
    if (seconds >= MAX_SECONDS) stop();
  }, [seconds, stop]);

  useEffect(() => () => recognition.current?.abort(), []);

  const start = () => {
    stopSpeaking();
    setHeard('');
    setError(null);
    setRating(null);
    setSeconds(0);
    if (selfMode || !Ctor) {
      setRecording(true);
      return;
    }
    recognition.current?.abort();
    const r = new Ctor();
    r.lang = 'fr-FR';
    r.interimResults = true;
    r.continuous = false;
    r.maxAlternatives = 1;
    r.onresult = (event) => setHeard(Array.from(event.results, (res) => res[0].transcript).join(' '));
    r.onerror = (event) => {
      if (event.error === 'aborted') return;
      if (event.error === 'not-allowed') setError('micDenied');
      else if (event.error === 'no-speech') setError('noSpeech');
      else {
        setError('asrFail');
        setSelfMode(true);
      }
    };
    r.onend = () => setRecording(false);
    recognition.current = r;
    try {
      r.start();
      setRecording(true);
    } catch {
      setError('asrFail');
      setSelfMode(true);
    }
  };

  const result = !selfMode && heard && !recording ? compareSpeech(phrase, heard) : null;

  return (
    <div className="space-y-3 border-t border-line pt-4">
      <p lang="fr" className="font-serif text-xl">« {phrase} »</p>
      <p className="text-sm text-muted">{tx(tip)}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn-secondary" onClick={() => speak(phrase)} disabled={recording}>
          <Volume2 size={18} aria-hidden /> {t('hear')}
        </button>
        <button type="button" className="btn-primary" onClick={recording ? stop : start}>
          {recording ? <Square size={16} aria-hidden /> : <Mic size={18} aria-hidden />}
          {recording ? t('stop') : t('record')}
        </button>
        {Ctor && (
          <button type="button" className="btn text-cobalt underline" onClick={() => { recognition.current?.abort(); setRecording(false); setError(null); setSelfMode(!selfMode); }}>
            {selfMode ? t('useMic') : t('useSelf')}
          </button>
        )}
      </div>
      {recording && (
        <div className="flex items-center gap-3 text-sm font-semibold text-terra-ink">
          <span className="h-3 w-3 animate-pulse rounded-full bg-terra" aria-hidden />
          <span role="status">{t('recording')}</span>
          <span className="tabular-nums">{seconds}s / {MAX_SECONDS}s</span>
          <progress className="h-2 flex-1 accent-terra" max={MAX_SECONDS} value={seconds} aria-label={t('recording')} />
        </div>
      )}
      <div role="status" className="space-y-2">
        {error && <p className="text-sm text-terra-ink">{t(error)}</p>}
        {heard && !selfMode && <p className="text-sm">{t('heard')} : <em lang="fr">{heard}</em></p>}
        {result && (
          <>
            <p className={`font-semibold ${result.score >= 80 ? 'text-sage' : 'text-terra-ink'}`}>{t('accuracy')} : {result.score} %</p>
            <p lang="fr" className="flex flex-wrap gap-1">
              {result.words.map((w, i) => (
                <span key={i} className={`rounded px-1.5 ${w.ok ? 'bg-sage/10 text-sage' : 'bg-terra/10 text-terra-ink line-through'}`}>{w.word}</span>
              ))}
            </p>
          </>
        )}
      </div>
      {selfMode && (
        <div className="space-y-2">
          <p className="text-sm text-muted">{t('selfMode')} : {t('selfHelp')}</p>
          {seconds > 0 && !recording && (
            <div className="flex flex-wrap gap-2">
              {(['rateGood', 'rateOk', 'rateRetry'] as const).map((key) => (
                <button key={key} type="button" aria-pressed={rating === key} onClick={() => setRating(key)} className={rating === key ? 'btn bg-sage text-white' : 'btn-secondary'}>
                  {t(key)}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SpeakingExercise({ items }: { items: { phrase: string; tip: L10n }[] }) {
  const { t } = useI18n();
  return (
    <section className="card space-y-4">
      <div>
        <h3 className="text-lg font-semibold">{t('speaking')}</h3>
        <p className="text-sm text-muted">{t('speakingHelp')}</p>
      </div>
      {items.map((item) => <PhrasePractice key={item.phrase} {...item} />)}
      {getRecognitionCtor() && <p className="text-xs text-muted">{t('asrNote')}</p>}
    </section>
  );
}

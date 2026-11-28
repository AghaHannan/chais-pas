import { useMemo, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Captions, CaptionsOff, Pause, Play, RotateCcw, Star } from 'lucide-react';
import type { Clip, TranscriptLine } from '../types/lesson';
import { formatTime } from '../data/buildClip';
import type { DialoguePlayer } from '../hooks/useDialoguePlayer';
import { useNotebook } from '../hooks/useNotebook';
import { useI18n } from '../i18n';
import { normalize } from '../lib/text';

const BARS = 56;

function Waveform({ clip, player }: { clip: Clip; player: DialoguePlayer }) {
  const heights = useMemo(
    () => Array.from({ length: BARS }, (_, i) => 22 + Math.abs(Math.sin(i * 1.7 + clip.id.length) * Math.cos(i * 0.45)) * 78),
    [clip.id],
  );
  const { t } = useI18n();
  const progress = player.duration ? player.time / player.duration : 0;
  return (
    <div className="relative h-20">
      <div className="flex h-full items-center gap-[2px]" aria-hidden="true">
        {heights.map((h, i) => {
          const passed = i / BARS < progress;
          return (
            <span
              key={i}
              className={`flex-1 rounded-full ${passed ? 'bg-terra' : 'bg-terra/25'} ${player.playing && passed ? 'wave-live' : ''}`}
              style={{ height: `${h}%`, animationDelay: `${(i % 7) * 90}ms` }}
            />
          );
        })}
      </div>
      {/* An invisible range input gives the waveform mouse, touch and keyboard seeking. */}
      <input
        type="range"
        min={0}
        max={player.duration}
        step={0.5}
        value={player.time}
        onChange={(e) => player.seek(Number(e.target.value))}
        aria-label={t('timeline')}
        aria-valuetext={`${formatTime(player.time)} / ${formatTime(player.duration)}`}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:opacity-30"
      />
    </div>
  );
}

function WordPicker({ clip, line }: { clip: Clip; line: TranscriptLine }) {
  const notebook = useNotebook();
  return (
    <span className="flex flex-wrap gap-1.5">
      {line.fr.split(' ').map((token, i) => {
        // Keep elisions together but drop surrounding punctuation.
        const word = token.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
        if (!word) return null;
        const id = `w:${normalize(word)}`;
        const saved = notebook.has(id);
        return (
          <button
            key={i}
            type="button"
            aria-pressed={saved}
            onClick={() => notebook.toggle({ id, fr: word, context: line.fr, contextEn: line.en, source: clip.title })}
            className={`min-h-[36px] rounded-md border px-2 font-serif ${saved ? 'border-terra bg-terra/10 text-terra-ink' : 'border-line bg-white'}`}
          >
            {word}
          </button>
        );
      })}
    </span>
  );
}

export default function MediaPlayer({ clip, player }: { clip: Clip; player: DialoguePlayer }) {
  const { t, lang } = useI18n();
  const [subtitles, setSubtitles] = useState(true);
  const [picking, setPicking] = useState<string | null>(null);
  const speakerName = (id: string) => clip.speakers.find((s) => s.id === id)?.name ?? '';
  const current = clip.lines[player.activeIndex];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement).tagName;
    if (e.key === 'k' || (e.key === ' ' && tag !== 'BUTTON')) {
      e.preventDefault();
      if (player.playing) player.pause();
      else player.play();
    }
    if (e.key === 'j') player.seek(player.time - 5);
  };

  return (
    <div className="space-y-4">
      <div className="card space-y-4" onKeyDown={onKeyDown}>
        <div className="flex flex-wrap gap-2" aria-live="off">
          {clip.speakers.map((s) => (
            <span
              key={s.id}
              className={`rounded-full border px-3 py-1 text-sm font-semibold ${player.playing && current.speakerId === s.id ? 'border-cobalt bg-cobalt text-white' : 'border-line text-muted'}`}
            >
              {s.name}
            </span>
          ))}
        </div>
        <Waveform clip={clip} player={player} />
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary w-28" onClick={player.playing ? player.pause : player.play}>
            {player.playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
            {player.playing ? t('pause') : t('play')}
          </button>
          <button type="button" className="btn-secondary" onClick={() => player.seek(player.time - 5)} aria-label={t('rewind')}>
            <RotateCcw size={16} aria-hidden /> -5s
          </button>
          <span className="text-sm tabular-nums text-muted">
            {formatTime(player.time)} / {formatTime(player.duration)}
          </span>
          <div role="group" aria-label={t('speed')} className="flex overflow-hidden rounded-lg border border-line">
            {[0.75, 1, 1.25].map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={player.rate === r}
                onClick={() => player.setRate(r)}
                className={`min-h-[44px] px-3 text-sm font-semibold ${player.rate === r ? 'bg-cobalt text-white' : 'bg-white text-cobalt'}`}
              >
                {r === 1 ? '1.0' : r}x
              </button>
            ))}
          </div>
          <button type="button" className="btn-secondary" aria-pressed={subtitles} onClick={() => setSubtitles(!subtitles)}>
            {subtitles ? <Captions size={18} aria-hidden /> : <CaptionsOff size={18} aria-hidden />}
            {subtitles ? t('subsOn') : t('subsOff')}
          </button>
        </div>
        <p className="text-sm text-muted">{player.hasVoice ? t('synthetic') : t('noVoice')}</p>
      </div>

      <section className="card" aria-label={t('transcript')}>
        <h3 className="text-lg font-semibold">{t('transcript')}</h3>
        <p className="mb-3 text-sm text-muted">{t('transcriptHelp')}</p>
        <ol className="divide-y divide-line">
          {clip.lines.map((line, i) => {
            const active = i === player.activeIndex && (player.playing || player.time > 0);
            return (
              <li key={line.id} className={`border-l-4 py-1 pl-3 ${active ? 'border-terra bg-terra/5' : 'border-transparent'}`}>
                <div className="flex items-start gap-2">
                  <button type="button" onClick={() => player.seek(line.start, true)} aria-current={active} className="flex-1 py-2 text-left">
                    <span className="block text-xs font-semibold text-muted">
                      <span className="tabular-nums">{formatTime(line.start)}</span> {speakerName(line.speakerId)}
                    </span>
                    {subtitles ? (
                      <>
                        <span lang="fr" className="block font-serif text-lg leading-relaxed">{line.fr}</span>
                        {lang === 'en' && <span lang="en" className="block text-sm text-muted">{line.en}</span>}
                      </>
                    ) : (
                      <span className="mt-2 block h-3 rounded bg-line" style={{ width: `${Math.min(95, line.fr.length)}%` }}>
                        <span className="sr-only">{t('hidden')}</span>
                      </span>
                    )}
                  </button>
                  {subtitles && (
                    <button
                      type="button"
                      aria-label={t('pickWords')}
                      title={t('pickWords')}
                      aria-expanded={picking === line.id}
                      onClick={() => setPicking(picking === line.id ? null : line.id)}
                      className="mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-terra-ink hover:bg-terra/10"
                    >
                      <Star size={18} aria-hidden />
                    </button>
                  )}
                </div>
                {subtitles && picking === line.id && (
                  <div className="pb-3">
                    <p className="mb-2 text-xs text-muted">{t('pickHelp')}</p>
                    <WordPicker clip={clip} line={line} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

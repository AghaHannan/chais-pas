import type { Clip, TranscriptLine } from '../types/lesson';

type RawLine = [speakerId: string, fr: string, en: string];

/** Estimated seconds a French voice needs for a line at 1x. */
function estimate(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.round((words / 2.6 + 0.8) * 10) / 10;
}

export function buildClip(meta: Omit<Clip, 'lines'>, raw: RawLine[]): Clip {
  let cursor = 0;
  const lines: TranscriptLine[] = raw.map(([speakerId, fr, en], i) => {
    const duration = estimate(fr);
    const line = { id: `l${i + 1}`, speakerId, fr, en, start: Math.round(cursor * 10) / 10, duration };
    cursor += duration;
    return line;
  });
  return { ...meta, lines };
}

export function clipDuration(clip: Clip): number {
  const last = clip.lines[clip.lines.length - 1];
  return last ? last.start + last.duration : 0;
}

export function formatTime(seconds: number): string {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

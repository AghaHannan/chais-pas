import { ArrowLeft } from 'lucide-react';
import type { Clip } from '../types/lesson';
import { CLIPS } from '../data/clips';
import { UNITS } from '../data/lessons';
import { clipDuration, formatTime } from '../data/buildClip';
import { useDialoguePlayer } from '../hooks/useDialoguePlayer';
import { useI18n } from '../i18n';
import MediaPlayer from '../components/MediaPlayer';

export interface Filters {
  level: string;
  theme: string;
  register: string;
}

export const NO_FILTERS: Filters = { level: '', theme: '', register: '' };

const OPTIONS: Record<keyof Filters, string[]> = {
  level: ['A1', 'A2', 'B1', 'B2'],
  theme: ['Vie quotidienne', 'Université', 'Culture', 'Actualités'],
  register: ['Courant', 'Familier', 'Soutenu'],
};

export function ClipView({ clip }: { clip: Clip }) {
  const { t, tx } = useI18n();
  const player = useDialoguePlayer(clip);
  const unit = UNITS.find((u) => u.id === clip.id);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <a href="#/explorer" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-cobalt"><ArrowLeft size={16} aria-hidden /> {t('backExplore')}</a>
      <h1 lang="fr" className="text-3xl font-semibold">{clip.title}</h1>
      <p className="text-muted">{tx(clip.summary)}</p>
      {unit && <a href={`#/unit/${unit.id}`} className="btn-secondary">{t('openUnit')}</a>}
      <MediaPlayer clip={clip} player={player} />
    </div>
  );
}

export default function Explorer({ filters, onFilters }: { filters: Filters; onFilters: (f: Filters) => void }) {
  const { t, tx } = useI18n();
  const keys = Object.keys(OPTIONS) as (keyof Filters)[];
  const clips = CLIPS.filter((c) => keys.every((k) => !filters[k] || c[k] === filters[k]));
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">{t('explore')}</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        {keys.map((key) => (
          <label key={key} className="text-sm font-semibold">
            {t(key)}
            <select value={filters[key]} onChange={(e) => onFilters({ ...filters, [key]: e.target.value })} className="mt-1 block min-h-[44px] w-full rounded-lg border border-line bg-white px-3">
              <option value="">{t('all')}</option>
              {OPTIONS[key].map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </label>
        ))}
      </div>
      {clips.length === 0 ? (
        <div className="card space-y-3">
          <p>{t('noResults')}</p>
          <button type="button" className="btn-secondary" onClick={() => onFilters(NO_FILTERS)}>{t('reset')}</button>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clips.map((c) => (
            <li key={c.id} className="card flex flex-col gap-3">
              <h2 lang="fr" className="text-lg font-semibold">{c.title}</h2>
              <p className="flex-1 text-sm text-muted">{tx(c.summary)}</p>
              <p className="flex flex-wrap gap-1.5">
                <span className="chip">{c.level}</span>
                <span className="chip">{c.theme}</span>
                <span className="chip">{c.register}</span>
                <span className="chip">{formatTime(clipDuration(c))}</span>
              </p>
              <a href={`#/clip/${c.id}`} className="btn-secondary">{t('open')}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

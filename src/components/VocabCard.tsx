import { useState } from 'react';
import { Star, Volume2 } from 'lucide-react';
import type { VocabItem } from '../types/lesson';
import { useNotebook } from '../hooks/useNotebook';
import { useI18n } from '../i18n';
import { speak } from '../lib/speech';

export default function VocabCard({ item, source }: { item: VocabItem; source: string }) {
  const { t, tx } = useI18n();
  const notebook = useNotebook();
  const [flipped, setFlipped] = useState(false);
  const saved = notebook.has(item.id);
  return (
    <article className="card flex flex-col gap-3">
      <button type="button" onClick={() => setFlipped(!flipped)} aria-pressed={flipped} aria-label={`${t('flip')} : ${item.fr}`} className="min-h-[150px] flex-1 text-left">
        <span aria-live="polite" className="block">
          {flipped ? (
            <>
              <span className="block font-semibold">{tx(item.meaning)}</span>
              <span lang="fr" className="mt-3 block font-serif italic text-muted">« {item.example} »</span>
            </>
          ) : (
            <>
              <span lang="fr" className="block font-serif text-2xl font-semibold text-cobalt">{item.fr}</span>
              <span className="mt-1 block text-muted">{item.ipa}</span>
              <span className="chip mt-3">{item.register}</span>
            </>
          )}
        </span>
      </button>
      <div className="flex gap-2">
        <button type="button" className="btn-secondary flex-1" onClick={() => speak(item.fr.replace('(e)', ''))}>
          <Volume2 size={18} aria-hidden /> {t('hear')}
        </button>
        <button
          type="button"
          className="btn-secondary"
          aria-pressed={saved}
          aria-label={saved ? t('unsave') : t('save')}
          title={saved ? t('unsave') : t('save')}
          onClick={() => notebook.toggle({ id: item.id, fr: item.fr, ipa: item.ipa, register: item.register, meaning: item.meaning, context: item.example, source })}
        >
          <Star size={18} aria-hidden className={saved ? 'fill-terra text-terra' : ''} />
        </button>
      </div>
    </article>
  );
}

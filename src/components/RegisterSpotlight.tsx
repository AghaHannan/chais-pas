import { Volume2 } from 'lucide-react';
import type { SpotlightItem } from '../types/lesson';
import { useI18n } from '../i18n';
import { speak } from '../lib/speech';

export default function RegisterSpotlight({ items }: { items: SpotlightItem[] }) {
  const { t, tx } = useI18n();
  return (
    <section className="card">
      <h3 className="text-lg font-semibold">{t('spotlight')}</h3>
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.written} className="grid gap-3 py-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-muted">{t('written')}</p>
              <p lang="fr" className="font-serif text-lg">{item.written}</p>
              <button type="button" className="btn-secondary mt-2" aria-label={`${t('hear')} : ${item.written}`} onClick={() => speak(item.written.replace(/\(.*?\)/g, '').replace('/', ','))}>
                <Volume2 size={16} aria-hidden /> {t('hear')}
              </button>
            </div>
            <div>
              <p className="text-xs font-semibold text-terra-ink">{t('spoken')}</p>
              <p lang="fr" className="font-serif text-lg text-terra-ink">{item.spoken}</p>
              <p className="text-sm text-muted">{item.ipa}</p>
            </div>
            <p className="text-sm sm:col-span-2">{tx(item.note)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

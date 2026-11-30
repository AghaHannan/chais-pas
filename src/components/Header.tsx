import { BookMarked, Compass, GraduationCap, Route } from 'lucide-react';
import type { Lang } from '../types/lesson';
import { useI18n } from '../i18n';

export type Tab = 'parcours' | 'explorer' | 'carnet' | 'exam';

interface Props {
  tab: Tab;
  savedCount: number;
  onLang: (lang: Lang) => void;
}

export default function Header({ tab, savedCount, onLang }: Props) {
  const { t, lang } = useI18n();
  const links = [
    { id: 'exam', label: 'A1.1', Icon: GraduationCap },
    { id: 'parcours', label: t('path'), Icon: Route },
    { id: 'explorer', label: t('explore'), Icon: Compass },
    { id: 'carnet', label: t('notebook'), Icon: BookMarked },
  ] as const;
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <a href="#/parcours" className="font-serif text-xl font-bold text-cobalt">Chais pas<span className="text-terra">.</span></a>
        <div role="group" aria-label={t('language')} className="flex overflow-hidden rounded-lg border border-cobalt sm:order-3">
          {(['fr', 'en'] as const).map((code) => (
            <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => onLang(code)} className={`min-h-[40px] px-3 text-sm font-semibold ${lang === code ? 'bg-cobalt text-white' : 'text-cobalt'}`}>
              {code === 'fr' ? 'Français' : 'English'}
            </button>
          ))}
        </div>
        <nav className="flex w-full justify-between gap-1 sm:order-2 sm:w-auto">
          {links.map(({ id, label, Icon }) => (
            <a key={id} href={`#/${id}`} aria-current={tab === id ? 'page' : undefined} className={`flex min-h-[44px] flex-1 items-center justify-center gap-1 whitespace-nowrap sm:gap-1.5 border-b-4 px-2 text-sm font-semibold sm:px-3 ${tab === id ? 'border-terra text-cobalt' : 'border-transparent text-muted hover:text-cobalt'}`}>
              <Icon size={17} className="hidden min-[420px]:block" aria-hidden /> {label}
              {id === 'carnet' && savedCount > 0 && <span className="chip">{savedCount}</span>}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Lang, Progress, SavedWord } from './types/lesson';
import { UNITS } from './data/lessons';
import { CLIPS } from './data/clips';
import { LangContext } from './i18n';
import { useLocalStorage } from './hooks/useLocalStorage';
import { NotebookContext } from './hooks/useNotebook';
import type { Notebook as NotebookApi } from './hooks/useNotebook';
import Header from './components/Header';
import type { Tab } from './components/Header';
import PlacementModal from './components/PlacementModal';
import Curriculum from './pages/Curriculum';
import UnitView from './pages/UnitView';
import Explorer, { ClipView, NO_FILTERS } from './pages/Explorer';
import Notebook from './pages/Notebook';
import Exam from './pages/Exam';

/* Hash routing needs no server rewrites, which GitHub Pages does not offer. */
function useHashRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/');
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

const isProgress = (v: unknown) => {
  const p = v as Progress;
  return !!p && Array.isArray(p.completed) && Array.isArray(p.missions) && (p.placement === null || ['A1', 'A2', 'B1', 'B2'].includes(p.placement));
};
const isWords = (v: unknown) => Array.isArray(v) && v.every((w) => !!w && typeof w.id === 'string' && typeof w.fr === 'string' && typeof w.context === 'string');
const toggleIn = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export default function App() {
  const [page, param] = useHashRoute();
  const [lang, setLang] = useLocalStorage<Lang>('atelier.lang', 'fr', (v) => v === 'fr' || v === 'en');
  const [progress, setProgress] = useLocalStorage<Progress>('atelier.progress', { placement: null, completed: [], missions: [] }, isProgress);
  const [words, setWords] = useLocalStorage<SavedWord[]>('atelier.words', [], isWords);
  const [testing, setTesting] = useState(false);
  const [filters, setFilters] = useState(NO_FILTERS);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const has = useCallback((id: string) => words.some((w) => w.id === id), [words]);
  const notebook = useMemo<NotebookApi>(
    () => ({
      words,
      has,
      toggle: (word) =>
        setWords((list) => (list.some((w) => w.id === word.id) ? list.filter((w) => w.id !== word.id) : [{ ...word, savedAt: Date.now(), known: false }, ...list])),
      setKnown: (id, known) => setWords((list) => list.map((w) => (w.id === id ? { ...w, known } : w))),
      remove: (id) => setWords((list) => list.filter((w) => w.id !== id)),
    }),
    [words, has, setWords],
  );

  const unit = page === 'unit' ? UNITS.find((u) => u.id === param) : undefined;
  const clip = page === 'clip' ? CLIPS.find((c) => c.id === param) : undefined;
  const tab: Tab = page === 'exam' ? 'exam' : page === 'explorer' || page === 'clip' ? 'explorer' : page === 'carnet' ? 'carnet' : 'parcours';

  let view;
  if (unit) {
    view = (
      <UnitView
        key={unit.id}
        unit={unit}
        progress={progress}
        onComplete={(id) => setProgress((p) => (p.completed.includes(id) ? p : { ...p, completed: [...p.completed, id] }))}
        onMission={(id) => setProgress((p) => ({ ...p, missions: toggleIn(p.missions, id) }))}
      />
    );
  } else if (tab === 'exam') view = <Exam param={param} />;
  else if (clip) view = <ClipView key={clip.id} clip={clip} />;
  else if (tab === 'explorer') view = <Explorer filters={filters} onFilters={setFilters} />;
  else if (tab === 'carnet') view = <Notebook />;
  else view = <Curriculum progress={progress} onTest={() => setTesting(true)} />;

  return (
    <LangContext.Provider value={lang}>
      <NotebookContext.Provider value={notebook}>
        <button type="button" onClick={() => document.getElementById('main')?.focus()} className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-white focus:p-3">
          {lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}
        </button>
        <Header tab={tab} savedCount={words.length} onLang={setLang} />
        <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-8">{view}</main>
        {testing && <PlacementModal onClose={() => setTesting(false)} onResult={(placement) => setProgress((p) => ({ ...p, placement }))} />}
      </NotebookContext.Provider>
    </LangContext.Provider>
  );
}

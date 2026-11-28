import { createContext, useContext } from 'react';
import type { SavedWord } from '../types/lesson';

export type NewWord = Omit<SavedWord, 'savedAt' | 'known'>;

export interface Notebook {
  words: SavedWord[];
  has: (id: string) => boolean;
  toggle: (word: NewWord) => void;
  setKnown: (id: string, known: boolean) => void;
  remove: (id: string) => void;
}

export const NotebookContext = createContext<Notebook>({
  words: [],
  has: () => false,
  toggle: () => {},
  setKnown: () => {},
  remove: () => {},
});

export const useNotebook = () => useContext(NotebookContext);

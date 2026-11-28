export type Level = 'A1' | 'A2' | 'B1' | 'B2';
export type Register = 'Courant' | 'Familier' | 'Soutenu';
export type Theme = 'Vie quotidienne' | 'Université' | 'Culture' | 'Actualités';
export type Lang = 'fr' | 'en';

/** A text available in French (immersion) and English (support). */
export interface L10n {
  fr: string;
  en: string;
}

export interface Speaker {
  id: string;
  name: string;
  /** Used to tell voices apart when the device has only one French voice. */
  pitch: number;
  voiceIndex: number;
}

export interface TranscriptLine {
  id: string;
  speakerId: string;
  fr: string;
  en: string;
  /** Seconds on the simulated timeline at 1x. */
  start: number;
  duration: number;
}

export interface Clip {
  id: string;
  title: string;
  summary: L10n;
  level: Level;
  theme: Theme;
  register: Register;
  speakers: Speaker[];
  lines: TranscriptLine[];
}

export interface VocabItem {
  id: string;
  fr: string;
  ipa: string;
  register: Register;
  meaning: L10n;
  example: string;
}

export interface Question {
  id: string;
  kind: 'gist' | 'detail';
  prompt: L10n;
  options: string[];
  answer: number;
  explanation: L10n;
  /** Transcript line where the answer is heard. */
  lineId: string;
}

export interface SpotlightItem {
  written: string;
  spoken: string;
  ipa: string;
  note: L10n;
}

export interface Blank {
  id: string;
  before: string;
  after: string;
  /** Accepted answers; the first one is shown as the correction. */
  answers: string[];
  hint: L10n;
}

export interface Unit {
  id: string;
  number: number;
  clip: Clip;
  goal: L10n;
  vocab: VocabItem[];
  questions: Question[];
  spotlight: SpotlightItem[];
  speaking: { phrase: string; tip: L10n }[];
  blanks: Blank[];
  writing: { prompt: L10n; model: string; checklist: L10n[] };
  mission: { title: L10n; detail: L10n; phrase: string };
}

export interface PlacementQuestion {
  id: string;
  level: Level;
  skill: 'listening' | 'reading';
  /** Spoken aloud for listening items, displayed for reading items. */
  stimulus: string;
  question: string;
  questionEn: string;
  options: string[];
  answer: number;
}

export interface SavedWord {
  id: string;
  fr: string;
  meaning?: L10n;
  ipa?: string;
  register?: Register;
  context: string;
  contextEn?: string;
  source: string;
  savedAt: number;
  known: boolean;
}

export interface Progress {
  placement: Level | null;
  completed: string[];
  missions: string[];
}

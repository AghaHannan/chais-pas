export const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

export const SPEAK_EVENT = 'atelier:speak';

export function frenchVoices(): SpeechSynthesisVoice[] {
  if (!ttsSupported) return [];
  const all = window.speechSynthesis.getVoices();
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase();
  const fr = all.filter((v) => norm(v) === 'fr-fr');
  // Only fall back to other French variants when no fr-FR voice exists.
  return fr.length ? fr : all.filter((v) => norm(v).startsWith('fr'));
}

export function makeUtterance(text: string, rate = 1, pitch = 1, voiceIndex = 0): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR';
  u.rate = rate;
  u.pitch = pitch;
  const voices = frenchVoices();
  if (voices.length) u.voice = voices[voiceIndex % voices.length];
  return u;
}

export function speak(text: string, rate = 0.95): void {
  if (!ttsSupported) return;
  // Lets a running dialogue player pause instead of competing for the voice.
  window.dispatchEvent(new Event(SPEAK_EVENT));
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(makeUtterance(text, rate));
}

export function stopSpeaking(): void {
  if (ttsSupported) window.speechSynthesis.cancel();
}

/* Web Speech recognition is not in the TypeScript DOM lib, so we declare the part we use. */
export interface RecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

export interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export function getRecognitionCtor(): (new () => Recognition) | null {
  const w = window as unknown as {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

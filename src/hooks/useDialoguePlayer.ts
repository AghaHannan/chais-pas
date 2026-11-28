import { useCallback, useEffect, useRef, useState } from 'react';
import type { Clip } from '../types/lesson';
import { clipDuration } from '../data/buildClip';
import { SPEAK_EVENT, frenchVoices, makeUtterance, stopSpeaking, ttsSupported } from '../lib/speech';

function lineIndexAt(clip: Clip, time: number): number {
  for (let i = clip.lines.length - 1; i >= 0; i--) {
    if (time >= clip.lines[i].start - 0.001) return i;
  }
  return 0;
}

/**
 * Plays a transcript as a multi-speaker dialogue on a simulated timeline.
 * With a French voice, each line ends when the voice ends; without one,
 * the timeline runs on a timer so the transcript can still be followed.
 */
export function useDialoguePlayer(clip: Clip) {
  const duration = clipDuration(clip);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRateState] = useState(1);
  const [hasVoice, setHasVoice] = useState(() => frenchVoices().length > 0);

  const timeRef = useRef(0);
  const rateRef = useRef(1);
  const runRef = useRef(0); // invalidates callbacks from cancelled playback
  const timerRef = useRef<number>();
  const stopAfterRef = useRef<number | null>(null); // line index that ends an excerpt
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null); // prevents early garbage collection

  useEffect(() => {
    if (!ttsSupported) return;
    const refresh = () => setHasVoice(frenchVoices().length > 0);
    refresh();
    window.speechSynthesis.addEventListener('voiceschanged', refresh);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', refresh);
  }, []);

  const halt = useCallback(() => {
    runRef.current++;
    window.clearInterval(timerRef.current);
    stopSpeaking();
  }, []);

  const move = useCallback((t: number) => {
    timeRef.current = t;
    setTime(t);
  }, []);

  const run = useCallback(
    (from: number) => {
      halt();
      const token = runRef.current;
      const index = lineIndexAt(clip, from);
      const line = clip.lines[index];
      const end = line.start + line.duration;
      const speaker = clip.speakers.find((s) => s.id === line.speakerId);
      const useVoice = frenchVoices().length > 0;
      let finished = false;
      move(from);
      setPlaying(true);

      const advance = () => {
        if (finished || token !== runRef.current) return;
        finished = true;
        window.clearInterval(timerRef.current);
        const next = clip.lines[index + 1];
        if (stopAfterRef.current === index) {
          stopAfterRef.current = null;
          halt();
          setPlaying(false);
        } else if (next) run(next.start);
        else {
          halt();
          move(duration);
          setPlaying(false);
        }
      };

      if (useVoice) {
        // Seeking inside a line: start speaking from the matching word.
        const words = line.fr.split(' ');
        const skip = Math.min(words.length - 1, Math.floor(((from - line.start) / line.duration) * words.length));
        const u = makeUtterance(words.slice(Math.max(0, skip)).join(' '), rateRef.current, speaker?.pitch, speaker?.voiceIndex);
        u.onend = advance;
        u.onerror = advance;
        utteranceRef.current = u;
        window.speechSynthesis.speak(u);
      }

      let last = performance.now();
      let overtime = 0;
      timerRef.current = window.setInterval(() => {
        const now = performance.now();
        const delta = (now - last) / 1000;
        last = now;
        const raw = timeRef.current + delta * rateRef.current;
        // Hold just inside the line until the voice has finished it.
        move(Math.min(end - 0.01, raw));
        if (raw >= end) {
          overtime += delta;
          // With a voice we wait for onend, with a safety net if it never fires.
          if (!useVoice || overtime > line.duration + 4) advance();
        }
      }, 100);
    },
    [clip, duration, halt, move],
  );

  const pause = useCallback(() => {
    halt();
    setPlaying(false);
  }, [halt]);

  const play = useCallback(() => {
    stopAfterRef.current = null;
    run(timeRef.current >= duration - 0.05 ? 0 : timeRef.current);
  }, [duration, run]);

  const seek = useCallback(
    (t: number, autoplay?: boolean) => {
      stopAfterRef.current = null;
      const target = Math.max(0, Math.min(duration - 0.05, t));
      if (autoplay ?? playing) run(target);
      else {
        halt();
        move(target);
      }
    },
    [duration, halt, move, playing, run],
  );

  /** Plays a single line from its timestamp, then stops. */
  const playLine = useCallback(
    (index: number) => {
      stopAfterRef.current = index;
      run(clip.lines[index].start);
    },
    [clip, run],
  );

  const setRate = useCallback(
    (next: number) => {
      rateRef.current = next;
      setRateState(next);
      if (playing) run(timeRef.current);
    },
    [playing, run],
  );

  useEffect(() => {
    // Runs before the other sound starts, so cancelled callbacks are ignored.
    const onOtherSpeech = () => {
      halt();
      setPlaying(false);
    };
    window.addEventListener(SPEAK_EVENT, onOtherSpeech);
    return () => window.removeEventListener(SPEAK_EVENT, onOtherSpeech);
  }, [halt]);

  // Stop sound when the clip changes or the player leaves the screen.
  useEffect(() => {
    move(0);
    setPlaying(false);
    return halt;
  }, [clip.id, halt, move]);

  return { time, duration, playing, rate, hasVoice, activeIndex: lineIndexAt(clip, time), play, playLine, pause, seek, setRate };
}

export type DialoguePlayer = ReturnType<typeof useDialoguePlayer>;

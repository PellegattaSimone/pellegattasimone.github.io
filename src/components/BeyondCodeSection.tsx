import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe2, HeartHandshake, Keyboard, Music, Play, Volume2 } from 'lucide-react';
import { HOBBIES, SPOKEN_LANGUAGES, VOLUNTEERING } from '../data/profile';
import { useSite } from '../context/SiteContext';
import { getAudioContext, resumeAudioContext } from '../lib/audio';

interface PianoKey {
  note: string;
  freq: number;
  isSharp?: boolean;
  keyHint: string;
}

type SynthVoice = 'piano' | 'bell' | 'retro';

const WHITE_KEYS: PianoKey[] = [
  { note: 'C4', freq: 261.63, keyHint: 'A' },
  { note: 'D4', freq: 293.66, keyHint: 'S' },
  { note: 'E4', freq: 329.63, keyHint: 'D' },
  { note: 'F4', freq: 349.23, keyHint: 'F' },
  { note: 'G4', freq: 392.0, keyHint: 'G' },
  { note: 'A4', freq: 440.0, keyHint: 'H' },
  { note: 'B4', freq: 493.88, keyHint: 'J' },
  { note: 'C5', freq: 523.25, keyHint: 'K' },
];

const BLACK_KEYS: (PianoKey & { leftPct: number })[] = [
  { note: 'C#4', freq: 277.18, isSharp: true, keyHint: 'W', leftPct: 9.2 },
  { note: 'D#4', freq: 311.13, isSharp: true, keyHint: 'E', leftPct: 21.8 },
  { note: 'F#4', freq: 369.99, isSharp: true, keyHint: 'T', leftPct: 46.8 },
  { note: 'G#4', freq: 415.3, isSharp: true, keyHint: 'Y', leftPct: 59.3 },
  { note: 'A#4', freq: 466.16, isSharp: true, keyHint: 'U', leftPct: 71.8 },
];

const ALL_KEYS: PianoKey[] = [...WHITE_KEYS, ...BLACK_KEYS];
const KEY_BY_CHAR = new Map(ALL_KEYS.map((k) => [k.keyHint.toLowerCase(), k]));

export const BeyondCodeSection: React.FC = () => {
  const { unlockEgg, terminalOpen, activeProject, cvOpen, eggModalOpen, pocketPadOpen } = useSite();
  const [langIdx, setLangIdx] = useState(0);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [notesPlayed, setNotesPlayed] = useState(0);
  const [playingRiff, setPlayingRiff] = useState(false);
  const [supportsKeyboard, setSupportsKeyboard] = useState(false);
  const [keyboardEnabled, setKeyboardEnabled] = useState(false);
  const [voice, setVoice] = useState<SynthVoice>('piano');
  const [salsaStep, setSalsaStep] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const sync = () => {
      setSupportsKeyboard(mq.matches);
      if (!mq.matches) setKeyboardEnabled(false);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const scheduleTone = useCallback(
    (ctx: AudioContext, key: PianoKey) => {
      try {
        const now = ctx.currentTime;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        if (voice === 'bell') {
          osc1.type = 'sine';
          osc2.type = 'sine';
          osc1.frequency.setValueAtTime(key.freq, now);
          osc2.frequency.setValueAtTime(key.freq * 3.01, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.2, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
        } else if (voice === 'retro') {
          osc1.type = 'square';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(key.freq, now);
          osc2.frequency.setValueAtTime(key.freq * 0.5, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.11, now + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
        } else {
          osc1.type = 'triangle';
          osc2.type = 'sine';
          osc1.frequency.setValueAtTime(key.freq, now);
          osc2.frequency.setValueAtTime(key.freq * 2, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.22, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.72);
        }

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        const stopAt = voice === 'bell' ? now + 0.98 : voice === 'retro' ? now + 0.45 : now + 0.75;
        osc1.start(now);
        osc2.start(now);
        osc1.stop(stopAt);
        osc2.stop(stopAt);
      } catch {
        // Ignore if the context was closed mid-flight.
      }
    },
    [voice]
  );

  const playTone = useCallback(
    (key: PianoKey) => {
      const ctx = getAudioContext(audioCtxRef);
      if (ctx) {
        if (ctx.state === 'running') {
          scheduleTone(ctx, key);
        } else {
          // iOS Safari only unlocks Web Audio from a real user gesture; wait
          // for the resume promise before scheduling the first note.
          void resumeAudioContext(ctx).then((ready) => {
            if (ready) scheduleTone(ctx, key);
          });
        }
      }

      setActiveNote(key.note);
      window.setTimeout(() => setActiveNote((cur) => (cur === key.note ? null : cur)), 210);

      setNotesPlayed((prev) => {
        const next = prev + 1;
        if (next >= 6) {
          unlockEgg('piano-maestro');
        }
        return next;
      });
    },
    [scheduleTone, unlockEgg]
  );

  // iOS only unlocks Web Audio from a real touch/click gesture. Pointer
  // events cover mouse and pen; touch goes through touchstart so Safari
  // always treats it as a user activation.
  const handleKeyPointerDown = (e: React.PointerEvent<HTMLButtonElement>, key: PianoKey) => {
    if (e.pointerType === 'touch') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    playTone(key);
  };

  const handleKeyTouchStart = (key: PianoKey) => {
    playTone(key);
  };

  // Computer keyboard playability (desktop only: A-K white keys, W/E/T/Y/U black keys)
  useEffect(() => {
    if (!supportsKeyboard || !keyboardEnabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (terminalOpen || activeProject || cvOpen || eggModalOpen || pocketPadOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const match = KEY_BY_CHAR.get(e.key.toLowerCase());
      if (match) {
        e.preventDefault();
        playTone(match);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, cvOpen, eggModalOpen, keyboardEnabled, playTone, pocketPadOpen, supportsKeyboard, terminalOpen]);

  const playDemoRiff = () => {
    if (playingRiff) return;

    // Prime the context inside the click gesture; the notes below fire from
    // timers, which iOS no longer treats as user activation.
    const ctx = getAudioContext(audioCtxRef);
    if (ctx) void resumeAudioContext(ctx);

    setPlayingRiff(true);
    const sequence = [0, 2, 4, 5, 4, 2, 7, 4];
    sequence.forEach((whiteIdx, step) => {
      window.setTimeout(() => {
        playTone(WHITE_KEYS[whiteIdx]);
        if (step === sequence.length - 1) {
          window.setTimeout(() => setPlayingRiff(false), 300);
        }
      }, step * 210);
    });
  };

  const currentLang = SPOKEN_LANGUAGES[langIdx];
  const salsaBeats = ['1', '2', '3', '·', '5', '6', '7', '·'];

  return (
    <section id="beyond" className="py-16 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-warm)] font-semibold mb-2">
            Beyond Code
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
            Languages, rhythm, piano chords{' '}
            <span className="font-serif-accent italic font-normal text-gradient">
              &amp; giving back.
            </span>
          </h2>
          <p className="text-[var(--fg-muted)] mt-2 max-w-2xl text-sm sm:text-base">
            Engineering is what I study, not everything I do. Switch languages, try the built-in synth piano, or tap a
            salsa clave beat.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Spoken Languages Switcher */}
          <div className="lg:col-span-6 min-w-0 surface-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-bold">
                  <Globe2 className="w-4 h-4" />
                  Spoken Languages
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-bold">
                  CEFR · {currentLang.level}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 mb-5">
                {SPOKEN_LANGUAGES.map((lang, idx) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLangIdx(idx)}
                    className={`px-1.5 py-2.5 sm:py-2 rounded-xl font-mono text-[11px] font-semibold border transition cursor-pointer text-center truncate ${
                      idx === langIdx
                        ? 'bg-[var(--btn-bg)] text-white border-[var(--btn-bg)] shadow-sm'
                        : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)] border-[var(--border)] hover:text-[var(--fg)]'
                    }`}
                    title={`${lang.name} (${lang.level})`}
                  >
                    <span className="sm:hidden">{lang.code}</span>
                    <span className="hidden sm:inline">{lang.name}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentLang.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-lg text-[var(--fg)]">
                      {currentLang.nativeName}
                    </span>
                    <span className="font-mono text-xs text-[var(--fg-soft)]">{currentLang.level}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--fg)] italic">
                    &ldquo;{currentLang.greeting}&rdquo;
                  </p>
                  <p className="text-xs text-[var(--fg-soft)]">{currentLang.funNote}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Animated CEFR Gauge */}
            <div className="mt-5 pt-4 border-t border-[var(--border)]">
              <div className="flex justify-between font-mono text-[11px] text-[var(--fg-soft)] mb-1.5">
                <span>CEFR Scale</span>
                <span className="text-[var(--fg)] font-semibold">{currentLang.level}</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${currentLang.percent}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[9px] text-[var(--fg-soft)] opacity-75">
                <span>A1</span>
                <span>A2</span>
                <span>B1</span>
                <span>B2</span>
                <span>C1</span>
                <span>Native</span>
              </div>
            </div>
          </div>

          {/* Interactive Web Audio Mini Piano */}
          <div className="lg:col-span-6 min-w-0 surface-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-warm)] font-bold">
                  <Music className="w-4 h-4" />
                  Web Audio Mini Piano
                </span>
                <div className="flex items-center gap-1.5">
                  {supportsKeyboard && (
                    <button
                      type="button"
                      onClick={() => setKeyboardEnabled((v) => !v)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition cursor-pointer ${
                        keyboardEnabled
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/40'
                          : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)] border-[var(--border)] hover:text-[var(--fg)]'
                      }`}
                      title="Enable playing keys with computer keyboard (A–K / W–U)"
                    >
                      <Keyboard className="w-3.5 h-3.5" />
                      {keyboardEnabled ? 'Keys: ON' : 'Keys: OFF'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={playDemoRiff}
                    disabled={playingRiff}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[var(--accent-warm)] text-white hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
                  >
                    <Play className="w-3 h-3" />
                    {playingRiff ? 'Playing…' : 'Play Riff'}
                  </button>
                </div>
              </div>

              {/* Synth Voice Selector */}
              <div className="flex flex-col items-start gap-2 mb-3">
                <p className="text-xs text-[var(--fg-muted)] m-0">
                  {supportsKeyboard && keyboardEnabled
                    ? 'Press A–K (white) & W, E, T, Y, U (black) on your keyboard!'
                    : supportsKeyboard
                      ? 'Pure Web Audio synthesis — click keys or enable Keyboard mode.'
                      : 'Pure Web Audio synthesis — tap keys to play.'}
                </p>
                <div className="inline-flex rounded-lg bg-[var(--bg-subtle)] p-0.5 border border-[var(--border)] font-mono text-[10px]">
                  {(
                    [
                      ['piano', 'Warm'],
                      ['bell', 'Bell'],
                      ['retro', 'Retro'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setVoice(id)}
                      className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                        voice === id
                          ? 'bg-[var(--bg-elevated)] text-[var(--fg)] font-bold shadow-sm'
                          : 'text-[var(--fg-soft)] hover:text-[var(--fg)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Piano Keyboard — zero-latency pointer trigger for responsive thumb playing */}
              <div className="relative h-44 sm:h-40 w-full select-none touch-none rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-slate-900 p-1.5">
                <div className="relative h-full w-full flex gap-1">
                  {WHITE_KEYS.map((k) => {
                    const isActive = activeNote === k.note;
                    return (
                      <button
                        key={k.note}
                        type="button"
                        onPointerDown={(e) => handleKeyPointerDown(e, k)}
                        onTouchStart={() => handleKeyTouchStart(k)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playTone(k);
                          }
                        }}
                        className={`flex-1 h-full rounded-b-lg rounded-t-sm flex flex-col justify-end items-center pb-2 gap-0.5 transition-transform cursor-pointer touch-none border ${
                          isActive
                            ? 'bg-sky-200 border-sky-400 translate-y-[2px]'
                            : 'bg-white hover:bg-slate-50 border-slate-300'
                        }`}
                        aria-label={`Play note ${k.note} (keyboard ${k.keyHint})`}
                      >
                        {keyboardEnabled && (
                          <span className="font-mono text-[9px] px-1 rounded bg-slate-200 text-slate-700 font-bold">
                            {k.keyHint}
                          </span>
                        )}
                        <span className="font-mono text-[10px] font-bold text-slate-600">{k.note}</span>
                      </button>
                    );
                  })}

                  {/* Black Sharp Keys */}
                  {BLACK_KEYS.map((k) => {
                    const isActive = activeNote === k.note;
                    return (
                      <button
                        key={k.note}
                        type="button"
                        onPointerDown={(e) => handleKeyPointerDown(e, k)}
                        onTouchStart={() => handleKeyTouchStart(k)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playTone(k);
                          }
                        }}
                        style={{ left: `${k.leftPct}%` }}
                        className={`absolute top-0 w-[9.4%] sm:w-[8.2%] h-[60%] rounded-b-md z-10 flex items-end justify-center pb-1.5 transition-transform cursor-pointer touch-none border border-slate-950 ${
                          isActive
                            ? 'bg-sky-500 translate-y-[2px]'
                            : 'bg-slate-900 hover:bg-slate-800'
                        }`}
                        aria-label={`Play note ${k.note} (keyboard ${k.keyHint})`}
                      >
                        {keyboardEnabled && (
                          <span className="font-mono text-[9px] text-slate-300 font-bold">
                            {k.keyHint}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between font-mono text-xs text-[var(--fg-soft)]">
              <span className="inline-flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                Active: <strong className="text-[var(--fg)]">{activeNote ?? '—'}</strong>
              </span>
              <span>
                Notes played: <strong className="text-[var(--fg)]">{notesPlayed}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Hobbies Grid + Salsa Rhythm Tapper */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOBBIES.map((hobby) => (
            <div
              key={hobby.id}
              className="surface-card surface-card-interactive rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl" role="img" aria-label={hobby.name}>
                    {hobby.emoji}
                  </span>
                  {hobby.id === 'dance' && (
                    <button
                      type="button"
                      onClick={() => setSalsaStep((s) => (s + 1) % salsaBeats.length)}
                      className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] border border-[var(--accent-warm)]/30 cursor-pointer"
                    >
                      Tap Beat: {salsaBeats[salsaStep]}
                    </button>
                  )}
                </div>
                <h3 className="font-display font-bold text-base text-[var(--fg)]">{hobby.name}</h3>
                <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-1.5 leading-relaxed">
                  {hobby.quip}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Volunteering Impact Spotlight */}
        <div className="mt-8 surface-card rounded-3xl p-6 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <HeartHandshake className="w-5 h-5 text-rose-500" />
            <h3 className="font-display text-xl font-bold text-[var(--fg)]">
              Volunteering &amp; Civic Impact
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {VOLUNTEERING.map((v) => (
              <div
                key={v.org}
                className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-lg text-[var(--fg)]">{v.org}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 font-semibold">
                      {v.role}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--fg-soft)] mt-0.5">{v.fullName}</p>
                  <p className="text-sm text-[var(--fg-muted)] mt-2.5 leading-relaxed">
                    {v.description}
                  </p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-[var(--border)] font-mono text-[11px] text-[var(--accent)] font-medium">
                  {v.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

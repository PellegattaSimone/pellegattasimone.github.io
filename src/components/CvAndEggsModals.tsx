import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Gamepad2,
  Lock,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { EASTER_EGGS, PROFILE } from '../data/profile';
import { useSite } from '../context/SiteContext';
import { getAudioContext, resumeAudioContext } from '../lib/audio';

/* =========================================================================
   1. ORIGINAL PDF CV VIEWER & DOWNLOAD MODAL
   ========================================================================= */

export const CvPreviewModal: React.FC = () => {
  const { cvOpen, setCvOpen } = useSite();

  return (
    <AnimatePresence>
      {cvOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCvOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae — Original PDF"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90dvh] sm:h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-[var(--bg-elevated)] border-t sm:border border-[var(--border-strong)] p-4 sm:p-6 shadow-2xl flex flex-col safe-bottom"
          >
            {/* Header & Download Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)] shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-[var(--fg)]">
                    Curriculum Vitae — Simone Pellegatta
                  </div>
                  <div className="font-mono text-[11px] text-[var(--fg-soft)]">
                    {PROFILE.cvFilename}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--btn-bg)] text-white hover:brightness-110 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] transition"
                >
                  Open Tab
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setCvOpen(false)}
                  className="h-9 w-9 shrink-0 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center cursor-pointer"
                  aria-label="Close CV preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded Original PDF with clean mobile fallback */}
            <div className="mt-4 flex-1 min-h-0 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)] relative">
              <object
                data={`${PROFILE.cvUrl}#view=FitH`}
                type="application/pdf"
                className="w-full h-full"
                aria-label="Simone Pellegatta Curriculum Vitae PDF"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <FileText className="w-10 h-10 text-[var(--accent)]" />
                  <div>
                    <p className="font-display font-bold text-base text-[var(--fg)]">
                      Inline PDF preview is unavailable on this browser.
                    </p>
                    <p className="text-xs text-[var(--fg-muted)] mt-1">
                      Download or open the original compiled PDF directly below.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <a
                      href={PROFILE.cvUrl}
                      download={PROFILE.cvFilename}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--btn-bg)] text-white"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PDF
                    </a>
                    <a
                      href={PROFILE.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[var(--fg)]"
                    >
                      Open PDF
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* =========================================================================
   2. EASTER EGG TROPHY HUNTER MODAL
   ========================================================================= */

export const EasterEggModal: React.FC = () => {
  const {
    eggModalOpen,
    setEggModalOpen,
    unlockedEggs,
    unlockedCoreCount,
    bonusUnlocked,
    totalEggs,
    setTheme,
    theme,
  } = useSite();
  const [revealedHints, setRevealedHints] = useState<string[]>([]);

  const coreEggs = EASTER_EGGS.filter((e) => !e.bonus);
  const bonusEgg = EASTER_EGGS.find((e) => e.bonus);
  const allCoreUnlocked = unlockedCoreCount === totalEggs;
  const showBonus = Boolean(bonusEgg && (allCoreUnlocked || bonusUnlocked));

  return (
    <AnimatePresence>
      {eggModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setEggModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Easter Egg Trophy Case"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl surface-card p-5 sm:p-7 safe-bottom"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border)]">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--accent-warm)] mb-1">
                  <Trophy className="w-4 h-4" />
                  SECRET TROPHY CASE · {unlockedCoreCount}/{totalEggs} FOUND
                  {bonusUnlocked ? ' + ★ BONUS' : ''}
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--fg)]">
                  Hidden Easter Eggs
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-1">
                  Because serious engineering can still have a sense of humor. Hunt down all {totalEggs} interactive
                  secrets tucked around simonepellegatta.com!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEggModalOpen(false)}
                className="h-9 w-9 shrink-0 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center cursor-pointer"
                aria-label="Close Easter Eggs dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {allCoreUnlocked && (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-emerald-500 shrink-0" />
                <div className="text-xs sm:text-sm text-[var(--fg)]">
                  {bonusUnlocked ? (
                    <>
                      <strong>All 6/6 + Bonus Mastered!</strong> You cleared every single secret across
                      simonepellegatta.com — feel free to mention it if you ever drop me a note.
                    </>
                  ) : (
                    <>
                      <strong>All 6/6 Secrets Found!</strong> You&rsquo;ve unlocked one final hidden{' '}
                      <strong>Bonus Mission</strong> below.
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {coreEggs.map((egg) => {
                const isUnlocked = unlockedEggs.includes(egg.id);
                const hintVisible = revealedHints.includes(egg.id);
                return (
                  <div
                    key={egg.id}
                    className={`p-4 rounded-2xl border ${
                      isUnlocked
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)]/40'
                        : 'bg-[var(--bg-subtle)] border-[var(--border)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)]">
                        {egg.badge}
                      </span>
                      {isUnlocked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Lock className="w-4 h-4 text-[var(--fg-soft)]" />
                      )}
                    </div>
                    <h4 className="font-display font-bold text-sm text-[var(--fg)]">{egg.title}</h4>
                    {isUnlocked ? (
                      <p className="text-xs text-[var(--fg-muted)] mt-1.5 leading-relaxed">
                        {egg.unlockedMessage}
                      </p>
                    ) : hintVisible ? (
                      <p className="text-xs text-[var(--fg-muted)] mt-1.5 leading-relaxed">{egg.hint}</p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRevealedHints((h) => [...h, egg.id])}
                        className="mt-2 inline-flex items-center gap-1 py-1 pr-2 font-mono text-[11px] text-[var(--accent)] hover:underline cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        Reveal hint
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Secret Bonus Mission — revealed only after completing all 6/6 (or solving it early!) */}
            {showBonus && bonusEgg && (
              <div
                className={`mt-4 p-4 rounded-2xl border ${
                  bonusUnlocked
                    ? 'bg-[var(--accent-warm-soft)] border-[var(--accent-warm)]/50'
                    : 'bg-[var(--bg-subtle)] border-dashed border-[var(--accent-warm)]/55'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--accent-warm-soft)] border border-[var(--accent-warm)]/40 text-[var(--accent-warm)]">
                    {bonusEgg.badge} · SECRET MISSION
                  </span>
                  {bonusUnlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Lock className="w-4 h-4 text-[var(--accent-warm)]" />
                  )}
                </div>
                <h4 className="font-display font-bold text-sm text-[var(--fg)]">{bonusEgg.title}</h4>
                {bonusUnlocked ? (
                  <p className="text-xs text-[var(--fg-muted)] mt-1.5 leading-relaxed">
                    {bonusEgg.unlockedMessage}
                  </p>
                ) : revealedHints.includes(bonusEgg.id) ? (
                  <p className="text-xs text-[var(--fg-muted)] mt-1.5 leading-relaxed">{bonusEgg.hint}</p>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRevealedHints((h) => [...h, bonusEgg.id])}
                    className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-warm)] hover:underline cursor-pointer"
                  >
                    <Eye className="w-3 h-3" />
                    Reveal hint
                  </button>
                )}
              </div>
            )}

            {unlockedEggs.includes('konami') && (
              <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[var(--fg-muted)]">
                  Secret Reward: Quantum Overdrive Theme
                </span>
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'quantum' ? 'dark' : 'quantum')}
                  className="px-3.5 py-2 rounded-lg font-mono text-xs font-semibold bg-[var(--accent)] text-white cursor-pointer"
                >
                  {theme === 'quantum' ? 'Disable Quantum Theme' : 'Activate Quantum Theme'}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* =========================================================================
   2B. TACTILE POCKET RETRO PAD (MOBILE KONAMI CONTROLLER)
   ========================================================================= */

type PadKey = 'U' | 'D' | 'L' | 'R' | 'B' | 'A';

const PAD_SEQUENCE: PadKey[] = ['U', 'U', 'D', 'D', 'L', 'R', 'L', 'R', 'B', 'A'];

const PAD_FREQS: Record<PadKey, number> = {
  U: 523.25, // C5
  D: 392.0,  // G4
  L: 440.0,  // A4
  R: 493.88, // B4
  B: 587.33, // D5
  A: 659.25, // E5
};

export const PocketPadModal: React.FC = () => {
  const { pocketPadOpen, setPocketPadOpen, setTheme, unlockEgg } = useSite();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'reset' | 'unlocked'>('idle');
  const [activeKey, setActiveKey] = useState<PadKey | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!pocketPadOpen) {
      setProgress(0);
      setStatus('idle');
      setActiveKey(null);
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    }
  }, [pocketPadOpen]);

  const getAudioCtx = useCallback((): AudioContext | null => getAudioContext(audioCtxRef), []);

  const playBlip = useCallback(
    (freq: number, type: OscillatorType = 'square', duration = 0.065) => {
      const ctx = getAudioCtx();
      if (!ctx) return;

      const schedule = () => {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.01);
      };

      if (ctx.state === 'running') {
        schedule();
      } else {
        void resumeAudioContext(ctx).then((ready) => {
          if (ready) schedule();
        });
      }
    },
    [getAudioCtx]
  );

  const playVictoryArpeggio = useCallback(() => {
    const ctx = getAudioCtx();
    if (!ctx) return;

    const schedule = () => {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const start = ctx.currentTime + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.06, start);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.12);
      });
    };

    if (ctx.state === 'running') {
      schedule();
    } else {
      void resumeAudioContext(ctx).then((ready) => {
        if (ready) schedule();
      });
    }
  }, [getAudioCtx]);

  const handlePress = useCallback(
    (key: PadKey) => {
      if (status === 'unlocked') return;

      setActiveKey(key);
      window.setTimeout(() => {
        setActiveKey((cur) => (cur === key ? null : cur));
      }, 115);

      try {
        navigator.vibrate?.(12);
      } catch {
        // ignore unsupported vibration API
      }

      const expected = PAD_SEQUENCE[progress];
      if (key === expected) {
        const next = progress + 1;
        setProgress(next);
        setStatus('idle');
        if (next === PAD_SEQUENCE.length) {
          setStatus('unlocked');
          playVictoryArpeggio();
          try {
            navigator.vibrate?.([25, 35, 65]);
          } catch {
            // ignore
          }
          setTheme('quantum');
          unlockEgg('konami');
          closeTimerRef.current = window.setTimeout(() => {
            setPocketPadOpen(false);
          }, 480);
        } else {
          playBlip(PAD_FREQS[key], 'square', 0.06);
        }
      } else {
        if (progress > 0) {
          playBlip(165, 'sawtooth', 0.09);
          setStatus('reset');
          window.setTimeout(() => {
            setStatus((s) => (s === 'reset' ? 'idle' : s));
          }, 260);
        } else {
          playBlip(PAD_FREQS[key], 'square', 0.055);
        }
        setProgress(key === PAD_SEQUENCE[0] ? 1 : 0);
      }
    },
    [playBlip, playVictoryArpeggio, progress, setPocketPadOpen, setTheme, status, unlockEgg]
  );

  const bindPadButton = (key: PadKey) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === 'touch') return;
      e.preventDefault();
      handlePress(key);
    },
    onTouchStart: () => handlePress(key),
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePress(key);
      }
    },
  });

  return (
    <AnimatePresence>
      {pocketPadOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPocketPadOpen(false)}
          className="fixed inset-0 z-[58] bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="SP-80 Pocket Controller"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#0b101d] border-t sm:border border-slate-700/90 p-5 sm:p-6 text-slate-100 shadow-2xl select-none safe-bottom"
          >
            {/* Controller Top Bezel */}
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-300 flex items-center justify-center">
                  <Gamepad2 className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-400">
                    SP-80 POCKET PAD
                  </div>
                  <div className="font-display text-sm font-bold text-white">
                    Tactile Sequence Input
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPocketPadOpen(false)}
                className="h-9 w-9 shrink-0 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                aria-label="Close pocket controller"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 10-Stage LED Sequence Buffer */}
            <div className="mt-4 px-3.5 py-2.5 rounded-2xl bg-[#060912] border border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {PAD_SEQUENCE.map((_, idx) => {
                  const lit = idx < progress;
                  return (
                    <span
                      key={idx}
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-150 ${
                        status === 'unlocked'
                          ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                          : status === 'reset'
                            ? 'bg-rose-500/80'
                            : lit
                              ? 'bg-sky-400 shadow-[0_0_8px_#38bdf8]'
                              : 'bg-slate-800 border border-slate-700/80'
                      }`}
                    />
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  setProgress(0);
                  setStatus('idle');
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg font-mono text-[10px] text-slate-400 hover:text-white bg-slate-800/70 border border-slate-700/70 cursor-pointer"
                title="Clear buffer"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                CLR
              </button>
            </div>

            {/* Hardware Controls: Cross D-Pad + Angled B / A Arcade Caps */}
            <div className="mt-6 mb-2 flex items-center justify-between gap-4 px-1 sm:px-2">
              {/* Cross D-Pad */}
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Directional Pad">
                <div />
                <button
                  type="button"
                  aria-label="Up"
                  {...bindPadButton('U')}
                  className={`h-13 w-13 rounded-xl font-mono text-base font-bold border transition flex items-center justify-center cursor-pointer touch-none ${
                    activeKey === 'U'
                      ? 'bg-sky-500 text-slate-950 border-sky-300 scale-95'
                      : 'bg-slate-800/95 hover:bg-slate-700 text-slate-100 border-slate-600/90 shadow-inner'
                  }`}
                >
                  ▲
                </button>
                <div />

                <button
                  type="button"
                  aria-label="Left"
                  {...bindPadButton('L')}
                  className={`h-13 w-13 rounded-xl font-mono text-base font-bold border transition flex items-center justify-center cursor-pointer touch-none ${
                    activeKey === 'L'
                      ? 'bg-sky-500 text-slate-950 border-sky-300 scale-95'
                      : 'bg-slate-800/95 hover:bg-slate-700 text-slate-100 border-slate-600/90 shadow-inner'
                  }`}
                >
                  ◄
                </button>
                <div className="h-13 w-13 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-slate-800 border border-slate-700" />
                </div>
                <button
                  type="button"
                  aria-label="Right"
                  {...bindPadButton('R')}
                  className={`h-13 w-13 rounded-xl font-mono text-base font-bold border transition flex items-center justify-center cursor-pointer touch-none ${
                    activeKey === 'R'
                      ? 'bg-sky-500 text-slate-950 border-sky-300 scale-95'
                      : 'bg-slate-800/95 hover:bg-slate-700 text-slate-100 border-slate-600/90 shadow-inner'
                  }`}
                >
                  ►
                </button>

                <div />
                <button
                  type="button"
                  aria-label="Down"
                  {...bindPadButton('D')}
                  className={`h-13 w-13 rounded-xl font-mono text-base font-bold border transition flex items-center justify-center cursor-pointer touch-none ${
                    activeKey === 'D'
                      ? 'bg-sky-500 text-slate-950 border-sky-300 scale-95'
                      : 'bg-slate-800/95 hover:bg-slate-700 text-slate-100 border-slate-600/90 shadow-inner'
                  }`}
                >
                  ▼
                </button>
                <div />
              </div>

              {/* Angled B / A Buttons */}
              <div className="flex items-center gap-3.5 -rotate-12 pr-1" role="group" aria-label="Action Buttons">
                <div className="flex flex-col items-center gap-1.5 translate-y-2">
                  <button
                    type="button"
                    aria-label="B Button"
                    {...bindPadButton('B')}
                    className={`h-14 w-14 rounded-full font-display text-lg font-extrabold border-2 transition flex items-center justify-center cursor-pointer touch-none shadow-lg ${
                      activeKey === 'B'
                        ? 'bg-rose-400 text-slate-950 border-rose-200 scale-95'
                        : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400/70'
                    }`}
                  >
                    B
                  </button>
                  <span className="font-mono text-[10px] font-bold text-slate-400">B</span>
                </div>

                <div className="flex flex-col items-center gap-1.5 -translate-y-2">
                  <button
                    type="button"
                    aria-label="A Button"
                    {...bindPadButton('A')}
                    className={`h-14 w-14 rounded-full font-display text-lg font-extrabold border-2 transition flex items-center justify-center cursor-pointer touch-none shadow-lg ${
                      activeKey === 'A'
                        ? 'bg-indigo-300 text-slate-950 border-indigo-100 scale-95'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400/70'
                    }`}
                  >
                    A
                  </button>
                  <span className="font-mono text-[10px] font-bold text-slate-400">A</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center font-mono text-[11px] text-slate-400">
              {status === 'unlocked'
                ? '⚡ QUANTUM OVERDRIVE ENGAGED!'
                : '8-bit synth armed · enter a classic 10-input sequence'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* =========================================================================
   3. LIGHTWEIGHT CONFETTI & FLOATING TOAST STACK
   ========================================================================= */

export const ConfettiOverlay: React.FC = () => {
  const { confettiBurstId } = useSite();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (confettiBurstId === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#1d4ed8', '#38bdf8', '#d94826', '#10b981', '#f59e0b'];
    const particles = Array.from({ length: 75 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.28,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 9 - 2,
      size: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.22,
      life: 1,
    }));

    let raf = 0;
    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.rot += p.vrot;
        p.life -= 0.013;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive) {
        raf = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [confettiBurstId]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] no-print"
    />
  );
};

export const ToastStack: React.FC = () => {
  const { toasts } = useSite();

  return (
    <div
      aria-live="polite"
      className="fixed top-[4.5rem] left-3 right-3 sm:top-auto sm:bottom-5 sm:left-5 sm:right-auto z-[55] flex flex-col gap-2 sm:max-w-sm pointer-events-none no-print"
    >
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: -16, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -16, scale: 0.96 }}
            className="pointer-events-auto rounded-2xl surface-card px-4 py-3 shadow-xl border-l-4"
            style={{
              borderLeftColor:
                t.tone === 'egg' ? 'var(--accent-warm)' : t.tone === 'success' ? '#10b981' : 'var(--accent)',
            }}
          >
            <div className="font-display font-bold text-xs sm:text-sm text-[var(--fg)]">{t.title}</div>
            {t.description && (
              <div className="text-xs text-[var(--fg-muted)] mt-0.5 leading-snug">{t.description}</div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

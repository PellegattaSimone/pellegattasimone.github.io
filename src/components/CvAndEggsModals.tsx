import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, ExternalLink, Eye, FileText, Lock, Sparkles, Trophy, X } from 'lucide-react';
import { EASTER_EGGS, PROFILE } from '../data/profile';
import { useSite } from '../context/SiteContext';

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
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae — Original PDF"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-4 sm:p-6 shadow-2xl flex flex-col"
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
                  className="h-9 w-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center cursor-pointer"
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
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Easter Egg Trophy Case"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl surface-card p-6 sm:p-7"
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
                className="h-9 w-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center cursor-pointer"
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
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)] hover:underline cursor-pointer"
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
              <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-xs text-[var(--fg-muted)]">
                  Secret Reward: Quantum Overdrive Theme
                </span>
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'quantum' ? 'dark' : 'quantum')}
                  className="px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-[var(--accent)] text-white cursor-pointer"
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
      className="fixed bottom-5 left-5 z-[55] flex flex-col gap-2 max-w-xs sm:max-w-sm pointer-events-none no-print"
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

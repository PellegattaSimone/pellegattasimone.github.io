import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Eye, Lock, Printer, Sparkles, Trophy, X } from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  EASTER_EGGS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  TIMELINE,
  VOLUNTEERING,
} from '../data/profile';
import { useSite } from '../context/SiteContext';

/* =========================================================================
   1. PRINT-READY CV MODAL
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
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae Summary"
        >
          <motion.div
            id="printable-cv"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-6 sm:p-10 shadow-2xl"
          >
            {/* Controls Bar (hidden on print) */}
            <div className="no-print flex items-center justify-between gap-3 pb-4 mb-6 border-b border-[var(--border)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-bold">
                Curriculum Vitae · Print-Ready View
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--accent)] text-white hover:brightness-110 transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setCvOpen(false)}
                  className="h-8 w-8 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] flex items-center justify-center cursor-pointer"
                  aria-label="Close CV preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border-strong)]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[var(--fg)]">{PROFILE.name}</h2>
                <p className="text-sm text-[var(--fg-muted)] mt-1">
                  Double M.Sc. in Cloud &amp; Network Infrastructures and High-Performance Computing · PoliMi &amp; Aalto
                </p>
                <p className="font-mono text-xs text-[var(--fg-soft)] mt-2">
                  {PROFILE.locations} · {PROFILE.email} · github.com/{PROFILE.githubHandle} · linkedin.com/{PROFILE.linkedinHandle}
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="mt-6 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--accent)] border-b border-[var(--border)] pb-1">
                Education
              </h3>
              {TIMELINE.filter((t) => t.kind === 'Academic').map((e) => (
                <div key={e.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <div>
                    <strong className="text-[var(--fg)]">{e.title}</strong>
                    {e.badge && <span className="ml-2 font-mono text-xs text-[var(--accent-warm)] font-semibold">({e.badge})</span>}
                    <div className="text-xs text-[var(--fg-muted)]">{e.organization} · {e.location}</div>
                  </div>
                  <div className="font-mono text-xs text-[var(--fg-soft)] shrink-0">{e.period}</div>
                </div>
              ))}
            </div>

            {/* Featured Projects */}
            <div className="mt-6 space-y-2.5">
              <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--accent)] border-b border-[var(--border)] pb-1">
                Selected Technical Projects
              </h3>
              {PROJECTS.filter((p) => p.featured).map((p) => (
                <div key={p.id} className="text-sm">
                  <div className="flex justify-between gap-2">
                    <strong className="text-[var(--fg)]">
                      {p.title}{' '}
                      <span className="font-normal text-xs text-[var(--fg-soft)]">
                        ({p.stack.slice(0, 4).join(', ')})
                      </span>
                    </strong>
                    <span className="font-mono text-xs text-[var(--fg-soft)]">{p.year}</span>
                  </div>
                  <p className="text-xs text-[var(--fg-muted)] mt-0.5">{p.summary}</p>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="mt-6 space-y-2.5">
              <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--accent)] border-b border-[var(--border)] pb-1">
                Experience &amp; Leadership
              </h3>
              {TIMELINE.filter((t) => t.kind !== 'Academic').map((e) => (
                <div key={e.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <div>
                    <strong className="text-[var(--fg)]">{e.title}</strong> —{' '}
                    <span className="text-xs text-[var(--fg-muted)]">{e.organization}</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--fg-soft)] shrink-0">{e.period}</span>
                </div>
              ))}
            </div>

            {/* Awards & Languages */}
            <div className="mt-6 grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
                  Awards &amp; Scholarships
                </h3>
                <ul className="space-y-1 text-xs text-[var(--fg-muted)]">
                  {AWARDS.map((a) => (
                    <li key={a.id}>
                      <strong className="text-[var(--fg)]">{a.title}</strong> ({a.year})
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
                    Languages &amp; Volunteering
                  </h3>
                  <p className="text-xs text-[var(--fg-muted)]">
                    {SPOKEN_LANGUAGES.map((l) => `${l.name} (${l.level})`).join(' · ')}
                  </p>
                  <p className="text-xs text-[var(--fg-muted)] mt-1.5">
                    Volunteering: {VOLUNTEERING.map((v) => `${v.org} (${v.role})`).join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2">
                    Core Skills &amp; Certifications
                  </h3>
                  <p className="text-xs text-[var(--fg-muted)]">
                    {SKILL_GROUPS.flatMap((g) => g.items.map((i) => i.name)).join(' · ')}
                  </p>
                  <p className="text-xs text-[var(--fg-soft)] mt-1">
                    Certs: {CERTIFICATIONS.map((c) => c.name).join(', ')}
                  </p>
                </div>
              </div>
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
  const { eggModalOpen, setEggModalOpen, unlockedEggs, totalEggs, setTheme, theme } = useSite();
  const [revealedHints, setRevealedHints] = useState<string[]>([]);

  const allUnlocked = unlockedEggs.length === totalEggs;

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
                  SECRET TROPHY CASE · {unlockedEggs.length}/{totalEggs} FOUND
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

            {allUnlocked && (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-emerald-500 shrink-0" />
                <div className="text-xs sm:text-sm text-[var(--fg)]">
                  <strong>Honorary Lab Partner Unlocked!</strong> You discovered every hidden secret across
                  simonepellegatta.com — feel free to brag about it when you email Simone!
                </div>
              </div>
            )}

            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {EASTER_EGGS.map((egg) => {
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

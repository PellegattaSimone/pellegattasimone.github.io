import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Clock,
  Copy,
  FileText,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';
import { useSite } from '../context/SiteContext';

type PersonaMode = 'classic' | 'hpc' | 'quantum' | 'ctf' | 'maestro';

const PERSONAS: {
  id: PersonaMode;
  label: string;
  chip: string;
  caption: string;
}[] = [
  {
    id: 'classic',
    label: 'Engineer',
    chip: '01 · POLIMI × AALTO',
    caption: 'Click photo to cycle personas',
  },
  {
    id: 'hpc',
    label: 'HPC Telemetry',
    chip: '02 · L1 CACHE 99.4%',
    caption: 'Memory-aligned hex routing & parallel throughput',
  },
  {
    id: 'quantum',
    label: 'Quantum |ψ⟩',
    chip: '03 · |ψ⟩ = α|0⟩ + β|1⟩',
    caption: 'Superposition active — Shor’s period-finding ready',
  },
  {
    id: 'ctf',
    label: 'CTF Mode',
    chip: '04 · FLAG_HUNTER',
    caption: 'Reply Cybersecurity Challenge · XSS/SQLi hardened',
  },
  {
    id: 'maestro',
    label: 'Beyond Code',
    chip: '05 · SALSA & PIANO',
    caption: '1-2-3, 5-6-7 rhythm + Lake Como mountain hairpins',
  },
];

function formatCityTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export const Hero: React.FC = () => {
  const { setTerminalOpen, setCvOpen, pushToast, unlockEgg, theme } = useSite();
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [personaIdx, setPersonaIdx] = useState(0);
  const [visitedPersonas, setVisitedPersonas] = useState<number[]>([0]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [clocks, setClocks] = useState(() => ({
    milan: formatCityTime('Europe/Rome'),
    espoo: formatCityTime('Europe/Helsinki'),
  }));

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });

  // Rotating role title
  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.rotatingRoles.length);
    }, 3100);
    return () => window.clearInterval(id);
  }, []);

  // Dual live Milan + Espoo clock
  useEffect(() => {
    const id = window.setInterval(() => {
      setClocks({
        milan: formatCityTime('Europe/Rome'),
        espoo: formatCityTime('Europe/Helsinki'),
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Subtle interactive hexagonal constellation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drawHex = (cx: number, cy: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };

    let t = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const r = 34;
      const dx = r * Math.sqrt(3);
      const dy = r * 1.5;
      const cols = Math.ceil(width / dx) + 2;
      const rows = Math.ceil(height / dy) + 2;

      const accentRgb =
        theme === 'quantum' ? '45, 212, 191' : theme === 'dark' ? '56, 189, 248' : '29, 78, 216';
      const warmRgb =
        theme === 'quantum' ? '245, 158, 11' : theme === 'dark' ? '251, 146, 60' : '217, 72, 38';

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * dx + (row % 2 ? dx / 2 : 0);
          const cy = row * dy;
          const dist = Math.hypot(cx - pointerRef.current.x, cy - pointerRef.current.y);
          const wave = Math.sin(cx * 0.008 + cy * 0.008 - t) * 0.5 + 0.5;
          const proximity = Math.max(0, 1 - dist / 210);

          const baseAlpha = theme === 'light' ? 0.045 : 0.065;
          const alpha = baseAlpha + proximity * 0.24 + wave * 0.025;

          drawHex(cx, cy, r - 2);
          if (proximity > 0.25) {
            ctx.fillStyle = `rgba(${proximity > 0.65 ? warmRgb : accentRgb}, ${proximity * 0.12})`;
            ctx.fill();
          }
          ctx.strokeStyle = `rgba(${accentRgb}, ${alpha})`;
          ctx.lineWidth = proximity > 0.35 ? 1.2 : 0.7;
          ctx.stroke();
        }
      }

      if (!reduced) {
        t += 0.015;
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      pushToast('Email copied!', PROFILE.email, 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleCyclePersona = () => {
    const next = (personaIdx + 1) % PERSONAS.length;
    setPersonaIdx(next);
    setVisitedPersonas((prev) => {
      const updated = prev.includes(next) ? prev : [...prev, next];
      if (updated.length === PERSONAS.length) {
        unlockEgg('portrait-vibe');
      }
      return updated;
    });
  };

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const currentPersona = PERSONAS[personaIdx];

  return (
    <section
      id="top"
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden border-b border-[var(--border)]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: -1000, y: -1000 };
      }}
    >
      {/* Interactive Hex Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
      />

      {/* Soft ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Live Dual Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0.92, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 max-w-full px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[var(--bg-elevated)]/90 border border-[var(--border)] shadow-sm mb-8 text-[11px] sm:text-xs font-mono"
        >
          <span className="inline-flex items-center gap-2 text-[var(--fg)] font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            28DIGITAL Excellence Scholar
          </span>
          <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--fg-muted)]">
            <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
            MIL <strong className="text-[var(--fg)]">{clocks.milan}</strong>
            <span className="text-[var(--fg-soft)]">·</span>
            HEL <strong className="text-[var(--fg)]">{clocks.espoo}</strong>
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <motion.div
              initial={{ opacity: 0.94, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[var(--accent)] font-semibold mb-3">
                Cloud · High-Performance Computing · Quantum
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-[var(--fg)]">
                Simone Pellegatta
                <span className="block mt-2 font-serif-accent italic font-normal text-3xl sm:text-5xl text-gradient">
                  from bare metal to qubits.
                </span>
              </h1>
            </motion.div>

            {/* Morphing Subtitle Pill */}
            <div className="h-8 flex items-center gap-2 text-sm sm:text-base font-mono text-[var(--fg-muted)]">
              <span className="text-[var(--accent-warm)] font-bold">&gt;_</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.rotatingRoles[roleIdx]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="font-semibold text-[var(--fg)]"
                >
                  {PROFILE.rotatingRoles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0.94, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-3 text-base sm:text-[17px] leading-relaxed text-[var(--fg-muted)] max-w-2xl"
            >
              <p>{PROFILE.bioLead}</p>
              <p>{PROFILE.bioSecond}</p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0.94, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-[var(--btn-bg)] text-white shadow-md hover:brightness-110 transition cursor-pointer"
              >
                Explore Interactive Labs
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono font-semibold text-sm bg-[var(--bg-elevated)] text-[var(--fg)] border border-[var(--border-strong)] hover:border-[var(--accent)] transition cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[var(--accent)]" />
                Launch Shell
              </button>

              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-[var(--bg-subtle)] text-[var(--fg)] border border-[var(--border)] hover:border-[var(--border-strong)] transition cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[var(--accent-warm)]" />
                View CV
              </button>
            </motion.div>

            {/* Social + Quick Copy Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                github.com/{PROFILE.githubHandle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                {PROFILE.linkedinHandle}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Mail className="w-3.5 h-3.5" />}
                {PROFILE.email}
                {!copied && <Copy className="w-3 h-3 opacity-60" />}
              </button>
            </div>
          </div>

          {/* Right Interactive Portrait Column */}
          <motion.div
            initial={{ opacity: 0.94, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 min-w-0 flex flex-col items-center"
          >
            <div
              className="relative w-full max-w-[360px]"
              style={{ perspective: '900px' }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              {/* Decorative Blueprint Corner Brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl border border-dashed border-[var(--border-strong)] opacity-60"
              />

              <motion.button
                type="button"
                onClick={handleCyclePersona}
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative block w-full text-left rounded-2xl overflow-hidden surface-card focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
                aria-label={`Interactive portrait of Simone Pellegatta — current mode: ${currentPersona.label}. Click to cycle personas.`}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img
                    src="/simone.jpg"
                    alt="Simone Pellegatta"
                    width={460}
                    height={460}
                    fetchPriority="high"
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      currentPersona.id === 'ctf'
                        ? 'contrast-115 saturate-90'
                        : currentPersona.id === 'quantum'
                          ? 'saturate-125'
                          : 'group-hover:scale-[1.02]'
                    }`}
                  />

                  {/* Dynamic Persona Overlays */}
                  <AnimatePresence mode="wait">
                    {currentPersona.id === 'hpc' && (
                      <motion.div
                        key="hpc-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-950/50 via-transparent to-cyan-500/20 p-4 flex flex-col justify-between font-mono text-[11px] text-cyan-200"
                      >
                        <div className="flex justify-between">
                          <span className="px-2 py-0.5 rounded bg-slate-950/75 border border-cyan-400/40">
                            SIMD AVX-512
                          </span>
                          <span className="px-2 py-0.5 rounded bg-slate-950/75 border border-cyan-400/40">
                            1.42 ms / path
                          </span>
                        </div>
                        <div className="self-end px-2 py-0.5 rounded bg-slate-950/80 border border-cyan-400/40">
                          THREADS: 64 · MEM: CONTIGUOUS
                        </div>
                      </motion.div>
                    )}

                    {currentPersona.id === 'quantum' && (
                      <motion.div
                        key="quantum-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-teal-950/45 via-transparent to-cyan-400/20 flex items-center justify-center"
                      >
                        <svg viewBox="0 0 200 200" className="w-[92%] h-[92%] opacity-80">
                          <ellipse
                            cx="100"
                            cy="100"
                            rx="86"
                            ry="34"
                            fill="none"
                            stroke="#2dd4bf"
                            strokeWidth="1.5"
                            strokeDasharray="6 4"
                            transform="rotate(-24 100 100)"
                          />
                          <ellipse
                            cx="100"
                            cy="100"
                            rx="86"
                            ry="34"
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            transform="rotate(28 100 100)"
                          />
                          <circle cx="172" cy="70" r="4.5" fill="#fb923c" />
                          <circle cx="28" cy="128" r="4.5" fill="#2dd4bf" />
                        </svg>
                      </motion.div>
                    )}

                    {currentPersona.id === 'ctf' && (
                      <motion.div
                        key="ctf-overlay"
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="pointer-events-none absolute inset-0"
                      >
                        {/* Crisp pixel-art sunglasses positioned right over the eyes */}
                        <svg
                          viewBox="0 0 200 200"
                          className="w-full h-full"
                          aria-hidden="true"
                        >
                          <g transform="translate(56, 78)">
                            <rect x="0" y="0" width="88" height="7" fill="#090d16" />
                            <rect x="8" y="7" width="32" height="14" fill="#090d16" />
                            <rect x="48" y="7" width="32" height="14" fill="#090d16" />
                            <rect x="12" y="10" width="8" height="4" fill="#38bdf8" />
                            <rect x="24" y="10" width="5" height="4" fill="#38bdf8" />
                            <rect x="52" y="10" width="8" height="4" fill="#38bdf8" />
                            <rect x="64" y="10" width="5" height="4" fill="#38bdf8" />
                          </g>
                        </svg>
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/90 border border-emerald-400/50 font-mono text-[11px] text-emerald-300">
                          root@simone:~# ./pwn_ctf --polimi
                        </span>
                      </motion.div>
                    )}

                    {currentPersona.id === 'maestro' && (
                      <motion.div
                        key="maestro-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-orange-950/45 via-transparent to-transparent p-4 flex flex-col justify-between"
                      >
                        <div className="flex justify-between text-xl">
                          <span className="drop-shadow">🎹</span>
                          <span className="drop-shadow">💃</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-md bg-slate-950/80 text-amber-200 font-mono text-[11px]">
                            CLAVE 2-3 · BPM 180
                          </span>
                          <span className="text-xl drop-shadow">🏍️</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Top-left persona badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-white font-mono text-[10px] font-semibold tracking-wide border border-white/15 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-sky-400" />
                    {currentPersona.chip}
                  </div>
                </div>

                {/* Portrait Footer Bar */}
                <div className="p-3.5 flex items-center justify-between gap-2 bg-[var(--bg-elevated)]">
                  <div>
                    <div className="text-xs font-semibold text-[var(--fg)] flex items-center gap-1.5">
                      Persona: <span className="text-[var(--accent)]">{currentPersona.label}</span>
                    </div>
                    <p className="text-[11px] text-[var(--fg-soft)] mt-0.5">{currentPersona.caption}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                    {PERSONAS.map((p, idx) => (
                      <span
                        key={p.id}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === personaIdx
                            ? 'w-4 bg-[var(--accent)]'
                            : visitedPersonas.includes(idx)
                              ? 'w-1.5 bg-[var(--accent)]/45'
                              : 'w-1.5 bg-[var(--border-strong)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Credential Stats Ribbon */}
        <motion.div
          initial={{ opacity: 0.94, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {PROFILE.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="surface-card rounded-2xl px-4 py-4 flex flex-col justify-between"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                {stat.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-soft)] mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

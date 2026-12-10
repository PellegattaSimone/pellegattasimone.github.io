import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE, PROJECTS } from '../data/profile';
import { useSite } from '../context/SiteContext';

type LensId = 'profile' | 'hpc' | 'quantum' | 'security' | 'human';

interface FocusLens {
  id: LensId;
  code: string;
  label: string;
  headline: string;
  detail: string;
  accentHex: string;
  imgFilter: string;
  ctaLabel: string;
  actionType: 'section' | 'project';
  target: string;
}

const FOCUS_LENSES: FocusLens[] = [
  {
    id: 'profile',
    code: '01',
    label: 'Overview',
    headline: 'Politecnico di Milano × Aalto',
    detail: 'Double M.Sc. in Cloud & Network Infrastructures and HPC',
    accentHex: '#2563EB',
    imgFilter: 'brightness(1) contrast(1.02)',
    ctaLabel: 'European Map',
    actionType: 'section',
    target: 'journey',
  },
  {
    id: 'hpc',
    code: '02',
    label: 'HPC',
    headline: 'Bare-Metal Systems & Routing',
    detail: 'C / C++ memory-aligned engines · Distributed Java MVC · SWERC ICPC',
    accentHex: '#0284C7',
    imgFilter: 'contrast(1.06) saturate(0.92)',
    ctaLabel: 'Open Movhex Lab',
    actionType: 'project',
    target: 'movhex',
  },
  {
    id: 'quantum',
    code: '03',
    label: 'Quantum',
    headline: 'Order-Finding & Complexity',
    detail: 'Shor’s algorithm study · QFT phase estimation · MATLAB & Python',
    accentHex: '#0891B2',
    imgFilter: 'contrast(1.04) saturate(0.95)',
    ctaLabel: 'Open Shor Lab',
    actionType: 'project',
    target: 'shor',
  },
  {
    id: 'security',
    code: '04',
    label: 'Security',
    headline: 'Co-Founder @ Talonis · CTFs',
    detail: 'Non-destructive OT validation (NIS2 / IEC 62443) · Reply CTF winner',
    accentHex: '#E11D48',
    imgFilter: 'contrast(1.08) saturate(0.84)',
    ctaLabel: 'Inspect Talonis',
    actionType: 'project',
    target: 'talonis',
  },
  {
    id: 'human',
    code: '05',
    label: 'Beyond',
    headline: '5 Languages, Piano & Travel',
    detail: 'IT / EN / ES / DE / FR · Salsa & Bachata · Motorcycles · AVIS & ADMO',
    accentHex: '#D97706',
    imgFilter: 'sepia(0.11) saturate(1.06) contrast(1.02)',
    ctaLabel: 'Beyond Code',
    actionType: 'section',
    target: 'beyond',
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
  const { setTerminalOpen, setActiveProject, pushToast, unlockEgg, theme } = useSite();
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [lensIdx, setLensIdx] = useState(0);
  const [visitedLenses, setVisitedLenses] = useState<number[]>([0]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [clocks, setClocks] = useState(() => ({
    milan: formatCityTime('Europe/Rome'),
    espoo: formatCityTime('Europe/Helsinki'),
  }));

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.rotatingRoles.length);
    }, 3100);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setClocks({
        milan: formatCityTime('Europe/Rome'),
        espoo: formatCityTime('Europe/Helsinki'),
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    let canHover = hoverMq.matches;
    const onHoverChange = () => {
      canHover = hoverMq.matches;
      if (!canHover) {
        pointerRef.current = { x: -1000, y: -1000 };
      }
    };
    hoverMq.addEventListener('change', onHoverChange);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      hoverMq.removeEventListener('change', onHoverChange);
      return;
    }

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

      // On touchscreens (no hover cursor), drift a gentle ambient pulse instead of sticking to tap points
      const useAmbientDrift = !canHover && !reduced && width > 0 && height > 0;
      const focusX = useAmbientDrift
        ? width * (0.5 + 0.36 * Math.cos(t * 0.42))
        : pointerRef.current.x;
      const focusY = useAmbientDrift
        ? height * (0.38 + 0.28 * Math.sin(t * 0.29))
        : pointerRef.current.y;
      const intensityScale = useAmbientDrift ? 0.72 : 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * dx + (row % 2 ? dx / 2 : 0);
          const cy = row * dy;
          const dist = Math.hypot(cx - focusX, cy - focusY);
          const wave = Math.sin(cx * 0.008 + cy * 0.008 - t) * 0.5 + 0.5;
          const proximity = Math.max(0, 1 - dist / 210) * intensityScale;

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
      hoverMq.removeEventListener('change', onHoverChange);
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

  const selectLens = (idx: number) => {
    setLensIdx(idx);
    setVisitedLenses((prev) => {
      const updated = prev.includes(idx) ? prev : [...prev, idx];
      if (updated.length === FOCUS_LENSES.length) {
        unlockEgg('portrait-vibe');
      }
      return updated;
    });
  };

  const handleLensCta = (lens: FocusLens) => {
    if (lens.actionType === 'project') {
      const proj = PROJECTS.find((p) => p.id === lens.target);
      if (proj) setActiveProject(proj);
    } else {
      document.getElementById(lens.target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  const activeLens = FOCUS_LENSES[lensIdx];

  return (
    <section
      id="top"
      className="relative pt-20 pb-12 sm:pt-32 sm:pb-24 overflow-hidden border-b border-[var(--border)]"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        pointerRef.current = { x: -1000, y: -1000 };
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
      />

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
          className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 max-w-full px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[var(--bg-elevated)]/90 border border-[var(--border)] shadow-sm mb-6 sm:mb-8 text-[11px] sm:text-xs font-mono"
        >
          <span className="inline-flex items-center gap-2 text-[var(--fg)] font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Milan, IT ↔ Espoo, FI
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
              <h1 className="font-display text-[2.15rem] sm:text-6xl font-bold tracking-tight leading-[1.06] text-[var(--fg)]">
                Simone Pellegatta
                <span className="block mt-1.5 sm:mt-2 font-serif-accent italic font-normal text-[1.75rem] sm:text-5xl text-gradient">
                  from bare metal to qubits.
                </span>
              </h1>
            </motion.div>

            {/* Morphing Subtitle Pill */}
            <div className="min-h-[2rem] flex items-center gap-2 text-xs sm:text-base font-mono text-[var(--fg-muted)]">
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
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-[var(--btn-bg)] text-white shadow-md hover:brightness-110 transition cursor-pointer"
              >
                Explore Interactive Labs
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono font-semibold text-sm bg-[var(--bg-elevated)] text-[var(--fg)] border border-[var(--border-strong)] hover:border-[var(--accent)] transition cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-[var(--accent)] shrink-0" />
                Launch Shell
              </button>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm bg-[var(--bg-subtle)] text-[var(--fg)] border border-[var(--border)] hover:border-[var(--border-strong)] transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-[var(--accent-warm)] shrink-0" />
                Download CV
              </a>
            </motion.div>

            {/* Social + Quick Copy Row */}
            <div className="flex flex-wrap items-center gap-2 pt-1.5 sm:pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition"
              >
                <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                github.com/{PROFILE.githubHandle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" />
                {PROFILE.linkedinHandle}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-2 sm:py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition cursor-pointer max-w-full"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{PROFILE.email}</span>
                {!copied && <Copy className="w-3 h-3 opacity-60 shrink-0" />}
              </button>
            </div>
          </div>

          {/* Right Editorial Focus-Lens Dossier Card */}
          <motion.div
            initial={{ opacity: 0.94, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 min-w-0 flex flex-col items-center"
          >
            <div
              className="relative w-full max-w-[376px]"
              style={{ perspective: '1000px' }}
              onPointerMove={handlePortraitMove}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              {/* Crisp precision framing accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[26px] border border-dashed transition-colors duration-500 opacity-55"
                style={{ borderColor: activeLens.accentHex }}
              />

              <motion.div
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                className="relative rounded-2xl overflow-hidden surface-card"
              >
                {/* Top dynamic hairline bar */}
                <div
                  className="h-1 w-full transition-colors duration-500"
                  style={{ backgroundColor: activeLens.accentHex }}
                />

                {/* Unobstructed Studio Portrait (Click to cycle focus lens) */}
                <button
                  type="button"
                  onClick={() => selectLens((lensIdx + 1) % FOCUS_LENSES.length)}
                  className="group relative block w-full aspect-square overflow-hidden bg-[var(--bg-subtle)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  aria-label={`Portrait of Simone Pellegatta — focus lens: ${activeLens.label}. Click to cycle focus lenses.`}
                >
                  <img
                    src="/simone.jpg"
                    alt="Simone Pellegatta"
                    width={460}
                    height={460}
                    fetchPriority="high"
                    style={{ filter: activeLens.imgFilter }}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.015]"
                  />

                  {/* Subtle Optical Corner Registration Ticks (perimeter only, face always 100% clean) */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-3">
                    <span
                      className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 transition-colors duration-500 opacity-75"
                      style={{ borderColor: activeLens.accentHex }}
                    />
                    <span
                      className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 transition-colors duration-500 opacity-75"
                      style={{ borderColor: activeLens.accentHex }}
                    />
                    <span
                      className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 transition-colors duration-500 opacity-75"
                      style={{ borderColor: activeLens.accentHex }}
                    />
                    <span
                      className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 transition-colors duration-500 opacity-75"
                      style={{ borderColor: activeLens.accentHex }}
                    />
                  </div>

                  {/* Subtle top-left editorial index pill */}
                  <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-white font-mono text-[10px] font-semibold tracking-wider border border-white/15 flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                      style={{ backgroundColor: activeLens.accentHex }}
                    />
                    LENS {activeLens.code} · {activeLens.label.toUpperCase()}
                  </div>
                </button>

                {/* Editorial Dossier Panel */}
                <div className="p-4 bg-[var(--bg-elevated)] space-y-3">
                  {/* Minimal Focus Lens Tabs */}
                  <div
                    role="tablist"
                    aria-label="Focus dimensions"
                    className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)]"
                  >
                    {FOCUS_LENSES.map((lens, idx) => {
                      const isSelected = idx === lensIdx;
                      return (
                        <button
                          key={lens.id}
                          role="tab"
                          aria-selected={isSelected}
                          type="button"
                          onClick={() => selectLens(idx)}
                          className={`py-2 sm:py-1.5 px-1 rounded-lg font-mono text-[10px] font-semibold transition cursor-pointer truncate ${
                            isSelected
                              ? 'bg-[var(--bg-elevated)] text-[var(--fg)] shadow-sm border border-[var(--border-strong)]'
                              : 'text-[var(--fg-soft)] hover:text-[var(--fg)]'
                          }`}
                        >
                          {lens.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Focus Metadata + Contextual Jump */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeLens.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-start justify-between gap-2.5 min-h-[54px]"
                    >
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[var(--fg)] leading-snug">
                          {activeLens.headline}
                        </div>
                        <p className="text-[11px] text-[var(--fg-muted)] mt-0.5 leading-relaxed">
                          {activeLens.detail}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLensCta(activeLens)}
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-mono text-[10px] font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] hover:border-[var(--accent)] text-[var(--fg)] hover:text-[var(--accent)] transition cursor-pointer"
                        title={activeLens.ctaLabel}
                      >
                        <span>{activeLens.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  </AnimatePresence>

                  {/* Minimal Visited Progress Hairline */}
                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] font-mono text-[10px] text-[var(--fg-soft)]">
                    <span>Tap portrait or tabs to shift focus</span>
                    <span>
                      {visitedLenses.length}/{FOCUS_LENSES.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Engineering Focus Pillars */}
        <motion.div
          initial={{ opacity: 0.94, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {PROFILE.focusPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="surface-card rounded-2xl px-4 py-4 flex flex-col justify-between"
            >
              <span className="font-display text-base font-bold tracking-tight text-[var(--fg)]">
                {pillar.title}
              </span>
              <span className="text-xs text-[var(--fg-muted)] mt-1 leading-relaxed">
                {pillar.detail}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass, MapPin, Pause, Play, Stamp } from 'lucide-react';
import { JOURNEY_STOPS, type JourneyStop } from '../data/profile';

const TAG_STYLES: Record<JourneyStop['tag'], string> = {
  Roots: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
  Degree: 'bg-blue-500/15 text-blue-600 dark:text-sky-300 border-blue-500/30',
  Exchange: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  Competition: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
  Program: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  Work: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
};

function curveBetween(a: JourneyStop, b: JourneyStop): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  const lift = Math.min(44, Math.max(14, dist * 0.22));
  const nx = -dy / (dist || 1);
  const ny = dx / (dist || 1);
  return `M ${a.x} ${a.y} Q ${mx + nx * lift} ${my + ny * lift} ${b.x} ${b.y}`;
}

export const EuropeJourneyMap: React.FC = () => {
  const ordered = useMemo(() => [...JOURNEY_STOPS].sort((a, b) => a.order - b.order), []);
  const [selectedIdx, setSelectedIdx] = useState(ordered.length - 1); // Start on Aalto / Espoo highlight
  const [playing, setPlaying] = useState(false);

  const selected = ordered[selectedIdx];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setSelectedIdx((prev) => {
        if (prev >= ordered.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing, ordered.length]);

  const handleToggleTour = () => {
    if (playing) {
      setPlaying(false);
    } else {
      setSelectedIdx(0);
      setPlaying(true);
    }
  };

  return (
    <section id="journey" className="py-16 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-2">
              European Mobility &amp; Passport
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
              Five universities,{' '}
              <span className="font-serif-accent italic font-normal text-gradient">
                one curious trajectory.
              </span>
            </h2>
            <p className="text-[var(--fg-muted)] mt-2 max-w-2xl text-sm sm:text-base">
              Tap any European beacon or play the chronological route to trace my journey from Oggiono &amp; Milan
              through Mallorca, Luxembourg, Pisa, Delft, Patras, and up to Helsinki/Espoo.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleTour}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--btn-bg)] text-white shadow-sm hover:brightness-110 transition cursor-pointer shrink-0"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Pause Tour' : 'Play Journey Tour'}
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Stylized Europe Map */}
          <div className="lg:col-span-7 min-w-0 surface-card rounded-3xl p-4 sm:p-5 relative overflow-hidden">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-soft)]">
                <Compass className="w-3.5 h-3.5 text-[var(--accent)]" />
                EUR-NODE TOPOLOGY · 38°N–61°N
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-soft)]">
                STOP {selected.order}/{ordered.length}
              </span>
            </div>

            <div className="relative w-full aspect-[800/540] rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] overflow-hidden">
              <svg
                viewBox="0 0 800 560"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive European academic and work journey map of Simone Pellegatta"
              >
                {/* Latitude / Longitude Blueprint Grid */}
                <g stroke="var(--border)" strokeWidth="0.7" opacity="0.55">
                  {[100, 200, 300, 400, 500, 600, 700].map((x) => (
                    <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={560} strokeDasharray="3 5" />
                  ))}
                  {[100, 200, 300, 400, 500].map((y) => (
                    <line key={`h-${y}`} x1={0} y1={y} x2={800} y2={y} strokeDasharray="3 5" />
                  ))}
                </g>

                {/* Stylized Geographic Silhouettes of Europe */}
                <g
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                >
                  {/* Iberia + France + Benelux + Germany + Central/Eastern Europe */}
                  <path d="M 148 415 L 185 398 L 245 405 L 265 385 L 242 355 L 210 330 L 228 302 L 268 286 L 296 244 L 326 232 L 352 216 L 395 218 L 448 228 L 512 222 L 560 250 L 580 315 L 550 368 L 518 386 L 478 394 L 440 375 L 402 365 L 368 358 L 336 376 L 302 384 L 270 402 L 258 440 L 222 478 L 170 486 L 146 462 Z" />
                  {/* Balearic Islands (Mallorca) */}
                  <path d="M 277 446 L 292 442 L 295 454 L 281 458 Z" />
                  {/* Italy Peninsula + Sicily */}
                  <path d="M 352 362 L 388 358 L 412 378 L 434 408 L 462 442 L 486 458 L 474 476 L 456 468 L 446 488 L 432 486 L 424 452 L 396 420 L 374 396 L 354 378 Z" />
                  <path d="M 412 496 L 442 496 L 436 516 L 408 510 Z" />
                  {/* UK & Ireland */}
                  <path d="M 218 205 L 246 196 L 260 236 L 270 272 L 236 282 L 216 266 L 224 236 Z" />
                  <path d="M 188 228 L 208 226 L 208 256 L 186 254 Z" />
                  {/* Balkans & Greece */}
                  <path d="M 476 392 L 526 392 L 566 416 L 584 446 L 564 472 L 568 504 L 542 512 L 528 486 L 512 456 L 494 426 Z" />
                  {/* Scandinavia & Finland */}
                  <path d="M 380 146 L 412 90 L 460 54 L 502 52 L 538 72 L 566 108 L 562 152 L 520 162 L 496 142 L 472 178 L 432 192 L 408 164 L 384 176 Z" />
                  {/* Denmark */}
                  <path d="M 374 198 L 394 196 L 398 218 L 376 218 Z" />
                </g>

                {/* Subtle Country Watermarks */}
                <g
                  fill="var(--fg-soft)"
                  opacity="0.35"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  <text x="195" y="458">ES</text>
                  <text x="266" y="334">FR</text>
                  <text x="366" y="280">DE</text>
                  <text x="415" y="422">IT</text>
                  <text x="530" y="454">GR</text>
                  <text x="524" y="102">FI</text>
                </g>

                {/* Chronological Route Arcs */}
                <g fill="none">
                  {ordered.slice(0, -1).map((stop, idx) => {
                    const next = ordered[idx + 1];
                    const isPassed = idx < selectedIdx;
                    const isCurrentLeg = idx === selectedIdx - 1;
                    return (
                      <path
                        key={`${stop.id}-${next.id}`}
                        d={curveBetween(stop, next)}
                        stroke={isCurrentLeg ? 'var(--accent-warm)' : isPassed ? 'var(--accent)' : 'var(--border-strong)'}
                        strokeWidth={isCurrentLeg ? 2.6 : isPassed ? 1.8 : 1.1}
                        strokeDasharray={isCurrentLeg ? '7 5' : isPassed ? '5 4' : '3 5'}
                        opacity={isCurrentLeg ? 1 : isPassed ? 0.72 : 0.4}
                        className={isCurrentLeg ? 'animate-dash-flow' : undefined}
                      />
                    );
                  })}
                </g>

                {/* Clickable City Beacons */}
                {ordered.map((stop, idx) => {
                  const isActive = idx === selectedIdx;
                  const isKeyHub = stop.id === 'milan' || stop.id === 'espoo';
                  return (
                    <g
                      key={stop.id}
                      transform={`translate(${stop.x}, ${stop.y})`}
                      onClick={() => {
                        setPlaying(false);
                        setSelectedIdx(idx);
                      }}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={`${stop.city}, ${stop.country} — ${stop.institution}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setPlaying(false);
                          setSelectedIdx(idx);
                        }
                      }}
                    >
                      {/* Generous invisible touch hit-area for thumb accuracy on mobile */}
                      <circle r="19" fill="transparent" />
                      {isActive && (
                        <circle
                          r="17"
                          fill="var(--accent-warm)"
                          opacity="0.22"
                          className="animate-pulse-ring"
                        />
                      )}
                      <circle
                        r={isActive ? 9 : isKeyHub ? 6.5 : 5.2}
                        fill={isActive ? 'var(--accent-warm)' : isKeyHub ? 'var(--accent)' : 'var(--bg-elevated)'}
                        stroke={isActive ? '#ffffff' : 'var(--accent)'}
                        strokeWidth={isActive ? 2.5 : 2}
                      />
                      {/* Smart Label placement so overlapping Northern Italy pins stay super clean */}
                      {(isActive || isKeyHub || stop.id === 'luxembourg' || stop.id === 'delft' || stop.id === 'patras' || stop.id === 'mallorca') && (
                        <g
                          transform={`translate(${
                            stop.id === 'mallorca' || stop.id === 'delft' || stop.id === 'genoa'
                              ? -14
                              : 12
                          }, ${stop.id === 'milan' ? -10 : stop.id === 'oggiono' ? -14 : 4})`}
                        >
                          <text
                            textAnchor={
                              stop.id === 'mallorca' || stop.id === 'delft' || stop.id === 'genoa'
                                ? 'end'
                                : 'start'
                            }
                            fill={isActive ? 'var(--fg)' : 'var(--fg-muted)'}
                            fontSize={isActive ? '12' : '10.5'}
                            fontWeight={isActive ? '700' : '600'}
                            fontFamily="Space Grotesk, sans-serif"
                          >
                            {stop.id === 'mallorca' ? 'Mallorca' : stop.city.split(' ')[0]}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Stop Pills — horizontal swipe strip on mobile */}
            <div className="mt-3 flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-1.5 pb-1">
              {ordered.map((stop, idx) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setSelectedIdx(idx);
                  }}
                  className={`shrink-0 px-2.5 py-1.5 sm:py-1 rounded-lg font-mono text-[11px] transition cursor-pointer border ${
                    idx === selectedIdx
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)] font-semibold'
                      : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)] border-[var(--border)] hover:text-[var(--fg)]'
                  }`}
                >
                  {stop.countryCode} · {stop.id === 'mallorca' ? 'Mallorca' : stop.city.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Right Boarding Pass / Passport Stamp Card */}
          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.article
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="surface-card rounded-3xl p-6 flex-1 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Passport Stamp Watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 -right-2 rotate-12 opacity-15"
                >
                  <div className="border-4 border-dashed border-[var(--accent-warm)] rounded-2xl px-4 py-2 font-mono text-xs font-extrabold tracking-widest text-[var(--accent-warm)]">
                    {selected.stampLabel}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${TAG_STYLES[selected.tag]}`}
                    >
                      <Stamp className="w-3 h-3" />
                      {selected.stampLabel}
                    </span>
                    <span className="font-mono text-xs text-[var(--fg-soft)]">{selected.period}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {selected.city}, {selected.country}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[var(--fg)] leading-tight">
                    {selected.institution}
                  </h3>
                  <p className="text-sm font-medium text-[var(--fg-muted)] mt-1">{selected.role}</p>

                  <div className="mt-5 p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)]">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-soft)] mb-1">
                      Highlight
                    </span>
                    <span className="text-sm font-semibold text-[var(--fg)]">{selected.highlight}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">{selected.story}</p>
                </div>

                {/* Boarding Pass Footer Controls */}
                <div className="mt-6 pt-4 border-t border-dashed border-[var(--border-strong)] flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[var(--fg-soft)]">
                    LEG {String(selected.order).padStart(2, '0')} / {String(ordered.length).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setSelectedIdx((i) => (i - 1 + ordered.length) % ordered.length);
                      }}
                      className="inline-flex items-center justify-center h-10 w-10 sm:h-9 sm:w-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] transition cursor-pointer"
                      aria-label="Previous stop"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setSelectedIdx((i) => (i + 1) % ordered.length);
                      }}
                      className="inline-flex items-center justify-center h-10 w-10 sm:h-9 sm:w-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] transition cursor-pointer"
                      aria-label="Next stop"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

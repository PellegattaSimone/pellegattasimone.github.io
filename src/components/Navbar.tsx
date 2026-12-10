import React, { useEffect, useRef, useState } from 'react';
import { FileText, Menu, Moon, Sparkles, Sun, Terminal, Trophy, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'skills', label: 'Skills' },
  { id: 'beyond', label: 'Beyond Code' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const {
    theme,
    cycleTheme,
    unlockedCoreCount,
    bonusUnlocked,
    totalEggs,
    setTerminalOpen,
    setCvOpen,
    setEggModalOpen,
    setPocketPadOpen,
  } = useSite();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('top');
  const [scrollProgress, setScrollProgress] = useState(0);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressedRef = useRef(false);

  const clearThemeLongPress = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleThemePointerDown = () => {
    longPressedRef.current = false;
    clearThemeLongPress();
    longPressTimerRef.current = window.setTimeout(() => {
      longPressedRef.current = true;
      longPressTimerRef.current = null;
      try {
        navigator.vibrate?.(20);
      } catch {
        // ignore
      }
      setPocketPadOpen(true);
    }, 500);
  };

  const handleThemeClick = () => {
    if (longPressedRef.current) {
      longPressedRef.current = false;
      return;
    }
    cycleTheme();
  };

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="glass-nav fixed top-0 inset-x-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
          aria-label="Simone Pellegatta — Back to top"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-code)] text-white font-display font-bold text-sm tracking-tight border border-[var(--border-strong)] group-hover:scale-105 transition-transform">
            SP
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg)]" />
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-bold text-sm tracking-tight text-[var(--fg)]">
              Simone Pellegatta
            </span>
            <span className="font-mono text-[10px] text-[var(--fg-soft)]">
              simonepellegatta.com
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-8 px-2.5 rounded-lg text-xs font-mono font-medium bg-[var(--bg-subtle)] hover:bg-[var(--accent-soft)] text-[var(--fg)] hover:text-[var(--accent)] border border-[var(--border)] transition-colors cursor-pointer"
            title="Open SimoneOS Terminal (Ctrl+K / Cmd+K)"
            aria-label="Open SimoneOS interactive shell"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Shell</span>
            <kbd className="hidden md:inline-block px-1 py-0.2 rounded bg-[var(--bg-elevated)] border border-[var(--border)] text-[10px] text-[var(--fg-soft)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setCvOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-medium bg-[var(--bg-subtle)] hover:bg-[var(--accent-soft)] text-[var(--fg)] hover:text-[var(--accent)] border border-[var(--border)] transition-colors cursor-pointer"
            title="Quick-view & print CV"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={() => setEggModalOpen(true)}
            className="inline-flex items-center gap-1.5 h-9 sm:h-8 px-2.5 rounded-lg text-xs font-mono font-semibold bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] border border-[var(--accent-warm)]/25 hover:brightness-110 transition cursor-pointer"
            title="Easter Egg Trophy Hunter"
            aria-label={`Easter eggs found: ${unlockedCoreCount} of ${totalEggs}${bonusUnlocked ? ' plus bonus mission' : ''}`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>
              {unlockedCoreCount}/{totalEggs}
              {bonusUnlocked ? ' ★' : ''}
            </span>
          </button>

          <button
            type="button"
            onPointerDown={handleThemePointerDown}
            onPointerUp={clearThemeLongPress}
            onPointerLeave={clearThemeLongPress}
            onPointerCancel={clearThemeLongPress}
            onContextMenu={(e) => e.preventDefault()}
            onClick={handleThemeClick}
            className="inline-flex items-center justify-center h-9 w-9 sm:h-8 sm:w-8 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer select-none"
            title={`Theme: ${theme} (tap to switch, hold for SP-80 pad)`}
            aria-label="Toggle color theme (or hold to open pocket controller)"
          >
            {theme === 'quantum' ? (
              <Sparkles className="w-4 h-4 text-[var(--accent)]" />
            ) : theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-9 w-9 sm:h-8 sm:w-8 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full transition-[width] duration-100"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-warm))',
          }}
        />
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  activeId === item.id
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                    : 'text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 pt-2 border-t border-[var(--border)] grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setTerminalOpen(true);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-mono font-semibold text-[var(--fg)] bg-[var(--bg-subtle)] border border-[var(--border)] cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
                Open Shell
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCvOpen(true);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-[var(--fg)] bg-[var(--bg-subtle)] border border-[var(--border)] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--accent-warm)]" />
                CV (PDF)
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

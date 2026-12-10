import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { EASTER_EGGS, PROJECTS, type ProjectItem } from '../data/profile';

export type ThemeMode = 'light' | 'dark' | 'quantum';

export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone?: 'info' | 'success' | 'egg';
}

interface SiteContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  cycleTheme: () => void;
  unlockedEggs: string[];
  unlockedCoreCount: number;
  bonusUnlocked: boolean;
  unlockEgg: (id: string) => void;
  totalEggs: number;
  toasts: ToastItem[];
  pushToast: (title: string, description?: string, tone?: ToastItem['tone']) => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  cvOpen: boolean;
  setCvOpen: (open: boolean) => void;
  eggModalOpen: boolean;
  setEggModalOpen: (open: boolean) => void;
  pocketPadOpen: boolean;
  setPocketPadOpen: (open: boolean) => void;
  activeProject: ProjectItem | null;
  setActiveProject: (project: ProjectItem | null) => void;
  triggerConfetti: () => void;
  confettiBurstId: number;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

const TOUCH_KONAMI_SEQUENCE = ['U', 'U', 'D', 'D', 'L', 'R', 'L', 'R', 'T', 'T'];

const CORE_EGGS = EASTER_EGGS.filter((e) => !e.bonus);
const CORE_EGG_IDS = new Set(CORE_EGGS.map((e) => e.id));

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem('sp-theme') as ThemeMode | null;
      if (stored === 'light' || stored === 'dark' || stored === 'quantum') return stored;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [unlockedEggs, setUnlockedEggs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('sp-eggs');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [eggModalOpen, setEggModalOpen] = useState(false);
  const [pocketPadOpen, setPocketPadOpen] = useState(false);
  const [activeProjectState, setActiveProjectState] = useState<ProjectItem | null>(() => {
    try {
      const m = window.location.hash.match(/^#lab=([a-z0-9-]+)$/i);
      if (m) {
        return PROJECTS.find((p) => p.id.toLowerCase() === m[1].toLowerCase()) ?? null;
      }
    } catch {
      // ignore
    }
    return null;
  });
  const [confettiBurstId, setConfettiBurstId] = useState(0);

  const setActiveProject = useCallback((project: ProjectItem | null) => {
    setActiveProjectState(project);
    try {
      if (project) {
        const targetHash = `#lab=${project.id}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, '', targetHash);
        }
      } else if (window.location.hash.startsWith('#lab=')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // ignore history errors
    }
  }, []);

  // Sync deep-link hash changes (#lab=<project-id>)
  useEffect(() => {
    const onHashChange = () => {
      const m = window.location.hash.match(/^#lab=([a-z0-9-]+)$/i);
      if (m) {
        const found = PROJECTS.find((p) => p.id.toLowerCase() === m[1].toLowerCase()) ?? null;
        setActiveProjectState(found);
      } else {
        setActiveProjectState(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeProject = activeProjectState;

  const toastCounter = useRef(0);
  const konamiIndex = useRef(0);
  const touchKonamiIndex = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; t: number; multi: boolean } | null>(null);

  const pushToast = useCallback((title: string, description?: string, tone: ToastItem['tone'] = 'info') => {
    const id = ++toastCounter.current;
    setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const triggerConfetti = useCallback(() => {
    setConfettiBurstId((c) => c + 1);
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    try {
      localStorage.setItem('sp-theme', next);
    } catch {
      // ignore storage failure
    }
  }, []);

  const cycleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : prev === 'dark' ? 'light' : 'light';
      try {
        localStorage.setItem('sp-theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const unlockEgg = useCallback(
    (id: string) => {
      const def = EASTER_EGGS.find((e) => e.id === id);
      if (!def) return;
      setUnlockedEggs((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        try {
          localStorage.setItem('sp-eggs', JSON.stringify(next));
        } catch {
          // ignore
        }
        const coreFound = next.filter((eggId) => CORE_EGG_IDS.has(eggId)).length;
        if (def.bonus) {
          pushToast(`Bonus Mission Completed: ${def.title} ★`, def.unlockedMessage, 'egg');
        } else if (coreFound === CORE_EGGS.length && !next.includes('movhex-max')) {
          pushToast(
            `All ${CORE_EGGS.length}/${CORE_EGGS.length} Found — Bonus Unlocked!`,
            `${def.unlockedMessage} Check the Trophy Case for a hidden Bonus Mission.`,
            'egg'
          );
        } else {
          pushToast(
            `Easter Egg Unlocked: ${def.title} (${coreFound}/${CORE_EGGS.length})`,
            def.unlockedMessage,
            'egg'
          );
        }
        triggerConfetti();
        return next;
      });
    },
    [pushToast, triggerConfetti]
  );

  // Sync DOM theme attributes
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark' || theme === 'quantum') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Console welcome + CTF hint for DevTools explorers
  useEffect(() => {
    console.log(
      '%c⚡ SIMONE PELLEGATTA — simonepellegatta.com',
      'font-size: 16px; font-weight: 800; color: #38bdf8; background: #0f172a; padding: 8px 14px; border-radius: 8px;'
    );
    console.log(
      '%cInspecting the console? Nice CTF instincts!\nDecode this Base64 clue: U1B7bTN0NGxfdDBfcXU0bnR1bV8yMDI2fQ==\nThen press Ctrl+K (or Cmd+K) on the site and run: flag <decoded>',
      'font-family: monospace; font-size: 12px; color: #94a3b8;'
    );
  }, []);

  // Global hotkeys: Ctrl/Cmd+K for Terminal, Escape to close modals, Konami code (allowed everywhere outside text inputs!)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((o) => !o);
        return;
      }

      if (e.key === 'Escape') {
        if (pocketPadOpen) setPocketPadOpen(false);
        else if (activeProject) setActiveProject(null);
        else if (terminalOpen) setTerminalOpen(false);
        else if (cvOpen) setCvOpen(false);
        else if (eggModalOpen) setEggModalOpen(false);
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const expected = KONAMI_SEQUENCE[konamiIndex.current];
      if (e.key === expected || e.key.toLowerCase() === expected) {
        konamiIndex.current += 1;
        if (konamiIndex.current === KONAMI_SEQUENCE.length) {
          konamiIndex.current = 0;
          setTheme('quantum');
          unlockEgg('konami');
        }
      } else {
        konamiIndex.current = e.key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, cvOpen, eggModalOpen, pocketPadOpen, setActiveProject, setTheme, terminalOpen, unlockEgg]);

  // Mobile Touch-Swipe Konami Detector: ↑ ↑ ↓ ↓ ← → ← → + Tap Tap (allowed on mission page too!)
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (pocketPadOpen) return;
      if (e.touches.length > 1) {
        if (touchStartRef.current) touchStartRef.current.multi = true;
        return;
      }
      const t = e.touches[0];
      touchStartRef.current = { x: t.clientX, y: t.clientY, t: Date.now(), multi: false };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1 && touchStartRef.current) {
        touchStartRef.current.multi = true;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || start.multi || pocketPadOpen) return;

      const changed = e.changedTouches[0];
      if (!changed) return;

      const dx = changed.clientX - start.x;
      const dy = changed.clientY - start.y;
      const dt = Date.now() - start.t;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      let token: string | null = null;
      if (absX < 16 && absY < 16 && dt < 350) {
        token = 'T';
      } else if (dt < 900 && Math.max(absX, absY) >= 34) {
        if (absY > absX * 1.25) {
          token = dy < 0 ? 'U' : 'D';
        } else if (absX > absY * 1.25) {
          token = dx < 0 ? 'L' : 'R';
        }
      }

      if (!token) return;

      const expected = TOUCH_KONAMI_SEQUENCE[touchKonamiIndex.current];
      if (token === expected) {
        touchKonamiIndex.current += 1;
        if (touchKonamiIndex.current === TOUCH_KONAMI_SEQUENCE.length) {
          touchKonamiIndex.current = 0;
          setTheme('quantum');
          unlockEgg('konami');
        }
      } else {
        touchKonamiIndex.current = token === TOUCH_KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [pocketPadOpen, setTheme, unlockEgg]);

  const unlockedCoreCount = useMemo(
    () => unlockedEggs.filter((eggId) => CORE_EGG_IDS.has(eggId)).length,
    [unlockedEggs]
  );
  const bonusUnlocked = unlockedEggs.includes('movhex-max');

  const value = useMemo<SiteContextValue>(
    () => ({
      theme,
      setTheme,
      cycleTheme,
      unlockedEggs,
      unlockedCoreCount,
      bonusUnlocked,
      unlockEgg,
      totalEggs: CORE_EGGS.length,
      toasts,
      pushToast,
      terminalOpen,
      setTerminalOpen,
      cvOpen,
      setCvOpen,
      eggModalOpen,
      setEggModalOpen,
      pocketPadOpen,
      setPocketPadOpen,
      activeProject,
      setActiveProject,
      triggerConfetti,
      confettiBurstId,
    }),
    [
      theme,
      setTheme,
      cycleTheme,
      unlockedEggs,
      unlockedCoreCount,
      bonusUnlocked,
      unlockEgg,
      toasts,
      pushToast,
      terminalOpen,
      cvOpen,
      eggModalOpen,
      pocketPadOpen,
      activeProject,
      setActiveProject,
      triggerConfetti,
      confettiBurstId,
    ]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
};

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

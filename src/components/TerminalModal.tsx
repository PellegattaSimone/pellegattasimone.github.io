import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { AWARDS, PROFILE, PROJECTS, SPOKEN_LANGUAGES } from '../data/profile';
import { useSite } from '../context/SiteContext';

interface TermLine {
  id: number;
  kind: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const SECRET_FLAG = 'SP{m3t4l_t0_qu4ntum_2026}';

const HTML_HEAD_SNIPPET = [
  '<!doctype html>',
  '<html lang="en">',
  '  <head>',
  '    <meta charset="UTF-8" />',
  '    <!--',
  '      Hello curious inspector!',
  '      Looking for a CTF flag? Clue:',
  '      Base64 -> U1B7bTN0NGxfdDBfcXU0bnR1bV8yMDI2fQ==',
  '      Decode it (e.g. `base64 -d <clue>`) and run:',
  '      > flag <decoded_flag>',
  '    -->',
  '    <title>Simone Pellegatta — Cloud, HPC & Quantum</title>',
  '  </head>',
].join('\n');

function decodeBase64Token(token: string): string | null {
  const cleaned = token.trim().replace(/^['"]|['"]$/g, '');
  if (!cleaned) return null;
  try {
    return window.atob(cleaned);
  } catch {
    return null;
  }
}

const COMMAND_GROUPS: readonly (readonly string[])[] = [
  ['neofetch', 'whoami'],
  ['projects', 'awards', 'languages'],
  ['open movhex', 'open shor', 'open talonis', 'open packron', 'open mesos'],
  ['factor 35', 'factor 91', 'factor 77'],
  ['ping milan', 'ping espoo', 'traceroute aalto'],
  ['ls -la', 'cat index.html', 'head index.html', 'curl simonepellegatta.com', 'view-source'],
  ['bench'],
  ['matrix'],
  ['cv'],
  ['ctf'],
];

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function rollSuggestions(): { chips: string[]; placeholders: string[] } {
  const groups = [...COMMAND_GROUPS];
  for (let i = groups.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [groups[i], groups[j]] = [groups[j], groups[i]];
  }
  const picked = groups.map((group) => pickRandom(group));
  return {
    chips: [...picked.slice(0, 5), 'help'],
    placeholders: picked.slice(5, 8),
  };
}

function factorInt(n: number): string {
  if (!Number.isInteger(n) || n < 4 || n > 1000000) {
    return 'Usage: factor <integer between 4 and 1000000>';
  }
  const factors: number[] = [];
  let rem = n;
  for (let d = 2; d * d <= rem; d++) {
    while (rem % d === 0) {
      factors.push(d);
      rem /= d;
    }
  }
  if (rem > 1) factors.push(rem);
  return factors.length === 1
    ? `${n} is prime (no non-trivial factors).`
    : `[SHOR-SIM] ${n} = ${factors.join(' × ')}  (collapsed in 0.42 ms)`;
}

export const TerminalModal: React.FC = () => {
  const {
    terminalOpen,
    setTerminalOpen,
    setTheme,
    setCvOpen,
    setPocketPadOpen,
    setActiveProject,
    unlockedEggs,
    unlockEgg,
  } = useSite();

  const quantumUnlocked = unlockedEggs.includes('konami');

  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, kind: 'accent', text: 'SimoneOS v2026.12 — Interactive Shell (simonepellegatta.com)' },
    { id: 2, kind: 'output', text: 'Type `help` for commands, `open movhex` for a lab, `bench` for a latency test, or `ctf`.' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [suggestions, setSuggestions] = useState(rollSuggestions);

  // Hidden terminal interactive modes: 'bench' reaction latency game & 'matrix' hex rain
  const [benchState, setBenchState] = useState<'idle' | 'waiting' | 'go'>('idle');
  const benchStartRef = useRef<number>(0);
  const benchTimerRef = useRef<number | null>(null);
  const bestBenchRef = useRef<number | null>(null);
  const [matrixActive, setMatrixActive] = useState(false);

  const counterRef = useRef(10);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      setSuggestions(rollSuggestions());
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else if (benchTimerRef.current) {
      window.clearTimeout(benchTimerRef.current);
      benchTimerRef.current = null;
      setBenchState('idle');
      setMatrixActive(false);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  // Brief 3.5-second hex/qubit rain inside terminal when `matrix` is run
  useEffect(() => {
    if (!matrixActive) return;
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width));
    canvas.height = Math.max(180, Math.floor(rect.height));

    const chars = '01ABCDEF|ψ⟩⟩λ∑';
    const fontSize = 13;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -18));

    let raf = 0;
    const draw = () => {
      ctx.fillStyle = 'rgba(6, 10, 18, 0.16)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#38bdf8';
      ctx.font = `${fontSize}px JetBrains Mono, monospace`;
      for (let i = 0; i < drops.length; i++) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.96) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const stopTimer = window.setTimeout(() => setMatrixActive(false), 3500);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(stopTimer);
    };
  }, [matrixActive]);

  const pushLines = (entries: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: ++counterRef.current })),
    ]);
  };

  const handleBenchTrigger = () => {
    if (benchState === 'waiting') {
      if (benchTimerRef.current) window.clearTimeout(benchTimerRef.current);
      benchTimerRef.current = null;
      setBenchState('idle');
      pushLines([{ kind: 'error', text: '[BENCH] False start! Wait for `>>> SIGNAL: GO! <<<` before pressing Enter.' }]);
      return;
    }
    if (benchState === 'go') {
      const elapsed = Math.round(performance.now() - benchStartRef.current);
      setBenchState('idle');
      const isBest = bestBenchRef.current === null || elapsed < bestBenchRef.current;
      if (isBest) bestBenchRef.current = elapsed;
      const comparison =
        elapsed < 220
          ? 'Faster than a Milan → New York round-trip!'
          : elapsed < 320
            ? 'Solid reflexes — right around a cross-ocean TCP handshake.'
            : 'Room to shave a few milliseconds off the critical path!';
      pushLines([
        {
          kind: 'accent',
          text: [
            `[BENCH] Human I/O latency: ${elapsed} ms  (session best: ${bestBenchRef.current} ms)`,
            `        Ref: L1 cache ~0.000001 ms · Milan→Espoo ~14.2 ms · You: ${elapsed} ms`,
            `        ${comparison}`,
          ].join('\n'),
        },
      ]);
    }
  };

  const runCommand = (raw: string) => {
    if (benchState !== 'idle') {
      handleBenchTrigger();
      return;
    }

    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((h) => [cmd, ...h.slice(0, 30)]);
    setHistIdx(-1);
    pushLines([{ kind: 'input', text: `visitor@simone:~$ ${cmd}` }]);

    // Support `echo <b64> | base64 -d` pipelines for mobile CTF players
    const pipeMatch = cmd.match(/^echo\s+(.+?)\s*\|\s*base64\s+(?:-d|-D|--decode)\s*$/i);
    if (pipeMatch) {
      const decoded = decodeBase64Token(pipeMatch[1]);
      if (decoded !== null) {
        pushLines([{ kind: 'accent', text: decoded }]);
      } else {
        pushLines([{ kind: 'error', text: 'base64: invalid input' }]);
      }
      return;
    }

    const parts = cmd.split(/\s+/);
    const base = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    switch (base) {
      case 'help':
        pushLines([
          {
            kind: 'output',
            text: [
              'Available commands:',
              '  whoami              Profile summary',
              '  neofetch            System & academic telemetry',
              '  projects / ls       List projects & labs (or `ls -la`, `cat <file>`)',
              '  open <id>           Launch a project lab (talonis, packron, movhex, shor, mesos, asl, typed, naopoint)',
              '  factor <n>          Run fast factorization on integer n',
              '  traceroute <host>   Trace European academic network hops (e.g. `traceroute aalto`)',
              '  bench               Play mini HPC human-latency reaction benchmark',
              '  matrix              Run brief hex/qubit rain inside the terminal',
              '  awards              List honors & competitions',
              '  languages           Show spoken languages (CEFR)',
              `  theme <mode>        Switch theme: light | dark${quantumUnlocked ? ' | quantum' : ''}`,
              '  cv                  Open original CV PDF viewer',
              '  ctf                 View hidden Capture-The-Flag challenge',
              '  base64 -d <str>     Decode a Base64 string',
              '  flag <SP{...}>      Submit a CTF flag',
              '  sudo <cmd>          Run a privileged command',
              '  clear / exit        Clear or close shell',
            ].join('\n'),
          },
        ]);
        break;

      case 'whoami':
        pushLines([
          {
            kind: 'output',
            text: `${PROFILE.name} — Double M.Sc. student in Cloud & Network Infrastructures and HPC (Politecnico di Milano & Aalto University), Co-Founder @ Talonis.`,
          },
        ]);
        break;

      case 'neofetch':
        pushLines([
          {
            kind: 'accent',
            text: [
              '    _____ ____     simone@simonepellegatta.com',
              '   / ___// __ \\    ---------------------------',
              '   \\__ \\/ /_/ /    Degree:    Double M.Sc. Cloud & HPC',
              '  ___/ / ____/     Schools:   PoliMi (IT) × Aalto (FI)',
              ' /____/_/          Venture:   Co-Founder @ Talonis (OT Security)',
              '                   Stack:     C, C++, Python, Java, TS, PHP, MATLAB',
              '                   Interests: HPC, Quantum, Distributed Systems, CTF',
              '                   Spoken:    IT, EN (C1), ES (B2), DE (B1), FR (A2)',
            ].join('\n'),
          },
        ]);
        break;

      case 'ls':
      case 'projects':
        if (base === 'ls' && arg.trim().startsWith('-')) {
          pushLines([
            {
              kind: 'output',
              text: [
                'drwxr-xr-x  visitor  staff   .',
                'drwxr-xr-x  root     staff   ..',
                '-rw-r--r--  simone   staff   index.html',
                '-rw-r--r--  simone   staff   robots.txt',
                '-rw-r--r--  simone   staff   llms.txt',
                '-rw-r--r--  simone   staff   Simone_Pellegatta_CV.pdf',
                'drwxr-xr-x  simone   staff   projects/',
              ].join('\n'),
            },
            { kind: 'accent', text: 'Tip: run `cat index.html` to inspect the page source or `projects` for labs.' },
          ]);
        } else {
          pushLines([
            {
              kind: 'output',
              text: PROJECTS.map(
                (p) => `  ${p.id.padEnd(18)} [${p.year}] ${p.title} ${p.labType ? '(LAB)' : ''}`
              ).join('\n'),
            },
            { kind: 'accent', text: 'Tip: run `open talonis` or `open movhex` to launch a live lab!' },
          ]);
        }
        break;

      case 'cat':
      case 'head':
      case 'curl':
      case 'view-source': {
        const target = arg.trim().toLowerCase();
        if (
          base === 'view-source' ||
          (base === 'curl' && (!target || target.includes('simonepellegatta.com') || target.startsWith('-'))) ||
          target === 'index.html' ||
          target === './index.html' ||
          target === '/index.html'
        ) {
          pushLines([{ kind: 'output', text: HTML_HEAD_SNIPPET }]);
        } else if (target === 'robots.txt' || target === './robots.txt') {
          pushLines([
            {
              kind: 'output',
              text: 'User-agent: *\nAllow: /\nSitemap: https://simonepellegatta.com/sitemap.xml',
            },
          ]);
        } else if (target === 'llms.txt' || target === './llms.txt') {
          pushLines([
            {
              kind: 'output',
              text: '# Simone Pellegatta (simonepellegatta.com)\n> Double M.Sc. Cloud & HPC (PoliMi × Aalto) · Co-Founder @ Talonis',
            },
          ]);
        } else if (!target) {
          pushLines([{ kind: 'error', text: `Usage: ${base} <file>  (try \`cat index.html\`)` }]);
        } else {
          pushLines([{ kind: 'error', text: `${base}: ${arg}: No such file or directory` }]);
        }
        break;
      }

      case 'base64':
      case 'atob': {
        const tokens = parts.slice(1).filter((t) => !['-d', '-D', '--decode'].includes(t));
        const hasDecodeFlag = base === 'atob' || parts.slice(1).some((t) => ['-d', '-D', '--decode'].includes(t));
        if (!tokens.length || !hasDecodeFlag) {
          pushLines([{ kind: 'error', text: 'Usage: base64 -d <encoded_string>' }]);
        } else {
          const decoded = decodeBase64Token(tokens.join(''));
          if (decoded !== null) {
            pushLines([{ kind: 'accent', text: decoded }]);
          } else {
            pushLines([{ kind: 'error', text: 'base64: invalid Base64 input' }]);
          }
        }
        break;
      }

      case 'pad':
      case 'gamepad':
      case 'controller':
        pushLines([{ kind: 'accent', text: 'Launching SP-80 Pocket Pad…' }]);
        setTerminalOpen(false);
        setPocketPadOpen(true);
        break;

      case 'open': {
        const needle = arg.toLowerCase();
        const match = PROJECTS.find(
          (p) =>
            p.id.toLowerCase().includes(needle) ||
            p.title.toLowerCase().includes(needle)
        );
        if (!needle || !match) {
          pushLines([{ kind: 'error', text: `Project not found: "${arg}". Run \`projects\` to see IDs.` }]);
        } else {
          pushLines([{ kind: 'accent', text: `Launching ${match.title}…` }]);
          setTerminalOpen(false);
          setActiveProject(match);
        }
        break;
      }

      case 'factor':
        pushLines([{ kind: 'accent', text: factorInt(Number(arg)) }]);
        break;

      case 'traceroute': {
        const target = (arg || 'aalto.fi').trim();
        const hops = [
          `traceroute to ${target}, 6 hops max, 60 byte packets`,
          ' 1  gw-oggiono.lombardia.it (10.0.0.1)           0.7 ms',
          ' 2  core-bovisa.polimi.it (131.175.12.1)         1.4 ms',
          ' 3  ix-belval.uni.lu (158.64.76.4)               8.9 ms',
          ' 4  ams-ix.tudelft.nl (145.94.2.18)             13.1 ms',
          ' 5  med-peering.upatras.gr (150.140.8.2)        19.6 ms',
          ` 6  otaniemi-hpc.aalto.fi (${target})           14.2 ms  [sauna online]`,
        ];
        hops.forEach((line, idx) => {
          window.setTimeout(() => {
            pushLines([{ kind: idx === 0 || idx === hops.length - 1 ? 'accent' : 'output', text: line }]);
          }, idx * 140);
        });
        break;
      }

      case 'bench':
      case 'reflex': {
        setBenchState('waiting');
        pushLines([
          {
            kind: 'output',
            text: '[BENCH] Human-to-Kernel Latency Test armed… wait for SIGNAL: GO!, then hit Enter!',
          },
        ]);
        const delayMs = 1400 + Math.floor(Math.random() * 2200);
        benchTimerRef.current = window.setTimeout(() => {
          benchStartRef.current = performance.now();
          setBenchState('go');
          pushLines([{ kind: 'accent', text: '>>> SIGNAL: GO! PRESS ENTER NOW! <<<' }]);
        }, delayMs);
        break;
      }

      case 'matrix':
        setMatrixActive(true);
        pushLines([{ kind: 'accent', text: '[MATRIX] Initializing 3.5s hex/qubit stream…' }]);
        break;

      case 'awards':
        pushLines([
          {
            kind: 'output',
            text: AWARDS.map((a) => `  [${a.year}] ${a.title} — ${a.issuer}`).join('\n'),
          },
        ]);
        break;

      case 'languages':
        pushLines([
          {
            kind: 'output',
            text: SPOKEN_LANGUAGES.map((l) => `  ${l.code}  ${l.name.padEnd(10)} ${l.level}`).join('\n'),
          },
        ]);
        break;

      case 'ping':
        if (arg.toLowerCase().includes('espoo') || arg.toLowerCase().includes('aalto')) {
          pushLines([
            {
              kind: 'output',
              text: 'PING aalto.fi (Espoo, Finland): 64 bytes icmp_seq=1 ttl=54 time=14.2 ms · sauna ready.',
            },
          ]);
        } else {
          pushLines([
            {
              kind: 'output',
              text: 'PING polimi.it (Milan, Italy): 64 bytes icmp_seq=1 ttl=58 time=0.8 ms · espresso hot.',
            },
          ]);
        }
        break;

      case 'theme':
        if (arg === 'light' || arg === 'dark') {
          setTheme(arg);
          pushLines([{ kind: 'accent', text: `Theme switched to "${arg}".` }]);
        } else if (arg === 'quantum') {
          if (quantumUnlocked) {
            setTheme('quantum');
            pushLines([{ kind: 'accent', text: 'Theme switched to "quantum".' }]);
          } else {
            pushLines([
              { kind: 'error', text: '[LOCKED] Theme "quantum" is locked — unlock its secret first.' },
            ]);
          }
        } else {
          pushLines([
            {
              kind: 'error',
              text: `Usage: theme light | dark${quantumUnlocked ? ' | quantum' : ''}`,
            },
          ]);
        }
        break;

      case 'cv':
        setTerminalOpen(false);
        setCvOpen(true);
        break;

      case 'ctf':
        pushLines([
          {
            kind: 'accent',
            text: [
              '[CTF MISSION #01]',
              'A Base64-encoded flag is hidden inside this page’s HTML source comment AND DevTools Console.',
              '1. Inspect page source / DevTools — or run `cat index.html` right here',
              '2. Decode the Base64 clue (e.g. `base64 -d <clue>`)',
              '3. Submit it via: flag SP{...}',
            ].join('\n'),
          },
        ]);
        break;

      case 'flag':
        if (arg.trim() === SECRET_FLAG) {
          pushLines([
            {
              kind: 'accent',
              text: `✅ FLAG ACCEPTED: ${SECRET_FLAG}\nWelcome to the CTF Hall of Fame!`,
            },
          ]);
          unlockEgg('ctf-flag');
        } else {
          pushLines([
            {
              kind: 'error',
              text: '❌ Incorrect flag. Hint: run `ctf` or inspect `cat index.html`.',
            },
          ]);
        }
        break;

      case 'sudo': {
        const sub = arg.trim().toLowerCase().replace(/\s+/g, ' ');
        if (sub === 'hire simone' || sub === 'hire simone pellegatta') {
          pushLines([
            {
              kind: 'accent',
              text: [
                '[sudo] password for visitor: ********',
                'Checking espresso machine… READY',
                'Checking git status… working tree clean',
                `Always happy to chat -> ${PROFILE.email} | ${PROFILE.linkedin}`,
              ].join('\n'),
            },
          ]);
          unlockEgg('root-hire');
        } else if (sub === 'hire') {
          pushLines([{ kind: 'error', text: 'sudo: hire requires a target argument.' }]);
        } else {
          pushLines([{ kind: 'output', text: 'visitor is not in the sudoers file. This incident will be reported.' }]);
        }
        break;
      }

      case 'clear':
        setLines([]);
        break;

      case 'exit':
      case 'quit':
        setTerminalOpen(false);
        break;

      default:
        pushLines([
          {
            kind: 'error',
            text: `Command not found: "${base}". Type \`help\` to list valid commands.`,
          },
        ]);
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setTerminalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="SimoneOS Interactive Terminal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-t-2xl sm:rounded-2xl overflow-hidden border-t sm:border border-slate-700/80 bg-[#060a12] text-slate-100 shadow-2xl flex flex-col max-h-[85dvh] sm:max-h-[82dvh]"
          >
            {/* Terminal Titlebar */}
            <div className="px-4 py-3 bg-[#0c1322] border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-3 w-3 rounded-full bg-rose-500/85 shrink-0" />
                <span className="h-3 w-3 rounded-full bg-amber-400/85 shrink-0" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/85 shrink-0" />
                <span className="ml-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 truncate">
                  <Terminal className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span className="truncate">visitor@simonepellegatta.com: ~</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                className="h-8 w-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Command Chips — horizontal swipe strip on mobile */}
            <div className="px-4 py-2 bg-[#080e1a] border-b border-slate-800/80 flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-1.5 shrink-0">
              {suggestions.chips.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="shrink-0 px-2.5 py-1 sm:px-2 sm:py-0.5 rounded-md font-mono text-[11px] bg-slate-800/80 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-slate-700/80 transition cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Scrollback + Optional Matrix Overlay */}
            <div
              className="relative flex-1 overflow-y-auto p-3.5 sm:p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 min-h-[200px] sm:min-h-[260px]"
              onClick={() => inputRef.current?.focus()}
            >
              {matrixActive && (
                <canvas
                  ref={matrixCanvasRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full z-10 opacity-85"
                />
              )}
              {lines.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words font-mono m-0 ${
                    line.kind === 'input'
                      ? 'text-white font-semibold'
                      : line.kind === 'accent'
                        ? 'text-sky-300'
                        : line.kind === 'error'
                          ? 'text-rose-400'
                          : 'text-slate-300'
                  }`}
                >
                  {line.text}
                </pre>
              ))}
              <div ref={endRef} />
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="px-3.5 sm:px-4 py-3 safe-form-bottom bg-[#0a101d] border-t border-slate-800 flex items-center gap-2 font-mono shrink-0"
            >
              <span className="text-emerald-400 font-bold text-xs sm:text-sm shrink-0">
                {benchState === 'go'
                  ? 'GO! >'
                  : benchState === 'waiting'
                    ? 'WAIT…'
                    : 'visitor@simone:~$'}
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (benchState !== 'idle') return;
                  if (e.key === 'ArrowUp' && history.length > 0) {
                    e.preventDefault();
                    const nextIdx = Math.min(histIdx + 1, history.length - 1);
                    setHistIdx(nextIdx);
                    setInput(history[nextIdx]);
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (histIdx <= 0) {
                      setHistIdx(-1);
                      setInput('');
                    } else {
                      const nextIdx = histIdx - 1;
                      setHistIdx(nextIdx);
                      setInput(history[nextIdx]);
                    }
                  }
                }}
                placeholder={
                  benchState !== 'idle'
                    ? 'Press Enter when SIGNAL: GO! appears…'
                    : `Type a command (try ${suggestions.placeholders.map((c) => `\`${c}\``).join(', ')})…`
                }
                className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-white placeholder-slate-500 focus:outline-none"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                enterKeyHint="send"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

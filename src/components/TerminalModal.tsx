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

const QUICK_COMMANDS = ['neofetch', 'projects', 'factor 35', 'ctf', 'sudo hire simone', 'help'];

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
    setActiveProject,
    unlockEgg,
  } = useSite();

  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, kind: 'accent', text: 'SimoneOS v2026.12 — Interactive Shell (simonepellegatta.com)' },
    { id: 2, kind: 'output', text: 'Type `help` for commands, `open movhex` to launch a lab, or `ctf` for a puzzle.' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  const counterRef = useRef(10);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const pushLines = (entries: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: ++counterRef.current })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((h) => [cmd, ...h.slice(0, 30)]);
    setHistIdx(-1);
    pushLines([{ kind: 'input', text: `visitor@simone:~$ ${cmd}` }]);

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
              '  projects / ls       List projects & interactive labs',
              '  open <id>           Launch a project lab (movhex, shor, mesos, asl, typed, naopoint)',
              '  factor <n>          Run fast factorization on integer n',
              '  awards              List honors & competitions',
              '  languages           Show spoken languages (CEFR)',
              '  theme <mode>        Switch theme: light | dark | quantum',
              '  cv                  Open printable CV modal',
              '  ctf                 View hidden Capture-The-Flag challenge',
              '  flag <SP{...}>      Submit a CTF flag',
              '  sudo hire simone    Try root access',
              '  clear / exit        Clear or close shell',
            ].join('\n'),
          },
        ]);
        break;

      case 'whoami':
        pushLines([
          {
            kind: 'output',
            text: `${PROFILE.name} — Double M.Sc. in Cloud & Network Infrastructures and HPC (Politecnico di Milano & Aalto University, 28DIGITAL Excellence Scholar). B.Sc. 110/110.`,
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
              '   \\__ \\/ /_/ /    Degree:   Double M.Sc. Cloud & HPC',
              '  ___/ / ____/     Schools:  PoliMi (IT) × Aalto (FI)',
              ' /____/_/          B.Sc.:    110/110 (Engineering of Computing Systems)',
              '                   Award:    28DIGITAL Excellence Scholarship',
              '                   Stack:    C, C++, Python, Java, PHP, MATLAB, Docker',
              '                   Contests: SWERC 2025 · Reply CTF · NAO Finals',
              '                   Spoken:   IT (Native), EN (C1), ES (B2), DE (B1), FR (A2)',
            ].join('\n'),
          },
        ]);
        break;

      case 'ls':
      case 'projects':
        pushLines([
          {
            kind: 'output',
            text: PROJECTS.map(
              (p) => `  ${p.id.padEnd(18)} [${p.year}] ${p.title} ${p.labType ? '(LIVE LAB)' : ''}`
            ).join('\n'),
          },
          { kind: 'accent', text: 'Tip: run `open movhex` or `open shor` to launch a live lab!' },
        ]);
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
        if (arg === 'light' || arg === 'dark' || arg === 'quantum') {
          setTheme(arg);
          pushLines([{ kind: 'accent', text: `Theme switched to "${arg}".` }]);
        } else {
          pushLines([{ kind: 'error', text: 'Usage: theme light | dark | quantum' }]);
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
              '1. Inspect page source or open DevTools Console (F12)',
              '2. Decode the Base64 string',
              '3. Submit it here via: flag SP{...}',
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
              text: '❌ Incorrect flag. Hint: run `ctf` or inspect the DevTools Console / HTML source.',
            },
          ]);
        }
        break;

      case 'sudo':
        if (arg.toLowerCase().includes('hire')) {
          pushLines([
            {
              kind: 'accent',
              text: [
                '[sudo] password for recruiter: ********',
                'Authenticating talent… OK (110/110 verified)',
                'Provisioning HPC cluster + espresso machine… DONE',
                `Contact ready -> ${PROFILE.email} | ${PROFILE.linkedin}`,
              ].join('\n'),
            },
          ]);
          unlockEgg('root-hire');
        } else {
          pushLines([{ kind: 'output', text: 'simone is not in the sudoers file. Try `sudo hire simone` 😉' }]);
        }
        break;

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
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="SimoneOS Interactive Terminal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl overflow-hidden border border-slate-700/80 bg-[#060a12] text-slate-100 shadow-2xl flex flex-col max-h-[82vh]"
          >
            {/* Terminal Titlebar */}
            <div className="px-4 py-3 bg-[#0c1322] border-b border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/85" />
                <span className="h-3 w-3 rounded-full bg-amber-400/85" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-sky-400" />
                  visitor@simonepellegatta.com: ~
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2 bg-[#080e1a] border-b border-slate-800/80 flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-slate-800/80 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-slate-700/80 transition cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Scrollback */}
            <div
              className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2"
              onClick={() => inputRef.current?.focus()}
            >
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
              className="px-4 py-3 bg-[#0a101d] border-t border-slate-800 flex items-center gap-2 font-mono text-xs sm:text-sm"
            >
              <span className="text-emerald-400 font-bold shrink-0">visitor@simone:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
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
                placeholder="Type a command (try `neofetch`, `factor 91`, `ctf`)…"
                className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

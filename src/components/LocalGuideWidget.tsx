import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/profile';
import { useSite } from '../context/SiteContext';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  action?: { label: string; run: () => void };
}

const SUGGESTED_PROMPTS = [
  'Tell me about Simone’s HPC & Cloud M.Sc.',
  'Which projects have interactive demos?',
  'What awards & competitions has he won?',
  'What languages does he speak?',
  'Give me a CTF / Easter egg hint!',
  'How can I contact Simone?',
];

export const LocalGuideWidget: React.FC = () => {
  const { guideOpen, setGuideOpen, setActiveProject, setTerminalOpen, setCvOpen } = useSite();
  const [input, setInput] = useState('');
  const counter = useRef(10);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Ciao! I’m Simone’s local portfolio guide (100% client-side, instant & private). Ask me about his Double M.Sc., projects, awards, languages, or Easter eggs!',
    },
  ]);

  const buildReply = (query: string): Omit<ChatMessage, 'id' | 'sender'> => {
    const q = query.toLowerCase();

    if (q.includes('hpc') || q.includes('cloud') || q.includes('aalto') || q.includes('28digital') || q.includes('master') || q.includes('education') || q.includes('polimi')) {
      return {
        text: 'Simone graduated 110/110 in Engineering of Computing Systems at Politecnico di Milano and won the full 28DIGITAL Master School Excellence Scholarship for a Double M.Sc. in Cloud & Network Infrastructures and HPC between Politecnico di Milano and Aalto University (2026–2028). He also completed Erasmus+ exchanges in Luxembourg and Patras plus an ATHENS week at TU Delft (9/10).',
        action: {
          label: 'Jump to European Journey Map',
          run: () => {
            setGuideOpen(false);
            document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      };
    }

    if (q.includes('project') || q.includes('demo') || q.includes('lab') || q.includes('movhex') || q.includes('shor') || q.includes('mesos') || q.includes('asl') || q.includes('typed') || q.includes('nao')) {
      const movhex = PROJECTS.find((p) => p.id === 'movhex')!;
      const shor = PROJECTS.find((p) => p.id === 'shor')!;
      if (q.includes('shor') || q.includes('quantum')) {
        return {
          text: 'Simone co-authored a theoretical & practical study of Shor’s Algorithm published on MATLAB Central. You can test quantum period-finding & semiprime factoring right inside the interactive Shor Lab!',
          action: {
            label: 'Launch Shor’s Algorithm Lab',
            run: () => {
              setGuideOpen(false);
              setActiveProject(shor);
            },
          },
        };
      }
      return {
        text: 'Seven projects feature live runnable labs right inside this website: Movhex (Hex Dijkstra), Shor’s Algorithm (Quantum QFT factoring), Mesos (Distributed TCP/RMI & crash recovery), ASL Sign Recognition (32/64-bit pipeline + TTS), typed.online (XSS/SQLi sanitizer), NaoPoint (humanoid museum kiosk), and Nomenclatures!',
        action: {
          label: 'Launch Movhex Hex Dijkstra Lab',
          run: () => {
            setGuideOpen(false);
            setActiveProject(movhex);
          },
        },
      };
    }

    if (q.includes('award') || q.includes('swerc') || q.includes('ctf') && !q.includes('hint') || q.includes('competition') || q.includes('olympiad') || q.includes('scholarship')) {
      return {
        text: 'Highlights include the 28DIGITAL Excellence Scholarship (full waiver + stipend), SWERC 2025 ICPC Regionalist via ITACPC, Politecnico di Milano Best Freshman Award (“Migliori Matricole Fondo Giovani”), Reply Cybersecurity Challenge winning PoliMi teams, NAO Challenge National Finalist, National Olympiads Semifinalist (Physics, Informatics, Italian), and SNS/SSM Orientation Week merit admission.',
        action: {
          label: 'View Timeline & Awards',
          run: () => {
            setGuideOpen(false);
            document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      };
    }

    if (q.includes('language') || q.includes('speak') || q.includes('spanish') || q.includes('german') || q.includes('french')) {
      return {
        text: 'Simone speaks 5 languages: Italian (Native), English (C1), Spanish (B2), German (B1), and French (A2). Try the interactive 5-language switcher in Beyond Code!',
        action: {
          label: 'Try 5-Language Switcher',
          run: () => {
            setGuideOpen(false);
            document.getElementById('beyond')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      };
    }

    if (q.includes('hint') || q.includes('easter') || q.includes('secret') || q.includes('flag') || q.includes('konami')) {
      return {
        text: 'There are 6 hidden Easter eggs! Quick clues: (1) Try the Konami Code ↑↑↓↓←→←→BA, (2) Click Simone’s portrait 5 times, (3) Play 6+ notes on the Beyond Code piano, (4) Factor a semiprime in Shor’s Lab, (5) Open the Shell (Ctrl+K) for `sudo hire simone`, and (6) Inspect the HTML source/DevTools Console for a Base64 CTF flag!',
        action: {
          label: 'Open Built-In Shell (⌘K)',
          run: () => {
            setGuideOpen(false);
            setTerminalOpen(true);
          },
        },
      };
    }

    if (q.includes('cv') || q.includes('resume') || q.includes('pdf')) {
      return {
        text: 'You can open a clean print-ready CV summary right here and export it as PDF with one click!',
        action: {
          label: 'Open Printable CV',
          run: () => {
            setGuideOpen(false);
            setCvOpen(true);
          },
        },
      };
    }

    if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach') || q.includes('linkedin')) {
      return {
        text: `Reach Simone directly at ${PROFILE.email}, on LinkedIn (linkedin.com/in/simonepellegatta), or on GitHub (@PellegattaSimone). He’s always happy to talk about HPC, cloud infrastructure, quantum algorithms, or a good CTF!`,
        action: {
          label: 'Jump to Contact Section',
          run: () => {
            setGuideOpen(false);
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      };
    }

    if (q.includes('hobby') || q.includes('hobbies') || q.includes('piano') || q.includes('salsa') || q.includes('avis') || q.includes('volunteer') || q.includes('moto')) {
      return {
        text: 'Outside engineering, Simone volunteers as a regular blood donor (AVIS) and registered bone marrow donor (ADMO), plays piano, dances salsa & bachata, rides motorcycles, plays tennis, swims, and travels across Europe.',
        action: {
          label: 'Play the Mini Piano in Beyond Code',
          run: () => {
            setGuideOpen(false);
            document.getElementById('beyond')?.scrollIntoView({ behavior: 'smooth' });
          },
        },
      };
    }

    return {
      text: 'Great question! Simone is a Double M.Sc. student in Cloud & HPC (PoliMi × Aalto), B.Sc. 110/110 graduate, SWERC competitor, and builder of systems from bare-metal C++ to quantum simulations. Try asking about his projects, education, awards, languages, CV, or Easter egg hints!',
    };
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = buildReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: ++counter.current, sender: 'user', text: trimmed },
      { id: ++counter.current, sender: 'bot', ...reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      <AnimatePresence>
        {guideOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] max-h-[520px] rounded-3xl surface-card overflow-hidden flex flex-col shadow-2xl"
            role="dialog"
            aria-label="Ask about Simone — Local Interactive Guide"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[var(--bg-code)] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-sky-300" />
                </span>
                <div>
                  <div className="font-display font-bold text-sm leading-tight">Ask about Simone</div>
                  <div className="font-mono text-[10px] text-slate-400">
                    Offline portfolio guide · zero tracking
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--bg)]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[var(--accent)] text-white rounded-br-sm'
                        : 'bg-[var(--bg-elevated)] text-[var(--fg)] border border-[var(--border)] rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.action && (
                    <button
                      type="button"
                      onClick={m.action.run}
                      className="mt-1.5 px-3 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] hover:brightness-110 transition cursor-pointer"
                    >
                      → {m.action.label}
                    </button>
                  )}
                </div>
              ))}

              {/* Suggested Chips */}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="px-2.5 py-1 rounded-full text-[11px] bg-[var(--bg-subtle)] hover:bg-[var(--accent-soft)] text-[var(--fg-muted)] hover:text-[var(--accent)] border border-[var(--border)] transition cursor-pointer text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-2.5 bg-[var(--bg-elevated)] border-t border-[var(--border)] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about HPC, projects, awards, hints…"
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] focus:outline-none focus:border-[var(--accent)]"
              />
              <button
                type="submit"
                className="h-9 w-9 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center hover:brightness-110 transition cursor-pointer shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <button
        type="button"
        onClick={() => setGuideOpen(!guideOpen)}
        className="group h-13 px-4 rounded-full bg-[var(--bg-code)] text-white border border-[var(--border-strong)] shadow-xl hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer"
        aria-label={guideOpen ? 'Close Simone guide' : 'Open Simone interactive guide'}
      >
        <Bot className="w-5 h-5 text-sky-400" />
        <span className="font-display font-semibold text-xs sm:text-sm hidden sm:inline">
          Ask Guide
        </span>
      </button>
    </div>
  );
};

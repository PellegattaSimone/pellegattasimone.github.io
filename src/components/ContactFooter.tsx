import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, Terminal, Trophy } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';
import { useSite } from '../context/SiteContext';

const TOPICS = [
  { id: 'hpc', label: 'HPC & Cloud Engineering', subject: 'HPC / Cloud Opportunity — simonepellegatta.com' },
  { id: 'research', label: 'Research & Quantum', subject: 'Research / Quantum Collaboration' },
  { id: 'ctf', label: 'CTF / Competitive Coding', subject: 'CTF / SWERC Chat' },
  { id: 'hello', label: 'Just Saying Ciao', subject: 'Hello from simonepellegatta.com!' },
];

export const ContactFooter: React.FC = () => {
  const { pushToast, setTerminalOpen, setEggModalOpen, unlockedCoreCount, bonusUnlocked, totalEggs } = useSite();
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      pushToast('Email copied to clipboard', PROFILE.email, 'success');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(selectedTopic.subject)}`;

  return (
    <>
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="surface-card rounded-3xl p-5 sm:p-11 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full blur-3xl opacity-15"
              style={{ background: 'radial-gradient(circle, var(--accent-warm) 0%, transparent 70%)' }}
            />

            <div className="relative grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 min-w-0 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold">
                  Let&rsquo;s Connect
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
                  Always happy to talk about HPC, cloud infrastructure, quantum algorithms,{' '}
                  <span className="font-serif-accent italic font-normal text-gradient">
                    or a good CTF.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[var(--fg-muted)] max-w-xl leading-relaxed">
                  Whether you&rsquo;re reaching out about engineering roles, research collaborations between Milan and
                  Helsinki, open-source projects, or just want to compare Lake Como motorcycle roads — drop a message!
                </p>

                {/* Topic Selector */}
                <div className="pt-2">
                  <span className="block font-mono text-[11px] text-[var(--fg-soft)] mb-2">
                    Pick a conversation starter:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTopic(t)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                          selectedTopic.id === t.id
                            ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--fg-muted)] border-[var(--border)] hover:text-[var(--fg)]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 min-w-0 space-y-3">
                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-2xl font-semibold text-sm text-center bg-[var(--btn-bg)] text-white shadow-md hover:brightness-110 transition"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Email Simone ({selectedTopic.label})</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full inline-flex items-center justify-between px-4 py-3 rounded-2xl font-mono text-xs bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[var(--fg)] hover:border-[var(--accent)] transition cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[var(--accent)]" />
                    {PROFILE.email}
                  </span>
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--fg-soft)]" />
                  )}
                </button>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-semibold text-[var(--fg)] transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--fg-soft)]" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-semibold text-[var(--fg)] transition"
                  >
                    <span className="inline-flex items-center gap-2">
                      <GitHubIcon className="w-4 h-4" />
                      GitHub
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--fg-soft)]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] py-8 text-xs text-[var(--fg-soft)] no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 font-mono">
            <span className="font-bold text-[var(--fg)]">© {new Date().getFullYear()} Simone Pellegatta</span>
            <span>·</span>
            <span>Milan, IT ↔ Espoo, FI</span>
            <span>·</span>
            <a href="/sitemap.xml" className="hover:text-[var(--accent)] underline-offset-2 hover:underline">
              sitemap.xml
            </a>
            <a href="/llms.txt" className="hover:text-[var(--accent)] underline-offset-2 hover:underline">
              llms.txt
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-lg font-mono text-[11px] bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="sm:hidden">Open Shell</span>
              <span className="hidden sm:inline">Press ⌘K for Shell</span>
            </button>
            <button
              type="button"
              onClick={() => setEggModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-lg font-mono text-[11px] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" />
              Secrets {unlockedCoreCount}/{totalEggs}
              {bonusUnlocked ? ' ★' : ''}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};

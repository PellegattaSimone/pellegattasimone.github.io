import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, GraduationCap, MapPin, Users } from 'lucide-react';
import { AWARDS, TIMELINE, type TimelineEntry } from '../data/profile';

type FilterKind = 'All' | TimelineEntry['kind'];

export const TimelineAndAwards: React.FC = () => {
  const [filter, setFilter] = useState<FilterKind>('All');
  const [selectedAwardId, setSelectedAwardId] = useState<string | null>(AWARDS[0].id);

  const visibleTimeline =
    filter === 'All' ? TIMELINE : TIMELINE.filter((item) => item.kind === filter);

  const kindIcon = (kind: TimelineEntry['kind']) => {
    if (kind === 'Academic') return <GraduationCap className="w-4 h-4" />;
    if (kind === 'Engineering') return <Briefcase className="w-4 h-4" />;
    return <Users className="w-4 h-4" />;
  };

  return (
    <section id="timeline" className="py-16 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Timeline Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-2">
              Education &amp; Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
              Where I&rsquo;ve studied,{' '}
              <span className="font-serif-accent italic font-normal text-gradient">
                built, and worked.
              </span>
            </h2>
          </div>

          <div className="inline-flex max-w-full overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] self-start">
            {(['All', 'Academic', 'Engineering', 'Leadership'] as FilterKind[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filter === tab
                    ? 'bg-[var(--bg-elevated)] text-[var(--accent)] shadow-sm border border-[var(--border)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Cards */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border)] space-y-5 mb-14 sm:mb-20">
          {visibleTimeline.map((entry) => (
            <motion.article
              key={entry.id}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="relative surface-card rounded-2xl p-5 sm:p-6"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-6 h-4 w-4 rounded-full bg-[var(--bg)] border-2 border-[var(--accent)] flex items-center justify-center"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                      {kindIcon(entry.kind)}
                      {entry.kind}
                    </span>
                    {entry.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]">
                        {entry.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--fg)]">
                    {entry.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--fg-muted)] mt-0.5">
                    {entry.organization}
                  </p>
                </div>

                <div className="text-left sm:text-right font-mono text-xs text-[var(--fg-soft)] shrink-0">
                  <div className="font-semibold text-[var(--fg)]">{entry.period}</div>
                  <div className="inline-flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {entry.location}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {entry.description}
              </p>

              {entry.link && (
                <a
                  href={entry.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  {entry.link.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {entry.skills && entry.skills.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md font-mono text-[11px] bg-[var(--bg-subtle)] text-[var(--fg-muted)] border border-[var(--border)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Awards & Competitive Achievements Shelf */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-warm)] font-semibold mb-1">
                Honors, Scholarships &amp; Contests
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
                Awards &amp; Competitive Achievements
              </h3>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-soft)]">
              <Award className="w-4 h-4 text-[var(--accent-warm)]" />
              {AWARDS.length} Milestones · Click to inspect
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AWARDS.map((award) => {
              const isOpen = selectedAwardId === award.id;
              return (
                <button
                  key={award.id}
                  type="button"
                  onClick={() => setSelectedAwardId(isOpen ? null : award.id)}
                  className={`text-left surface-card surface-card-interactive rounded-2xl p-5 cursor-pointer flex flex-col justify-between ${
                    isOpen ? 'ring-2 ring-[var(--accent)]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[var(--accent)] border border-[var(--border)]">
                        {award.year}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-soft)]">
                        {award.category}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-base text-[var(--fg)] leading-snug">
                      {award.title}
                    </h4>
                    <p className="text-xs text-[var(--fg-soft)] mt-1">
                      {award.issuer} · {award.location}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--fg-muted)] mt-3 leading-relaxed">
                      {award.summary}
                    </p>
                  </div>

                  {award.link && (
                    <a
                      href={award.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                    >
                      {award.link.label}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

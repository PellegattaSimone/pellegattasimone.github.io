import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, FlaskConical, FolderGit2, Layers, Link2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { useSite } from '../context/SiteContext';
import {
  AslLab,
  MesosLab,
  MovhexLab,
  NaoPointLab,
  NomenclaturesLab,
  PackrOnLab,
  ShorLab,
  TalonisLab,
  TypedLab,
} from './labs/ProjectLabs';

type CategoryFilter = 'All' | ProjectItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'HPC & Systems',
  'Security & Web',
  'Quantum & Math',
  'AI & Robotics',
  'Tools',
];

function renderLab(labType?: ProjectItem['labType']) {
  switch (labType) {
    case 'talonis':
      return <TalonisLab />;
    case 'packron':
      return <PackrOnLab />;
    case 'movhex':
      return <MovhexLab />;
    case 'shor':
      return <ShorLab />;
    case 'mesos':
      return <MesosLab />;
    case 'asl':
      return <AslLab />;
    case 'typed':
      return <TypedLab />;
    case 'naopoint':
      return <NaoPointLab />;
    case 'nomenclatures':
      return <NomenclaturesLab />;
    default:
      return null;
  }
}

export const ProjectsSection: React.FC = () => {
  const { activeProject, setActiveProject, pushToast } = useSite();
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [linkCopied, setLinkCopied] = useState(false);

  const copyLabLink = async (project: ProjectItem) => {
    const url = `${window.location.origin}/#lab=${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      pushToast('Direct lab link copied!', url, 'success');
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      pushToast('Lab URL', url, 'info');
    }
  };

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);
  const spotlight =
    category === 'All'
      ? filtered.filter((p) => p.id === 'talonis' || p.id === 'packron')
      : [];
  const featured =
    category === 'All'
      ? filtered.filter((p) => p.featured && p.id !== 'talonis' && p.id !== 'packron')
      : filtered.filter((p) => p.featured);
  const archive = filtered.filter((p) => !p.featured);

  const renderProjectCard = (project: ProjectItem) => (
    <motion.article
      key={project.id}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onClick={() => setActiveProject(project)}
      className="group surface-card surface-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between cursor-pointer"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveProject(project);
        }
      }}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--fg-muted)] border border-[var(--border)]">
            {project.year} · {project.roleBadge ?? project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.statusBadge && (
              <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/30">
                {project.statusBadge}
              </span>
            )}
            {project.labType && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] border border-[var(--accent-warm)]/30">
                <FlaskConical className="w-3 h-3" />
                LAB
              </span>
            )}
          </div>
        </div>

        <h3 className="font-display text-xl font-bold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="text-xs font-mono text-[var(--accent)] mt-0.5">{project.subtitle}</p>
        <p className="text-sm text-[var(--fg-muted)] leading-relaxed mt-3">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[var(--border)] space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-[var(--bg-subtle)] text-[var(--fg-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-[var(--accent)]">
          <span className="inline-flex items-center gap-1.5">
            {project.labType ? 'Launch Interactive Lab' : 'Inspect Architecture'}
          </span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.article>
  );

  return (
    <section id="projects" className="py-16 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-2">
              Engineering &amp; Interactive Labs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
              Don&rsquo;t just read about projects —{' '}
              <span className="font-serif-accent italic font-normal text-gradient">
                run them right here.
              </span>
            </h2>
            <p className="text-[var(--fg-muted)] mt-2 max-w-2xl text-sm sm:text-base">
              Click any project with a <strong className="text-[var(--fg)]">Lab</strong> badge to test an
              interactive playground of its core algorithm, security shield, or distributed architecture.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs — horizontal swipe strip on mobile */}
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 mb-7 sm:mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                category === cat
                  ? 'bg-[var(--btn-bg)] text-white border-[var(--btn-bg)] shadow-sm'
                  : 'bg-[var(--bg-elevated)] text-[var(--fg-muted)] border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Venture & Live Product 2-Column Spotlight */}
        {spotlight.length > 0 && (
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            {spotlight.map(renderProjectCard)}
          </div>
        )}

        {/* Featured Interactive Cards */}
        {featured.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map(renderProjectCard)}
          </div>
        )}

        {/* Open-Source Utilities Archive */}
        {archive.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-2 mb-4">
              <FolderGit2 className="w-4 h-4 text-[var(--accent)]" />
              <h3 className="font-display text-lg font-bold text-[var(--fg)]">
                More Open-Source Tools &amp; Experiments
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {archive.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-left surface-card surface-card-interactive rounded-2xl p-4 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] text-[var(--fg-soft)]">{project.year}</span>
                      {project.labType && (
                        <span className="font-mono text-[10px] text-[var(--accent-warm)] font-bold">
                          LAB
                        </span>
                      )}
                    </div>
                    <h4 className="font-display font-bold text-sm text-[var(--fg)]">{project.title}</h4>
                    <p className="text-xs text-[var(--fg-muted)] mt-1.5 line-clamp-3 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {project.stack.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-[var(--bg-subtle)] text-[var(--fg-soft)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Deep-Dive Interactive Project Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl surface-card p-5 sm:p-8 safe-bottom"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border)]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                      {activeProject.year} · {activeProject.roleBadge ? `${activeProject.roleBadge} · ` : ''}
                      {activeProject.category}
                    </span>
                    {activeProject.statusBadge && (
                      <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
                        {activeProject.statusBadge}
                      </span>
                    )}
                    {activeProject.labType && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] font-semibold">
                        <FlaskConical className="w-3.5 h-3.5" />
                        Interactive Playground Active
                      </span>
                    )}
                  </div>
                  <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-[var(--fg)]">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-[var(--fg-muted)] mt-0.5">{activeProject.subtitle}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyLabLink(activeProject)}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl font-mono text-xs bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition cursor-pointer"
                    title="Copy direct shareable link to this lab"
                  >
                    {linkCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="hidden sm:inline text-emerald-500">Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Share Link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] transition cursor-pointer"
                    aria-label="Close project modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Playground Box */}
              {activeProject.labType && (
                <div className="mt-5 sm:mt-6 p-3.5 sm:p-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)]">
                  <div className="flex items-center gap-2 mb-3">
                    <FlaskConical className="w-4 h-4 text-[var(--accent-warm)]" />
                    <span className="font-mono text-xs uppercase tracking-wider font-bold text-[var(--fg)]">
                      Interactive Simulation Lab
                    </span>
                  </div>
                  {renderLab(activeProject.labType)}
                </div>
              )}

              {/* Architecture & Highlights */}
              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-semibold mb-1.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Engineering Architecture
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                    {activeProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-soft)] font-semibold mb-2">
                    Key Highlights
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[var(--fg-muted)]">
                    {activeProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[var(--accent)] font-bold">›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg font-mono text-xs bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* External Links / Availability */}
                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2.5">
                    {activeProject.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--btn-bg)] text-white hover:brightness-110 transition"
                      >
                        {link.label}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ))}
                    {activeProject.availabilityNote && (
                      <span className="inline-flex items-center px-3 py-2 rounded-xl font-mono text-xs bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--fg-muted)]">
                        {activeProject.availabilityNote}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-subtle)] text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

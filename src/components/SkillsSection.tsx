import React, { useState } from 'react';
import { ArrowUpRight, BadgeCheck, Cpu } from 'lucide-react';
import { CERTIFICATIONS, PROJECTS, SKILL_GROUPS } from '../data/profile';
import { useSite } from '../context/SiteContext';

export const SkillsSection: React.FC = () => {
  const { setActiveProject } = useSite();
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    focus: string;
    projectIds: string[];
  }>(SKILL_GROUPS[0].items[0]);

  const linkedProjects = PROJECTS.filter((p) => selectedSkill.projectIds.includes(p.id));

  return (
    <section id="skills" className="py-16 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] font-semibold mb-2">
            Technical Stack &amp; Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
            Interactive skill matrix,{' '}
            <span className="font-serif-accent italic font-normal text-gradient">
              wired directly to real builds.
            </span>
          </h2>
          <p className="text-[var(--fg-muted)] mt-2 max-w-2xl text-sm sm:text-base">
            Click any language, framework, or domain below to inspect where I use it and jump straight into the
            projects built with it.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Skill Groups */}
          <div className="lg:col-span-8 min-w-0 space-y-4 sm:space-y-5">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="surface-card rounded-2xl p-4 sm:p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-soft)] font-semibold mb-3.5">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const active = selectedSkill.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedSkill(item)}
                        className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold border transition cursor-pointer flex items-center gap-1.5 ${
                          active
                            ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm'
                            : 'bg-[var(--bg-subtle)] text-[var(--fg)] border-[var(--border)] hover:border-[var(--accent)]'
                        }`}
                      >
                        {item.name}
                        {item.projectIds.length > 0 && (
                          <span
                            className={`text-[10px] px-1.5 rounded-full ${
                              active
                                ? 'bg-white/20 text-white'
                                : 'bg-[var(--bg-elevated)] text-[var(--fg-soft)]'
                            }`}
                          >
                            {item.projectIds.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Inspector Card */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-bold mb-2">
                <Cpu className="w-3.5 h-3.5" />
                Skill Inspector
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--fg)]">
                {selectedSkill.name}
              </h3>
              <p className="text-sm text-[var(--fg-muted)] mt-2 leading-relaxed">
                {selectedSkill.focus}
              </p>

              <div className="mt-5 pt-4 border-t border-[var(--border)]">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--fg-soft)] mb-2.5">
                  Featured Builds Using {selectedSkill.name}
                </span>

                {linkedProjects.length > 0 ? (
                  <div className="space-y-2">
                    {linkedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] hover:bg-[var(--accent-soft)] border border-[var(--border)] hover:border-[var(--accent)] transition flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div>
                          <div className="font-semibold text-xs text-[var(--fg)]">
                            {project.title}
                          </div>
                          <div className="text-[11px] text-[var(--fg-soft)]">{project.subtitle}</div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[var(--fg-soft)] italic">
                    Applied across enterprise internships, university coursework, and this portfolio itself!
                  </p>
                )}
              </div>
            </div>

            {/* Certifications */}
            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <BadgeCheck className="w-4 h-4 text-[var(--accent-warm)]" />
                <h3 className="font-display font-bold text-base text-[var(--fg)]">
                  Certifications
                </h3>
              </div>
              <ul className="space-y-2">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-[var(--border)] last:border-0"
                  >
                    <span className="font-medium text-[var(--fg)]">{cert.name}</span>
                    <span className="font-mono text-[10px] text-[var(--fg-soft)] shrink-0">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

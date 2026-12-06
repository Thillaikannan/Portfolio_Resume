import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  Cpu,
  MessageSquare,
  Grid3X3,
  Radio,
  ShieldCheck,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import StackedCards from './StackedCards';
import { PROJECTS } from '../data/projects';

function ProjectVisualMockup({ visualType }) {
  if (visualType === 'cricconnect') {
    return (
      <div className="relative h-full min-h-[270px] rounded-2xl border border-white/12 bg-gradient-to-br from-[#14141C] to-[#0D0D12] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7655E8]/20 border border-[#7655E8]/40 px-2.5 py-1 text-[10px] font-mono text-[#C4B5FD]">
            <Radio className="w-3 h-3" />
            ILLUSTRATIVE UI • SOCKET.IO LIVE
          </span>
          <span className="text-[10px] font-mono text-white/55">FSM + DLS + GEMINI 2.5</span>
        </div>

        <div className="my-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-white/60 mb-1.5">
            <span>Tournament Final • 2nd Innings</span>
            <span className="font-mono text-[#93C5FD]">Win Prob: Logistic Model</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="text-2xl font-black tracking-tight text-white">164 / 4</div>
              <div className="text-[11px] text-white/60">Overs 17.3 • DLS Par: 158</div>
            </div>
            <div className="flex flex-wrap items-center gap-1 font-mono text-[11px]">
              {['1', '4', '0', '6', 'W', '2'].map((ball, i) => (
                <span
                  key={i}
                  className={`flex h-6 w-6 items-center justify-center rounded-full font-bold ${ball === 'W'
                    ? 'bg-rose-500/25 text-rose-300 border border-rose-500/40'
                    : ball === '6' || ball === '4'
                      ? 'bg-[#7655E8]/30 text-[#C4B5FD] border border-[#7655E8]/50'
                      : 'bg-white/10 text-white/80'
                    }`}
                >
                  {ball}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/50 p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7655E8] text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Gemini Function-Calling Assistant</div>
              <div className="text-[11px] text-white/60">
                JSON-schema queries + 5-axis player archetype radar
              </div>
            </div>
          </div>
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#93C5FD]" />
        </div>
      </div>
    );
  }

  if (visualType === 'stackoverflow') {
    return (
      <div className="relative h-full min-h-[270px] rounded-2xl border border-white/12 bg-gradient-to-br from-[#121624] to-[#0D0F18] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4263EB]/20 border border-[#4263EB]/40 px-2.5 py-1 text-[10px] font-mono text-[#93C5FD]">
            <MessageSquare className="w-3 h-3" />
            ILLUSTRATIVE UI • Q&amp;A PLATFORM
          </span>
          <span className="text-[10px] font-mono text-white/55">MERN + JWT + S3</span>
        </div>

        <div className="my-4 space-y-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-3.5">
            <div className="flex gap-2.5 sm:gap-3">
              <div className="flex shrink-0 flex-col items-center justify-center rounded-lg bg-white/[0.06] px-2 sm:px-2.5 py-1.5 text-center">
                <span className="text-[10px] text-[#93C5FD]">▲</span>
                <span className="text-xs font-bold text-white">Vote</span>
                <span className="text-[10px] text-white/40">▼</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-white">
                  Developer Q&amp;A Thread &amp; CRUD Engine
                </div>
                <div className="mt-1 text-[11px] text-white/60 break-words">
                  JWT-authenticated questions, ranked answers, and tag filtering.
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {['react', 'node.js', 'mongodb'].map((t) => (
                    <span key={t} className="rounded bg-[#4263EB]/20 px-2 py-0.5 text-[10px] font-mono text-[#93C5FD]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/45 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-white/80 font-medium">Social Community Feed &amp; Follower Graph</span>
            <span className="font-mono text-[10px] text-[#A78BFA]">AWS S3 Hosted</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[270px] rounded-2xl border border-white/12 bg-gradient-to-br from-[#161420] to-[#0D0D12] p-5 flex flex-col justify-between overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7655E8]/20 border border-[#7655E8]/40 px-2.5 py-1 text-[10px] font-mono text-[#C4B5FD]">
          <Grid3X3 className="w-3 h-3" />
          ILLUSTRATIVE DIAGRAM • APRIORI MATRIX
        </span>
        <span className="text-[10px] font-mono text-white/55">CORE JAVA + SQL</span>
      </div>

      <div className="my-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <div className="text-[11px] font-mono text-white/60 mb-2.5">
          Bit-Matrix Utility Representation (Transactions × Itemsets)
        </div>
        <div className="grid grid-cols-5 gap-1.5 font-mono text-[11px] text-center">
          {['T\\I', 'I1', 'I2', 'I3', 'Util'].map((h) => (
            <div key={h} className="rounded bg-white/10 py-1 font-bold text-white/80">
              {h}
            </div>
          ))}
          {[
            ['T1', '1', '0', '1', 'High'],
            ['T2', '1', '1', '1', 'High'],
            ['T3', '0', '1', '0', 'Low'],
          ].map((row, rIdx) =>
            row.map((cell, cIdx) => (
              <div
                key={`${rIdx}-${cIdx}`}
                className={`rounded py-1 ${cIdx === 0
                  ? 'bg-white/5 text-white/70'
                  : cell === '1' || cell === 'High'
                    ? 'bg-[#7655E8]/25 text-[#C4B5FD]'
                    : 'bg-black/40 text-white/40'
                  }`}
              >
                {cell}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-black/50 p-3 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-2 text-white/85">
          <Cpu className="w-3.5 h-3.5 text-[#7655E8]" />
          Indexed SQL Storage &amp; Candidate Pruning
        </span>
        <span className="font-mono text-[10px] text-white/55">Java Engine</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4263EB] shadow-soft border border-black/[0.05]">
              Featured Projects
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
              Things I&apos;ve built.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#666666]">
            Interactive showcase of real-world applications, AI-powered architectures, and algorithmic systems. Click any card or use the arrows to cycle.
          </p>
        </motion.div>

        <StackedCards
          items={PROJECTS}
          label="Featured projects overlapping carousel"
          renderCard={(project) => (
            <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#111111] text-white p-5 sm:p-10 lg:p-12 shadow-card border border-white/10 min-h-[470px] flex flex-col justify-between lg:justify-center">
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full blur-[120px] opacity-25"
                style={{ backgroundColor: project.accent }}
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                <div className="min-w-0 lg:col-span-5 order-2 lg:order-1">
                  <ProjectVisualMockup visualType={project.visualType} />
                </div>

                <div className="min-w-0 lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span
                        className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white"
                        style={{ backgroundColor: project.accent }}
                      >
                        {project.category}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/80">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base font-medium text-white/65">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/80">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#111111] hover:bg-[#7655E8] hover:text-white transition-colors"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#7655E8] hover:bg-[#7655E8]/25 transition-colors"
                      >
                        <span>{project.liveLabel || 'Live Link'}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        />
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto no-scrollbar rounded-[28px] bg-[#111111] text-white p-6 sm:p-8 shadow-2xl border border-white/15"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="pr-12">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: selectedProject.accent }}
                  >
                    {selectedProject.category}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/75">
                    {selectedProject.badge}
                  </span>
                </div>

                <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-black text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-white/65">{selectedProject.subtitle}</p>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/80">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                  Architecture &amp; Key Implementation Details
                </h4>
                <ul className="space-y-3">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-sm leading-relaxed text-white/85"
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: selectedProject.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.liveUrl && (
                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-white/60">Available live on Google Play Store</span>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#111111] hover:bg-[#7655E8] hover:text-white transition-colors"
                  >
                    <span>{selectedProject.liveLabel || 'Open Live App'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

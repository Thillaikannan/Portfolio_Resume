import { motion } from 'framer-motion';
import {
  Briefcase,
  MapPin,
  Calendar,
  Database,
  Navigation,
  MessageSquareCode,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { EXPERIENCES } from '../data/experience';

function ExperienceVisual({ visualType, liveUrl, liveLabel }) {
  if (visualType === 'data-warehouse') {
    return (
      <div className="rounded-2xl border border-black/[0.07] bg-[#111111] p-5 text-white shadow-soft">
        <div className="flex items-center justify-between text-[11px] font-mono text-white/55 mb-4">
          <span className="inline-flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-[#4263EB]" />
            ETL &amp; DATA MODELING PIPELINE
          </span>
          <span className="rounded-full bg-[#4263EB]/20 px-2.5 py-0.5 text-[#93C5FD]">SQL</span>
        </div>

        <div className="space-y-2.5">
          {[
            { step: '01', name: 'Data Mapping', detail: 'Source-to-target enterprise schemas' },
            { step: '02', name: 'ETL Transformation', detail: 'Optimized SQL extraction & joins' },
            { step: '03', name: 'Validation & QA', detail: 'Automated cleaning & quality checks' },
          ].map((stage) => (
            <div
              key={stage.step}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-bold text-[#93C5FD]">{stage.step}</span>
                <div>
                  <div className="text-xs font-semibold text-white">{stage.name}</div>
                  <div className="text-[11px] text-white/55">{stage.detail}</div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-white/35" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visualType === 'operations-dashboard') {
    return (
      <div className="rounded-2xl border border-black/[0.07] bg-[#111111] p-5 text-white shadow-soft">
        <div className="flex items-center justify-between text-[11px] font-mono text-white/55 mb-4">
          <span className="inline-flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-[#7655E8]" />
            OPS TELEMETRY &amp; WEDOURA
          </span>
          <span className="rounded-full bg-[#7655E8]/25 px-2.5 py-0.5 text-[#C4B5FD]">GCP Sync</span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 mb-3">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-white">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#C4B5FD] transition-colors"
              >
                <span>Wedoura Booking Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C4B5FD]" />
              </a>
            ) : (
              <span>Wedoura Booking Portal</span>
            )}
            <span className="font-mono text-[10px] text-[#C4B5FD]">Next.js + REST</span>
          </div>
          {liveUrl && (
            <div className="mt-1 text-[11px] text-white/60">{liveLabel || liveUrl}</div>
          )}
          <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center text-[10px] text-white/75">
            {['Weddings', 'Photo', 'Parties', 'Spiritual'].map((cat) => (
              <div key={cat} className="rounded-lg bg-white/[0.06] py-1.5 px-1 font-medium">
                {cat}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="text-[10px] font-mono text-white/50">TELEMETRY</div>
            <div className="mt-1 text-xs font-semibold text-white">Live GPS Tracking</div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-[#7655E8]" />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="text-[10px] font-mono text-white/50">ARCHITECTURE</div>
            <div className="mt-1 text-xs font-semibold text-white">Event-Driven Sync</div>
            <div className="mt-2 flex items-center gap-1.5 text-[10px] text-[#93C5FD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4263EB]" />
              <span>Real-time Stream</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/[0.07] bg-[#111111] p-5 text-white shadow-soft">
      <div className="flex items-center justify-between text-[11px] font-mono text-white/55 mb-4">
        <span className="inline-flex items-center gap-1.5">
          <MessageSquareCode className="w-3.5 h-3.5 text-[#7655E8]" />
          FULL-STACK MODULES
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white/80">Web App</span>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {[
          { title: 'Community Portal', tag: 'User Discussions & Feeds' },
          { title: 'Payment Integration', tag: 'Secure Checkout Flow' },
          { title: 'Interactive Chatbot', tag: 'Automated User Assistance' },
        ].map((mod) => (
          <div
            key={mod.title}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
          >
            <span className="text-xs font-semibold text-white">{mod.title}</span>
            <span className="text-[11px] text-white/55">{mod.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4263EB] shadow-soft border border-black/[0.05]">
            Professional Experience
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
            Where I&apos;ve worked. What I&apos;ve built.
          </h2>
        </motion.div>

        <div className="relative space-y-8">
          <div
            className="hidden lg:block absolute left-7 top-6 bottom-6 w-px bg-gradient-to-b from-[#4263EB] via-[#7655E8] to-black/10"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:pl-20"
            >
              <div
                className="hidden lg:flex absolute left-3 top-8 h-9 w-9 items-center justify-center rounded-full bg-white border-2 shadow-soft"
                style={{ borderColor: exp.accent }}
                aria-hidden="true"
              >
                <Briefcase className="w-4 h-4" style={{ color: exp.accent }} />
              </div>

              <div className="rounded-[28px] bg-white p-6 sm:p-8 lg:p-10 shadow-soft border border-black/[0.06] hover:shadow-floating transition-shadow duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="min-w-0 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span
                        className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white"
                        style={{ backgroundColor: exp.accent }}
                      >
                        {exp.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777777]">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777777]">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-[#555555]">{exp.company}</p>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#444444]">
                          <CheckCircle2
                            className="w-4 h-4 mt-1 shrink-0"
                            style={{ color: exp.accent }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F7F7F7] border border-black/[0.06] px-3 py-1 text-xs font-medium text-[#252525]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {exp.liveUrl && (
                      <div className="mt-5">
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7655E8] transition-colors"
                        >
                          <span>{exp.liveLabel || exp.liveUrl}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 lg:col-span-5">
                    <ExperienceVisual
                      visualType={exp.visualType}
                      liveUrl={exp.liveUrl}
                      liveLabel={exp.liveLabel}
                    />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Code2, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import StackedCards from './StackedCards';
import { ABOUT_CARDS } from '../data/about';
import { PROFILE } from '../data/profile';
import aiNeuralFlow from '../assets/images/ai-neural-flow.jpg';
import heroWorkspace from '../assets/images/hero-workspace.jpg';

function AboutCardVisual({ visualType, accent }) {
  if (visualType === 'curiosity') {
    return (
      <div className="relative h-full min-h-[230px] rounded-2xl overflow-hidden border border-white/10 bg-[#0D0D12] p-5 flex flex-col justify-between">
        <img
          src={heroWorkspace}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-[#0D0D12]/65 to-transparent" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white/85">
            <Code2 className="w-3.5 h-3.5 text-[#7655E8]" />
            ANNA UNIVERSITY
          </span>
          <span className="font-mono text-xs font-bold text-[#A78BFA]">CGPA 8.40 / 10</span>
        </div>

        <div className="relative z-10 mt-6 rounded-xl border border-white/10 bg-black/60 backdrop-blur-md p-4 font-mono text-xs text-white/80 space-y-1.5">
          <div className="flex items-center gap-2 text-white/45 text-[11px] mb-1">
            <span className="h-2 w-2 rounded-full bg-[#7655E8]" />
            <span>developer.profile.json</span>
          </div>
          <div>
            <span className="text-[#A78BFA]">&quot;degree&quot;</span>: &quot;B.E. Computer Science&quot;,
          </div>
          <div>
            <span className="text-[#A78BFA]">&quot;focus&quot;</span>: [&quot;Full Stack&quot;, &quot;Data&quot;, &quot;GenAI&quot;],
          </div>
          <div>
            <span className="text-[#A78BFA]">&quot;mindset&quot;</span>: &quot;Curiosity → Shipped Systems&quot;
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'journey') {
    return (
      <div className="relative h-full min-h-[230px] rounded-2xl overflow-hidden border border-white/10 bg-[#141622] p-5 flex flex-col justify-between">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl opacity-35"
          style={{ backgroundColor: accent }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-mono text-white/85">
            <Layers className="w-3.5 h-3.5 text-[#4263EB]" />
            SYSTEM ARCHITECTURE
          </span>
          <span className="font-mono text-[11px] text-white/55">UI → API → CLOUD</span>
        </div>

        <div className="relative z-10 my-5 grid grid-cols-3 gap-2.5 text-center">
          {[
            { label: 'Client UI', sub: 'Next.js / RN' },
            { label: 'Services', sub: 'Node / Socket' },
            { label: 'Infra', sub: 'Cloud Run / AWS' },
          ].map((node, i) => (
            <div
              key={node.label}
              className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-3.5 backdrop-blur-sm"
            >
              <div className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#4263EB]/25 text-xs font-bold text-[#93C5FD]">
                0{i + 1}
              </div>
              <div className="text-xs font-semibold text-white">{node.label}</div>
              <div className="text-[10px] text-white/60 mt-0.5">{node.sub}</div>
            </div>
          ))}
        </div>

        <div className="relative z-10 rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5 flex items-center justify-between text-xs text-white/75">
          <span>End-to-end product delivery</span>
          <span className="font-mono text-[#93C5FD]">Production</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[230px] rounded-2xl overflow-hidden border border-white/10 bg-[#0D0D12] p-5 flex flex-col justify-between">
      <img
        src={aiNeuralFlow}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-[#0D0D12]/50 to-transparent" />
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-white/90">
          <Sparkles className="w-3.5 h-3.5 text-[#7655E8]" />
          CONVERGENCE
        </span>
      </div>

      <div className="relative z-10 mt-auto space-y-2">
        <div className="rounded-xl border border-white/15 bg-black/65 backdrop-blur-md p-3.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#A78BFA]">
            Active Intersection
          </div>
          <div className="mt-1 text-sm font-semibold text-white">
            Software Engineering × Data Pipelines × Applied GenAI
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7655E8] shadow-soft border border-black/[0.05]">
              About Me
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.05] text-[#111111]">
              {PROFILE.heroTagline}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] leading-relaxed text-[#555555]">
              {PROFILE.introParagraph}
            </p>
          </div>
        </motion.div>

        <StackedCards
          items={ABOUT_CARDS}
          label="About Thillai Kannan overlapping cards"
          renderCard={(card) => {
            const bgClass =
              card.theme === 'charcoal'
                ? 'bg-[#252525]'
                : card.theme === 'gradient-dark'
                  ? 'bg-gradient-to-br from-[#111111] via-[#1B1630] to-[#111111]'
                  : 'bg-[#111111]';
            return (
              <div
                className={`relative overflow-hidden rounded-[28px] sm:rounded-[32px] ${bgClass} text-white p-6 sm:p-10 lg:p-12 shadow-card border border-white/10 min-h-[450px] flex flex-col justify-between`}
              >
                <div
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[110px] opacity-30"
                  style={{ backgroundColor: card.accent }}
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center h-full">
                  <div className="min-w-0 lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-5">
                        <span
                          className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-white"
                          style={{ backgroundColor: `${card.accent}33`, border: `1px solid ${card.accent}66` }}
                        >
                          {card.tag}
                        </span>
                        <span className="text-xs font-medium text-white/55">{card.eyebrow}</span>
                      </div>

                      <h3 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white whitespace-pre-line">
                        {card.heading}
                      </h3>

                      <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-white/75">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2.5">
                      {card.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" style={{ color: card.accent }} />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 lg:col-span-5 h-full">
                    <AboutCardVisual visualType={card.visualType} accent={card.accent} />
                  </div>
                </div>
              </div>
            );
          }}
        />
      </div>
    </section>
  );
}
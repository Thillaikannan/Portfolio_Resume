import { motion } from 'framer-motion';
import { Sparkles, Bot, BookOpenCheck, Workflow, Cpu, Layers } from 'lucide-react';
import { AI_FOCUS_CARDS } from '../data/skills';
import aiNeuralFlow from '../assets/images/ai-neural-flow.jpg';

const ICON_MAP = {
  Sparkles,
  Bot,
  BookOpenCheck,
  Workflow,
  Cpu,
  Layers,
};

export default function AIFocus() {
  return (
    <section id="ai-focus" className="py-16 sm:py-24 px-3 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] sm:rounded-[40px] bg-[#111111] text-white p-6 sm:p-12 lg:p-16 shadow-card border border-white/10">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={aiNeuralFlow}
            alt=""
            className="h-full w-full object-cover object-right opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-[#111111]/60" />
          <div className="absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#7655E8]/25 blur-[130px]" />
          <div className="absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-[#4263EB]/20 blur-[130px]" />
        </div>

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mb-12"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C4B5FD]">
              AI &amp; Data Engineering
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-white">
              Exploring what&apos;s next.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70">
              Bridging production software engineering and enterprise data pipelines with modern Generative AI, agentic workflows, and retrieval architectures.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AI_FOCUS_CARDS.map((card, idx) => {
              const Icon = ICON_MAP[card.iconName] || Sparkles;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-[24px] border border-white/12 bg-white/[0.04] backdrop-blur-md p-6 hover:bg-white/[0.07] hover:border-white/25 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                      style={{
                        backgroundColor: `${card.accent}28`,
                        border: `1px solid ${card.accent}55`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: card.accent }} />
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/70">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

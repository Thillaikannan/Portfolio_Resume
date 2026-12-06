import { motion } from 'framer-motion';
import { Trophy, Medal, Shield } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/certifications';

const ICON_MAP = {
  Trophy,
  Medal,
  Shield,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7655E8] shadow-soft border border-black/[0.05]">
            Achievements
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
            Beyond the keyboard.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-[28px] bg-[#111111] text-white p-7 shadow-card border border-white/10 flex flex-col justify-between"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full blur-[70px] opacity-30 transition-opacity duration-300 group-hover:opacity-50"
                  style={{ backgroundColor: item.accent }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: `${item.accent}25`,
                        border: `1px solid ${item.accent}55`,
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: item.accent }} />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#C4B5FD]">{item.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

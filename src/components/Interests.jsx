import { motion } from 'framer-motion';
import { Gamepad2, Sprout, Compass } from 'lucide-react';
import { INTERESTS } from '../data/certifications';

function InterestVisual({ visualType, accent }) {
  if (visualType === 'gaming') {
    return (
      <div className="relative h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-[#18142C] via-[#111118] to-[#0D0D12] p-5 flex items-center justify-center border border-white/10">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 30%, #7655E8 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <Gamepad2 className="w-8 h-8 text-[#C4B5FD]" />
          </div>
          <div className="space-y-1.5 font-mono text-[11px] text-white/75">
            <div className="rounded-full bg-white/10 px-2.5 py-0.5">Strategy &amp; Reflex</div>
            <div className="rounded-full bg-[#7655E8]/25 px-2.5 py-0.5 text-[#C4B5FD]">
              Competitive Play
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'gardening') {
    return (
      <div className="relative h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0F1E1A] via-[#101820] to-[#0D0D12] p-5 flex items-center justify-center border border-white/10">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(circle at 70% 30%, #4263EB 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <Sprout className="w-8 h-8 text-emerald-300" />
          </div>
          <div className="space-y-1.5 font-mono text-[11px] text-white/75">
            <div className="rounded-full bg-white/10 px-2.5 py-0.5">Tree Plantation</div>
            <div className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-emerald-300">
              Sustainability
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-[#19162B] via-[#131729] to-[#0D0D12] p-5 flex items-center justify-center border border-white/10">
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 30%, ${accent} 0%, transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
          <Compass className="w-8 h-8 text-[#93C5FD]" />
        </div>
        <div className="space-y-1.5 font-mono text-[11px] text-white/75">
          <div className="rounded-full bg-white/10 px-2.5 py-0.5">UX &amp; Craft</div>
          <div className="rounded-full bg-[#4263EB]/25 px-2.5 py-0.5 text-[#93C5FD]">
            Product Thinking
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Interests() {
  return (
    <section id="interests" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4263EB] shadow-soft border border-black/[0.05]">
            Personal Interests
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
            Outside the code.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {INTERESTS.map((interest, idx) => (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-[28px] bg-white p-5 sm:p-6 shadow-soft border border-black/[0.06] hover:shadow-floating transition-all duration-300"
            >
              <InterestVisual visualType={interest.visualType} accent={interest.accent} />
              <div className="mt-5 px-1">
                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#111111]">
                  {interest.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                  {interest.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

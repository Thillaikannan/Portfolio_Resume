import { motion } from 'framer-motion';
import { Layout, Server, Database, Code2, Sparkles, Cloud } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Code2,
  Sparkles,
  Cloud,
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7655E8] shadow-soft border border-black/[0.05]">
              Technical Skills
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
              My technology stack.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#666666]">
            Tools, frameworks, data platforms, and AI capabilities applied across production web, mobile, and enterprise analytics systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-[28px] bg-white p-6 sm:p-7 shadow-soft border border-black/[0.06] hover:shadow-floating transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: category.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-[#777777]">
                      {category.items.length} skills
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-[#111111]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#777777]">{category.subtitle}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-xl bg-[#F7F7F7] border border-black/[0.06] px-3 py-1.5 text-xs font-semibold text-[#111111] group-hover:border-black/10 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

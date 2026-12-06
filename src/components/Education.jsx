import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/certifications';

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7655E8] shadow-soft border border-black/[0.05]">
            Education
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
            My academic foundation.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-[28px] bg-white p-7 sm:p-9 shadow-soft border border-black/[0.06] hover:shadow-floating transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
                    style={{ backgroundColor: edu.accent }}
                  >
                    <GraduationCap className="w-6 h-6" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] border border-black/[0.06] px-3 py-1 text-xs font-medium text-[#555555]">
                    <Calendar className="w-3.5 h-3.5 text-[#7655E8]" />
                    {edu.duration}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold tracking-tight text-[#111111]">
                  {edu.institution}
                </h3>
                <p className="mt-2 text-base font-semibold text-[#444444]">{edu.degree}</p>

                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#777777]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{edu.location}</span>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-black/[0.06] flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  <Award className="w-4 h-4" style={{ color: edu.accent }} />
                  <span>{edu.metricLabel}</span>
                </div>
                <span className="font-mono text-sm sm:text-base font-bold text-[#111111]">
                  {edu.metricValue}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

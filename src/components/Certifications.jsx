import { motion } from 'framer-motion';
import { BadgeCheck, Clock } from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';

export default function Certifications() {
  return (
    <section id="certifications" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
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
              Certifications
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#111111]">
              Learning never stops.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#666666]">
            Structured credentials spanning cloud infrastructure, full-stack engineering, user experience design, and agentic AI.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => {
            const isInProgress = cert.status === 'In Progress';
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-[24px] bg-white p-6 shadow-soft border border-black/[0.06] hover:shadow-floating transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#777777]">
                      {cert.issuer}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isInProgress
                          ? 'bg-[#7655E8]/12 text-[#7655E8] border border-[#7655E8]/25'
                          : 'bg-[#111111] text-white'
                      }`}
                    >
                      {isInProgress ? (
                        <Clock className="w-3.5 h-3.5" />
                      ) : (
                        <BadgeCheck className="w-3.5 h-3.5 text-[#A78BFA]" />
                      )}
                      <span>{cert.status}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-[#111111]">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#666666]">
                  <span>{cert.category}</span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: cert.accent }}
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

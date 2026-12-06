import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Terminal, Cpu, Database } from 'lucide-react';
import { PROFILE } from '../data/profile';
import heroWorkspace from '../assets/images/hero-workspace.jpg';

const IDENTITY_ICONS = [Terminal, Database, Cpu];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative px-3 sm:px-6 lg:px-8 pt-4 pb-10 sm:pb-14"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#0B0B0F] text-white shadow-card border border-white/10">
        {/* Cinematic Background with Parallax */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <img
            src={heroWorkspace}
            alt=""
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090D] via-[#09090D]/88 to-[#09090D]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-[#09090D]/60" />
        </motion.div>

        {/* Subtle Atmospheric Glows */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#7655E8]/25 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 right-10 h-80 w-80 rounded-full bg-[#4263EB]/25 blur-[120px]"
          aria-hidden="true"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end px-5 sm:px-10 lg:px-14 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 min-h-[580px] sm:min-h-[640px]">
          <div className="min-w-0 lg:col-span-8 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#7655E8] shadow-[0_0_10px_#7655E8]" />
              <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-white/90 uppercase">
                {PROFILE.heroEyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[34px] sm:text-[58px] lg:text-[74px] font-black tracking-[-0.035em] leading-[1.02] sm:leading-[0.98] text-white"
            >
              {PROFILE.heroHeadline.map((line, idx) => (
                <span key={line} className="block">
                  {idx === 2 ? (
                    <span className="bg-gradient-to-r from-white via-[#C4B5FD] to-[#93C5FD] bg-clip-text text-transparent">
                      {line}
                    </span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/75"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Three Identity Labels */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              {PROFILE.identityLabels.map((label, idx) => {
                const Icon = IDENTITY_ICONS[idx] || Terminal;
                return (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-white/90"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#7655E8]" />
                    <span>{label}</span>
                  </span>
                );
              })}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#111111] shadow-lg hover:bg-[#7655E8] hover:text-white transition-all duration-250"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-white hover:border-white/45 hover:bg-white/12 transition-all duration-250"
              >
                <Download className="w-4 h-4 text-[#A78BFA]" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Minimal Floating Technical Elements */}
          <div className="lg:col-span-4 hidden lg:flex flex-col items-end justify-between gap-4 self-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="w-full max-w-[300px]"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-2xl border border-white/15 bg-[#111111]/80 backdrop-blur-xl p-4 shadow-2xl"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-white/55 mb-2.5">
                  <span>CURRENT FOCUS</span>
                  <span className="inline-flex items-center gap-1.5 text-[#A78BFA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7655E8]" />
                    ACTIVE
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">Data Warehouse Analyst</p>
                <p className="text-xs text-white/65 mt-0.5">Cognizant • SQL, ETL &amp; Modeling</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="w-full max-w-[300px]"
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-2xl border border-white/15 bg-[#111111]/80 backdrop-blur-xl p-4 shadow-2xl"
              >
                <div className="text-[11px] font-mono text-white/55 mb-2">ENGINEERING STACK</div>
                <div className="font-mono text-xs leading-relaxed text-white/85 space-y-1">
                  <div>
                    <span className="text-[#7655E8]">const</span>{' '}
                    <span className="text-[#93C5FD]">core</span> = [
                  </div>
                  <div className="pl-3 text-white/70">&apos;React / Next.js / RN&apos;,</div>
                  <div className="pl-3 text-white/70">&apos;Node.js • Socket.io • SQL&apos;,</div>
                  <div className="pl-3 text-white/70">&apos;Gemini AI • Cloud Run&apos;</div>
                  <div>];</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-6 sm:px-10 lg:px-14 py-4 bg-black/30 backdrop-blur-md">
          <span className="text-xs font-medium text-white/60 hidden sm:inline">
            {PROFILE.heroTagline}
          </span>
          <a
            href="#about"
            className="mx-auto sm:mx-0 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-white/75 hover:text-white transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#7655E8]" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}

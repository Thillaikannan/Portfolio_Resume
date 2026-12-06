import { useState, useEffect } from 'react';
import { Download, Menu, X, Linkedin, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import MobileMenu from './MobileMenu';

export function TKMonogram({ className = 'w-9 h-9', dark = false }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl font-extrabold tracking-tight select-none transition-transform duration-300 ${
        dark ? 'bg-white text-[#111111]' : 'bg-[#111111] text-white'
      } ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className="w-full h-full p-1.5" fill="none">
        <path
          d="M5 9.5H17.5M11.25 9.5V26.5"
          stroke="currentColor"
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <path
          d="M21 9.5V26.5M30.5 9.5L21.5 18L30.5 26.5"
          stroke="#7655E8"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = PROFILE.navLinks
        .map((item) => {
          const el = document.getElementById(item.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id: item.id, top: rect.top };
        })
        .filter(Boolean);

      const current = offsets.reduce(
        (acc, item) => (item.top <= 160 ? item.id : acc),
        'home'
      );
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-3 z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full bg-white/95 backdrop-blur-xl border border-black/[0.06] px-3.5 sm:px-5 py-2.5 transition-shadow duration-300 ${
            scrolled ? 'shadow-floating' : 'shadow-soft'
          }`}
        >
          {/* Left: Mobile hamburger + TK Logo + Desktop Links */}
          <div className="flex items-center gap-2 sm:gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#111111] hover:bg-[#F7F7F7] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a
              href="#home"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label={`${PROFILE.name} Home`}
            >
              <TKMonogram className="w-9 h-9 group-hover:scale-105" />
              <span className="hidden sm:inline-block text-sm font-bold tracking-tight text-[#111111]">
                {PROFILE.shortName}
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {PROFILE.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? 'text-[#111111] bg-[#F7F7F7]'
                        : 'text-[#555555] hover:text-[#111111] hover:bg-[#F7F7F7]/70'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Socials + Download Resume (Desktop) / Let's Talk (Mobile) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 text-[#111111] hover:border-[#4263EB] hover:text-[#4263EB] hover:bg-[#4263EB]/5 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {PROFILE.contact.githubUrl && (
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 text-[#111111] hover:border-[#111111] hover:bg-black/5 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#7655E8] transition-colors duration-200 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>

            {/* Mobile "Let's Talk" replacing Sign In */}
            <a
              href="#contact"
              className="lg:hidden inline-flex items-center justify-center rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7655E8] transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>
        </motion.nav>

        <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Linkedin, ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 top-0 z-30 bg-black/25 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-40 mt-2.5 rounded-3xl bg-white/95 backdrop-blur-xl border border-black/[0.07] p-4 shadow-floating lg:hidden"
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            <div className="flex flex-col gap-1">
              {PROFILE.navLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.22 }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold text-[#111111] hover:bg-[#F7F7F7] active:bg-[#EFEFEF] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#777777]" />
                </motion.a>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-black/[0.06] flex flex-col gap-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-black/10 bg-[#F7F7F7] px-3 py-2.5 text-xs font-semibold text-[#111111] hover:border-[#4263EB] hover:text-[#4263EB] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-black/10 bg-[#F7F7F7] px-3 py-2.5 text-xs font-semibold text-[#111111] hover:border-[#7655E8] hover:text-[#7655E8] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>
              </div>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-4 py-3 text-sm font-semibold text-white hover:bg-[#7655E8] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

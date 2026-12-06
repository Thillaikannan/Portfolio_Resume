import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export default function AnnouncementBar() {
  return (
    <div className="relative z-40 w-full bg-[#111111] text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.a
          href={PROFILE.announcement.href}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="group flex items-center justify-center gap-2.5 py-2.5 text-center text-xs sm:text-[13px] font-medium text-white/85 hover:text-white transition-colors"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7655E8] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7655E8]" />
          </span>
          <span className="truncate">{PROFILE.announcement.text}</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#7655E8] transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>
      </div>
    </div>
  );
}

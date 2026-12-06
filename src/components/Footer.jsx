import { Linkedin, Mail, Download, ArrowUp } from 'lucide-react';
import { TKMonogram } from './Navbar';
import { PROFILE } from '../data/profile';

export default function Footer() {
  return (
    <footer className="px-3 sm:px-6 lg:px-8 pb-8 pt-6">
      <div className="mx-auto max-w-7xl rounded-[32px] bg-[#111111] text-white p-8 sm:p-12 shadow-card border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="min-w-0 md:col-span-5">
            <div className="flex items-center gap-3">
              <TKMonogram dark className="w-10 h-10" />
              <div>
                <div className="text-lg font-extrabold tracking-tight text-white">
                  {PROFILE.name}
                </div>
                <div className="text-xs text-white/60">
                  Full Stack Developer • Data Warehouse Analyst
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              {PROFILE.footerTagline}
            </p>
          </div>

          <div className="min-w-0 md:col-span-4">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50 mb-4">
              Navigation
            </div>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {PROFILE.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 md:col-span-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white/50 mb-4">
              Connect
            </div>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="flex items-center gap-2.5 text-white/75 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#7655E8]" />
                <span>{PROFILE.contact.email}</span>
              </a>
              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/75 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 shrink-0 text-[#4263EB]" />
                <span>{PROFILE.contact.linkedinDisplay}</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7655E8] hover:border-[#7655E8] transition-colors mt-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <span>{PROFILE.copyright}</span>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-white/75 hover:text-white hover:border-white/35 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

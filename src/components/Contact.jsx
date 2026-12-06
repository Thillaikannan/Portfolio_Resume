import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) setStatusMessage('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage('');
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Hi Thillai,\n\nMy name is ${form.name.trim()} (${form.email.trim()}).\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      'Your message is validated and prepared as an email draft in your default mail client (this static site has no backend mail server).'
    );
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[28px] sm:rounded-[40px] bg-white p-5 sm:p-10 lg:p-14 shadow-card border border-black/[0.06]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="min-w-0 lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F7] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7655E8] border border-black/[0.05]">
                Contact
              </span>
              <h2 className="mt-4 text-[28px] sm:text-5xl font-black tracking-[-0.03em] leading-[1.08] text-[#111111] break-words">
                Have an idea? Let&apos;s build something.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#555555]">
                I&apos;m always interested in connecting with developers, technology enthusiasts and people building meaningful products.
              </p>

              <div className="mt-7 space-y-3.5">
                <div className="flex items-center justify-between gap-2.5 rounded-2xl bg-[#F7F7F7] border border-black/[0.06] p-3.5 sm:p-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#777777]">
                        Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.contact.email}`}
                        className="block truncate text-xs sm:text-sm font-semibold text-[#111111] hover:text-[#7655E8] transition-colors"
                      >
                        {PROFILE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white text-[#111111] hover:border-[#7655E8] hover:text-[#7655E8] transition-colors"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <a
                  href={PROFILE.contact.phoneHref}
                  className="flex items-center gap-3 rounded-2xl bg-[#F7F7F7] border border-black/[0.06] p-3.5 sm:p-4 hover:border-black/15 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4263EB] text-white">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#777777]">
                      Phone
                    </div>
                    <div className="truncate text-xs sm:text-sm font-semibold text-[#111111]">
                      {PROFILE.contact.phone}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl bg-[#F7F7F7] border border-black/[0.06] p-3.5 sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7655E8] text-white">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#777777]">
                      Location
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#111111] break-words">
                      {PROFILE.contact.location}
                    </div>
                  </div>
                </div>

                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2.5 rounded-2xl bg-[#F7F7F7] border border-black/[0.06] p-3.5 sm:p-4 hover:border-[#4263EB]/40 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#777777]">
                        LinkedIn
                      </div>
                      <div className="truncate text-xs sm:text-sm font-semibold text-[#111111]">
                        {PROFILE.contact.linkedinDisplay}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 text-[#777777]" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-bold text-white hover:bg-[#7655E8] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>
                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-bold text-[#111111] hover:border-[#4263EB] hover:text-[#4263EB] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="min-w-0 lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[24px] sm:rounded-[28px] bg-[#111111] text-white p-5 sm:p-8 lg:p-10 shadow-card border border-white/10 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-white">Send a message</h3>
                    <p className="text-xs text-white/60 mt-0.5 break-words">
                      Validates locally and opens a pre-filled email draft to {PROFILE.contact.email}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="min-w-0">
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-white/80 mb-2">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#7655E8] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-white/80 mb-2">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#7655E8] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-white/80 mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange('subject')}
                    placeholder="Project collaboration, role opportunity, or hello"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#7655E8] focus:outline-none transition-colors"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-white/80 mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Tell me about what you're building or how we can work together..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#7655E8] focus:outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#7655E8]/40 bg-[#7655E8]/15 px-4 py-3 text-xs sm:text-sm text-[#E9D5FF]"
                  >
                    {statusMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#111111] hover:bg-[#7655E8] hover:text-white transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Compose Email</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

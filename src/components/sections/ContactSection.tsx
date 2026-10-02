import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { MagneticButton } from '../ui/MagneticButton';
import { SOCIAL_LINKS } from '../../data/socials';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/Icons';
import confetti from 'canvas-confetti';
import {
  Mail,
  Copy,
  Check,
  Send,
  FileText,
  Sparkles,
  MessageSquare,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Github: <GithubIcon className="h-5 w-5" />,
  Linkedin: <LinkedinIcon className="h-5 w-5" />,
  Mail: <Mail className="h-5 w-5" />,
  Twitter: <TwitterIcon className="h-5 w-5" />,
};

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = 'venkat.narayanan.dev@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);

    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#8b5cf6', '#06b6d4'],
    });

    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#02040a]">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-600/10 blur-[150px]" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="06"
          eyebrow="GET IN TOUCH"
          title="Let's Build Something Ambitious Together."
          subtitle="Open for AI engineering roles, high-impact technical advisory, hackathons, and collaborative software projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact & Quick Copy Email */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard className="p-8 border-sky-500/20 bg-slate-950/80">
              <h3 className="text-xl font-bold text-slate-100 mb-2">Direct Contact</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light mb-6">
                Prefer direct communication? Click below to copy my personal developer email directly to your clipboard.
              </p>

              {/* Quick Copy Email Box */}
              <div className="flex items-center justify-between rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 mb-6">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="h-5 w-5 text-sky-400 shrink-0" />
                  <span className="font-mono text-xs text-slate-200 truncate">{email}</span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  type="button"
                  className="flex items-center gap-1.5 rounded-lg bg-sky-500/10 px-3 py-1.5 font-mono text-xs text-sky-300 border border-sky-500/30 hover:bg-sky-500/20 transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels List */}
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Social Channels
              </h4>

              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 rounded-xl bg-slate-900/60 p-3 border border-slate-800 hover:border-sky-500/40 hover:text-sky-300 transition-colors text-xs text-slate-300 font-mono"
                  >
                    <span className="text-sky-400">{ICON_MAP[link.icon] || <Sparkles className="h-4 w-4" />}</span>
                    <span className="truncate">{link.name}</span>
                  </a>
                ))}
              </div>

              {/* Dynamic Resume Download Trigger */}
              <div className="mt-8 pt-6 border-t border-slate-800">
                <MagneticButton
                  variant="secondary"
                  href="/resume.pdf"
                  download="Venkat_Narayanan_AI_Engineer_Resume.pdf"
                  icon={<FileText className="h-4 w-4 text-sky-400" />}
                  className="w-full justify-center"
                >
                  DOWNLOAD CURRICULUM VITAE
                </MagneticButton>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Interactive Message Portal */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-8 border-slate-800/80 bg-slate-950/80">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100">Send a Message</h3>
                  <p className="text-xs font-mono text-slate-400">Directly reaches my active developer queue</p>
                </div>
              </div>

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center"
                >
                  <Sparkles className="mx-auto h-10 w-10 text-emerald-400 mb-3 animate-pulse" />
                  <h4 className="text-lg font-bold text-emerald-300">Message Transmitted!</h4>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
                    Thank you for reaching out. I will respond to your message promptly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Turing"
                      className="w-full rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Message / Inquiry Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, role opportunity, or collaboration idea..."
                      className="w-full rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-colors resize-none"
                    />
                  </div>

                  <MagneticButton
                    variant="primary"
                    icon={<Send className="h-4 w-4" />}
                    className="w-full justify-center mt-2"
                  >
                    TRANSMIT MESSAGE
                  </MagneticButton>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

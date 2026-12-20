import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface ContactProps {
  onToast: (message: string) => void;
}

export function Contact({ onToast }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.person.email);
    } catch {
      // Fallback copy method
      const ta = document.createElement('textarea');
      ta.value = PORTFOLIO.person.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    onToast('Email copied to clipboard');
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleDraftLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    const s = encodeURIComponent(subject.trim() || 'Hello Gopal — Portfolio Inquiry');
    const b = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PORTFOLIO.person.email}?subject=${s}&body=${b}`;
    onToast('Opening your email client with this draft');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title={PORTFOLIO.contact.headline}
          subtitle={PORTFOLIO.contact.subtext}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="h-full p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-teal-highlight)' }}>
                  Direct Channels
                </span>

                <div className="mt-6 space-y-4">
                  {/* Email Row */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl p-4"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: 'rgba(99, 102, 241, 0.14)',
                          color: 'var(--accent-indigo-hover)',
                        }}
                      >
                        <Mail className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          Email
                        </div>
                        <a
                          href={`mailto:${PORTFOLIO.person.email}`}
                          className="text-sm sm:text-[15px] font-medium truncate block hover:underline"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {PORTFOLIO.person.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors cursor-pointer shrink-0"
                      style={{
                        backgroundColor: copied ? 'rgba(20, 184, 166, 0.16)' : 'var(--card)',
                        border: copied ? '1px solid rgba(45, 212, 191, 0.4)' : '1px solid var(--border-strong)',
                        color: copied ? 'var(--accent-teal-highlight)' : 'var(--text-primary)',
                      }}
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* Location Row */}
                  <div
                    className="flex items-center gap-3 rounded-xl p-4"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: 'rgba(20, 184, 166, 0.14)',
                        color: 'var(--accent-teal-highlight)',
                      }}
                    >
                      <MapPin className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        Location
                      </div>
                      <div className="text-sm sm:text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                        {PORTFOLIO.person.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PORTFOLIO.person.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:brightness-110"
                  style={{
                    background: 'var(--signature-gradient)',
                    color: 'var(--on-signature)',
                  }}
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>

                <a
                  href={PORTFOLIO.person.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>

                <a
                  href={PORTFOLIO.person.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Clearly Labeled Email-Draft Launcher (never fakes a "Message sent" state) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard className="h-full p-7 sm:p-9">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-indigo-hover)' }}>
                  Email Draft Launcher
                </span>
                <span
                  className="font-mono-tech text-[9.5px] px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-muted)',
                  }}
                >
                  Opens mailto:
                </span>
              </div>
              <p className="text-[13.5px] leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                Compose a quick note below to launch a pre-filled draft directly inside your default email application. No data is submitted to a server.
              </p>

              <form onSubmit={handleDraftLaunch} className="space-y-4">
                <div>
                  <label
                    htmlFor="draft-subject"
                    className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Subject
                  </label>
                  <input
                    id="draft-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Opportunity / Collaboration Inquiry"
                    className="w-full rounded-xl px-4 py-2.5 text-sm transition-colors focus:outline-none"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="draft-message"
                    className="block font-mono-tech text-[11px] uppercase tracking-wider mb-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="draft-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Gopal, I reviewed your portfolio and would love to connect..."
                    className="w-full rounded-xl px-4 py-2.5 text-sm transition-colors resize-none focus:outline-none"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all cursor-pointer hover:border-teal-400/50"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Send className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal-highlight)' }} />
                  <span>Open Email Draft</span>
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, Send, Copy, CheckCheck, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative glass rounded-3xl p-8 sm:p-12 text-center mb-14 overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 opacity-20"
            style={{ background: 'radial-gradient(ellipse at center, #7c3aed 0%, transparent 70%)' }}
          />
          <div className="relative">
            <div className="section-label justify-center">Contact</div>
            <h2 className="text-3xl sm:text-5xl font-black text-text-primary mb-4">
              Let's build something
              <br />
              <span className="gradient-text">impactful together.</span>
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              Have a project in mind, want to collaborate, or just want to say hello?
              I'm always open to great conversations and new opportunities.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-primary mx-auto text-base px-8 py-4"
            >
              <Mail size={18} />
              <span>Send me an email</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-text-primary">Get in touch</h3>

            {/* Email card */}
            <div className="glass rounded-2xl p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Mail size={16} className="text-primary-light" />
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Email</p>
                  <p className="text-sm text-text-primary font-medium">{personalInfo.email}</p>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="w-9 h-9 rounded-xl glass glass-hover flex items-center justify-center text-text-secondary hover:text-primary-light transition-colors shrink-0"
                title="Copy email"
              >
                {copied ? <CheckCheck size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>

            {/* Location */}
            <div className="glass rounded-2xl p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <MapPin size={16} className="text-primary-light" />
              </div>
              <div>
                <p className="text-xs text-text-secondary">Location</p>
                <p className="text-sm text-text-primary font-medium">{personalInfo.location}</p>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Github, label: 'GitHub', href: personalInfo.github },
                { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedin },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 glass glass-hover rounded-2xl p-4 flex items-center gap-3 group"
                >
                  <Icon size={18} className="text-text-secondary group-hover:text-primary-light transition-colors" />
                  <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {submitted ? (
              <div className="glass rounded-3xl p-10 flex flex-col items-center justify-center text-center h-full">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4">
                  <CheckCheck size={28} className="text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Message sent!</h3>
                <p className="text-text-secondary text-sm">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary mt-6 text-sm"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-7 space-y-4">
                <h3 className="text-lg font-bold text-text-primary mb-5">Send a message</h3>

                {/* Name */}
                <div>
                  <label className="block text-xs text-text-secondary mb-1.5">Your name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="John Doe"
                    className="w-full bg-white/[0.04] border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs text-text-secondary mb-1.5">Email address</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="john@example.com"
                    className="w-full bg-white/[0.04] border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs text-text-secondary mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Let's build something great together..."
                    className="w-full bg-white/[0.04] border border-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 focus:bg-white/[0.06] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center py-3.5"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

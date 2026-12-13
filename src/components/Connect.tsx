import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ConnectProps {
  onOpenPlayground: () => void;
}

export function Connect({ onOpenPlayground }: ConnectProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="connect"
      className="relative z-10 overflow-hidden bg-[#0D0D10] pt-28 pb-14 text-[#FBF7F0]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #2563EB 0%, #FF5A36 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="border-b border-white/10 pb-16"
        >
          <span className="font-mono text-xs tracking-wider text-[#C8F54A] uppercase">
            05 / Connect — Finale
          </span>

          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[0.98] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Have an interesting problem?{' '}
            <span className="font-serif font-normal italic text-[#FF5A36]">
              Let&apos;s make something out of it.
            </span>
          </h2>

          {/* Interactive Email Stage */}
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="MAIL"
              className="group inline-flex items-center gap-3 rounded-full bg-[#C8F54A] px-7 py-4 text-sm font-bold text-[#111113] transition hover:scale-[1.02] hover:bg-[#FF5A36] hover:text-[#FBF7F0]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-4 font-mono text-xs text-[#FBF7F0] transition hover:border-[#C8F54A] hover:text-[#C8F54A]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#C8F54A]" />
                  <span className="text-[#C8F54A]">Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-4 font-mono text-xs text-white/75 transition hover:border-white/40 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#FF5A36]" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>
        </motion.div>

        {/* Footer Links & Hidden Lab Easter Egg */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono">
              © {new Date().getFullYear()} {PROFILE.fullName}
            </span>

            <button
              type="button"
              onClick={onOpenPlayground}
              data-cursor="SECRET LAB"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-[#C8F54A] transition hover:border-[#C8F54A] hover:bg-[#C8F54A]/10"
              title="Open Experimental Playground Console (Ctrl+K or ?)"
            >
              <Sparkles className="h-3 w-3 text-[#FF5A36]" />
              <span>Experimental Console (⌘K / ?)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#60A5FA]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#C8F54A]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.codolio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#FF5A36]"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Codolio</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

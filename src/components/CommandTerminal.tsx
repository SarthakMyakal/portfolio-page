import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, Sparkles, X } from 'lucide-react';
import { CAPABILITIES, PROFILE, PROJECTS } from '../data/portfolio';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'output' | 'accent';
  text: string;
}

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    type: 'accent',
    text: 'EXPERIMENTAL LAB CONSOLE // Type "help", click a chip, or try "art" for a surprise.',
  },
];

const QUICK_COMMANDS = ['whoami', 'drdo', 'projects', 'skills', 'links', 'contact', 'art', 'clear'];

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
}

export function CommandTerminal({ open, onClose }: CommandTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [artMode, setArtMode] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setArtMode(false);
      setLines(INITIAL_LINES);
      return;
    }

    const nextLines: TerminalLine[] = [
      ...lines,
      { id: Date.now(), type: 'cmd', text: `$ ${raw.trim()}` },
    ];

    const pushOutput = (text: string, type: 'output' | 'accent' = 'output') => {
      nextLines.push({
        id: Date.now() + Math.random(),
        type,
        text,
      });
    };

    switch (cmd) {
      case 'help':
        pushOutput(
          'Commands: whoami | drdo | projects | skills | links | contact | art | clear',
          'accent',
        );
        break;
      case 'whoami':
        pushOutput(
          `${PROFILE.fullName} — ${PROFILE.degree} @ ${PROFILE.institution} (CGPA ${PROFILE.cgpa}). Focus: Applied AI, Computer Vision, Local AI & Agentic Systems.`,
        );
        break;
      case 'drdo':
        pushOutput(
          'Research Intern @ AI Development Dept., RCI / DOAID, DRDO, Hyderabad (May–Jul 2026). Built 20,000+ image 12-class military detection/tracking/XAI pipeline (YOLOv11 + BoT-SORT + Grad-CAM) and a domain-specific RAG system.',
          'accent',
        );
        break;
      case 'projects':
        PROJECTS.forEach((p) => {
          pushOutput(`[${p.index}] ${p.title} — ${p.subtitle}`);
        });
        break;
      case 'skills':
        CAPABILITIES.forEach((cap) => {
          pushOutput(`${cap.title}: ${cap.items.map((i) => i.name).join(', ')}`);
        });
        break;
      case 'links':
        pushOutput(`GitHub:   ${PROFILE.links.github}`);
        pushOutput(`Codolio:  ${PROFILE.links.codolio}`);
        pushOutput(`LinkedIn: ${PROFILE.links.linkedin}`);
        pushOutput(`CV Repo:  ${PROFILE.links.featuredRepo}`, 'accent');
        break;
      case 'contact':
        pushOutput(`Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`, 'accent');
        break;
      case 'art':
        setArtMode((prev) => !prev);
        pushOutput('Toggled generative orbital sketch inside the playground.', 'accent');
        break;
      default:
        pushOutput(`Command not found: "${cmd}". Try "help" or click a chip below.`);
        break;
    }

    setLines(nextLines);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D10]/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[520px] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#111113] text-[#FBF7F0] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#C8F54A]">
                <Sparkles className="h-4 w-4 text-[#FF5A36]" />
                <span>sarthak@playground // interactive lab</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close playground"
                className="rounded-full p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Optional Generative Art Easter Egg Canvas */}
            {artMode && (
              <div className="relative flex h-32 items-center justify-center overflow-hidden border-b border-white/10 bg-[#0A0A0C]">
                <svg viewBox="0 0 360 120" className="h-full w-full">
                  {[0, 1, 2, 3, 4].map((ring) => (
                    <motion.circle
                      key={ring}
                      cx="180"
                      cy="60"
                      r={18 + ring * 14}
                      fill="none"
                      stroke={ring % 2 === 0 ? '#FF5A36' : '#C8F54A'}
                      strokeWidth="1.2"
                      strokeDasharray="6 6"
                      animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
                      transition={{ duration: 8 + ring * 2, repeat: Infinity, ease: 'linear' }}
                      style={{ transformOrigin: '180px 60px' }}
                    />
                  ))}
                  <circle cx="180" cy="60" r="6" fill="#2563EB" />
                </svg>
                <span className="absolute right-3 bottom-2 font-mono text-[10px] text-white/50">
                  GENERATIVE ORBITAL SKETCH
                </span>
              </div>
            )}

            {/* Output */}
            <div className="flex-1 space-y-2.5 overflow-y-auto p-5 font-mono text-xs leading-relaxed">
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.type === 'cmd'
                      ? 'text-[#FF5A36]'
                      : line.type === 'accent'
                        ? 'text-[#C8F54A]'
                        : 'text-white/85'
                  }
                >
                  {line.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-black/25 px-5 py-3">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/80 transition hover:border-[#C8F54A] hover:text-[#C8F54A]"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-black/40 px-5 py-3.5"
            >
              <span className="font-mono text-xs text-[#C8F54A]">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (e.g. drdo, projects, art, links)..."
                className="flex-1 bg-transparent font-mono text-xs text-[#FBF7F0] placeholder-white/40 outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-full bg-[#FF5A36] px-3 py-1 font-mono text-[11px] font-medium text-white transition hover:bg-[#C8F54A] hover:text-[#111113]"
              >
                <span>Run</span>
                <CornerDownLeft className="h-3 w-3" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

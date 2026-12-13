import { useRef, useState, type MouseEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

function IllustratedWavingHand({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <motion.div
      animate={
        reducedMotion
          ? undefined
          : {
              rotate: [0, 18, -8, 16, -4, 0],
            }
      }
      transition={{
        duration: 2.4,
        repeat: Infinity,
        repeatDelay: 1.8,
        ease: 'easeInOut',
      }}
      style={{ transformOrigin: '72% 82%' }}
      aria-hidden="true"
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#19191D] shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
    >
      <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none">
        <path
          d="M14.5 21V11.5C14.5 10.4 15.4 9.5 16.5 9.5C17.6 9.5 18.5 10.4 18.5 11.5V19.5"
          stroke="#FBF7F0"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M18.5 19.5V8.5C18.5 7.4 19.4 6.5 20.5 6.5C21.6 6.5 22.5 7.4 22.5 8.5V19.5"
          stroke="#FBF7F0"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M22.5 19.5V10.5C22.5 9.4 23.4 8.5 24.5 8.5C25.6 8.5 26.5 9.4 26.5 10.5V20.5"
          stroke="#FBF7F0"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M26.5 20.5V14.5C26.5 13.4 27.4 12.5 28.5 12.5C29.6 12.5 30.5 13.4 30.5 14.5V23.5C30.5 29.2 26.2 33.5 20.5 33.5C16.2 33.5 12.8 30.9 11.3 27.1L9.2 21.8C8.8 20.7 9.4 19.5 10.5 19.1C11.5 18.7 12.7 19.2 13.2 20.2L14.5 22.8"
          stroke="#FBF7F0"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 12.5C7.6 10.4 9.2 8.9 11.2 8"
          stroke="#C8F54A"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M32.5 9.5C34 10.8 35 12.5 35.4 14.4"
          stroke="#FF5A36"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function Profile() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [portraitMissing, setPortraitMissing] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const titleShift = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  return (
    <section
      id="profile"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#111113] pt-24 pb-20 text-[#FBF7F0]"
    >
      {/* Subtle Dark Architectural Grid + Ambient Color Glows */}
      <div className="bg-dark-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #FF5A36 0%, #7C3AED 55%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-8%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #2563EB 0%, #C8F54A 65%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Top Exhibition Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8F54A]/40 bg-[#C8F54A]/10 px-3 py-1 font-mono text-[11px] text-[#C8F54A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8F54A]" />
              DRDO (RCI / DOAID) RESEARCH INTERN &apos;26
            </span>
            <span className="font-mono text-[11px] text-white/55">
              BIT MESRA · EEE · {PROFILE.cgpa} CGPA
            </span>
          </div>

          <span className="font-mono text-[11px] tracking-wider text-white/50">
            01 / PROFILE
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Stage: Oversized Layered Typography */}
          <motion.div style={{ y: titleShift }} className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="font-display text-5xl leading-[0.94] font-extrabold tracking-tight sm:text-7xl lg:text-[5.1rem]"
            >
              <span className="block">Where</span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-4">
                <motion.span
                  animate={{ x: pointer.x * 22, y: pointer.y * 10 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className="font-serif text-[1.12em] font-normal italic text-[#C8F54A]"
                >
                  intelligence
                </motion.span>
                <span className="text-outline-light">learns</span>
              </span>
              <span className="mt-1 block">
                to <span className="text-[#FF5A36]">explain</span> itself.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 max-w-xl text-base leading-relaxed text-white/78 sm:text-lg"
            >
              I&apos;m <strong className="font-semibold text-white">{PROFILE.name}</strong>, an
              Electrical &amp; Electronics Engineering undergraduate at{' '}
              <span className="text-[#C8F54A]">BIT Mesra</span>. From military vision &amp; XAI at{' '}
              <strong className="font-semibold text-white">DRDO</strong> to air-gapped local RAG
              systems, I build at the intersection of{' '}
              <span className="underline decoration-[#FF5A36] decoration-2 underline-offset-4">
                Applied AI, Computer Vision &amp; Experimental Tech
              </span>
              .
            </motion.p>

            {/* Primary CTA + Profiles */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                data-cursor="ENTER"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FF5A36] px-7 py-4 text-sm font-bold text-[#FBF7F0] shadow-[0_12px_36px_rgba(255,90,54,0.32)] transition hover:scale-[1.02] hover:bg-[#C8F54A] hover:text-[#111113]"
              >
                <span>Enter the Exhibition</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-xs font-medium text-white/85 transition hover:border-[#C8F54A] hover:text-[#C8F54A]"
                >
                  <Github className="h-4 w-4" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>

                <a
                  href={PROFILE.links.codolio}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CODOLIO"
                  aria-label="Codolio"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-xs font-medium text-white/85 transition hover:border-[#FF5A36] hover:text-[#FF5A36]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>Codolio</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LINKEDIN"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-xs font-medium text-white/85 transition hover:border-[#2563EB] hover:text-[#60A5FA]"
                >
                  <Linkedin className="h-4 w-4" />
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Stage: Personal Animated Portrait & Personal Philosophy Quote */}
          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: 'easeOut' }}
            className="flex flex-col items-center text-center lg:col-span-5"
          >
            {/* Circular Portrait Container with Subtle Hover Tilt */}
            <motion.div
              animate={{
                rotateX: pointer.y * -8,
                rotateY: pointer.x * 10,
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
              style={{ transformStyle: 'preserve-3d', perspective: 900 }}
              data-cursor="SARTHAK"
              className="group relative flex items-center justify-center"
            >
              {/* Soft Ambient Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full opacity-35 blur-2xl transition duration-500 group-hover:opacity-55"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,90,54,0.55) 0%, rgba(200,245,74,0.3) 55%, transparent 78%)',
                }}
              />

              {/* Tasteful Animated Outer Accent Ring */}
              <div
                aria-hidden="true"
                className="animate-slow-spin pointer-events-none absolute -inset-3.5 rounded-full border border-dashed border-[#C8F54A]/45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#FF5A36]/55 transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Circular Photograph Frame */}
              <div className="relative h-60 w-60 overflow-hidden rounded-full border-2 border-[#FBF7F0]/20 bg-[#1B1B20] shadow-[0_24px_64px_rgba(0,0,0,0.6)] sm:h-68 sm:w-68">
                {!portraitMissing ? (
                  <img
                    src="/images/sarthak-portrait.jpg"
                    alt="Portrait of Sarthak Myakal"
                    onError={() => setPortraitMissing(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1C22] to-[#111113] p-6 text-center">
                    <span className="font-serif text-6xl italic text-[#C8F54A]">SM</span>
                    <span className="mt-2 font-mono text-[10px] leading-relaxed text-white/60">
                      Add portrait at
                      <br />
                      public/images/sarthak-portrait.jpg
                    </span>
                  </div>
                )}
              </div>

              {/* Illustrated Animated Waving Hand beside Portrait */}
              <div
                style={{ transform: 'translateZ(36px)' }}
                className="absolute -right-2 bottom-4 sm:right-0 sm:bottom-5"
              >
                <IllustratedWavingHand reducedMotion={prefersReducedMotion} />
              </div>
            </motion.div>

            {/* Editorial Quote Beneath Portrait */}
            <motion.figure
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-10 max-w-md px-2"
            >
              {/* Crafted Quotation Mark Graphic */}
              <div className="mb-3 flex justify-center">
                <svg
                  viewBox="0 0 42 30"
                  className="h-6 w-8 text-[#FF5A36]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M10.2 30C4.2 30 0 25.6 0 19.2C0 11.4 5.8 4.2 15.6 0L18.4 4.4C12.2 7.2 9.4 11.2 9.2 15.4C10.1 15.1 11.1 15 12.1 15C16.6 15 19.6 18.2 19.6 22.4C19.6 26.8 15.8 30 10.2 30ZM32.6 30C26.6 30 22.4 25.6 22.4 19.2C22.4 11.4 28.2 4.2 38 0L40.8 4.4C34.6 7.2 31.8 11.2 31.6 15.4C32.5 15.1 33.5 15 34.5 15C39 15 42 18.2 42 22.4C42 26.8 38.2 30 32.6 30Z" />
                </svg>
              </div>

              <blockquote className="font-serif text-2xl leading-[1.22] font-normal tracking-tight text-[#FBF7F0] sm:text-3xl">
                <span className="font-display text-[0.84em] font-bold tracking-tight">
                  Technology.
                </span>{' '}
                <span className="italic text-[#C8F54A]">Communication.</span>{' '}
                <span className="font-display text-[0.84em] font-bold tracking-tight">
                  Ideas.
                </span>{' '}
                <span className="italic text-[#FF5A36]">Hunger to Learn</span>
              </blockquote>
            </motion.figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

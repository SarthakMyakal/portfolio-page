import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Crosshair,
  Eye,
  Github,
  Layers,
  Radar,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';

function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}) {
  const [visionStage, setVisionStage] = useState<'yolo' | 'botsort' | 'gradcam'>('yolo');
  const [gradCamAlpha, setGradCamAlpha] = useState(72);
  const [ragStep, setRagStep] = useState(0);

  if (!project) return null;

  const isVision = project.id === 'military-object-detection-xai';
  const accentHex = project.accent === 'coral' ? '#FF5A36' : '#2563EB';

  const ragTrace = [
    {
      title: '01 · Offline Ingestion & Chunking',
      desc: 'Classified DRDO project & missile technical records parsed and split locally with overlap preservation.',
    },
    {
      title: '02 · Dense Vector Embeddings',
      desc: 'Chunks encoded into dense vectors inside a local Vector DB—zero external network exposure.',
    },
    {
      title: '03 · LangGraph Multi-Step Orchestration',
      desc: 'Stateful cyclic graph evaluates retrieval sufficiency and routes follow-up sub-queries.',
    },
    {
      title: '04 · Grounded Local LLM Interface',
      desc: 'Synthesizes contextual engineering answers anchored strictly to retrieved document passages.',
    },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#111113]/80 p-3 backdrop-blur-md sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#111113]/15 bg-[#FBF7F0] p-6 text-[#111113] shadow-2xl sm:p-10"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-5 right-5 rounded-full border border-[#111113]/15 bg-white p-2.5 text-[#111113] transition hover:bg-[#111113] hover:text-[#FBF7F0]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span
              className="rounded-full px-3 py-1 font-semibold text-white"
              style={{ backgroundColor: accentHex }}
            >
              CASE STUDY {project.index}
            </span>
            <span className="text-[#111113]/65">{project.context}</span>
            <span className="text-[#111113]/35">•</span>
            <span className="text-[#111113]/65">{project.timeframe}</span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#111113] sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 font-serif text-2xl italic text-[#57534E]">{project.tagline}</p>

          {/* Narrative 5-Part Breakdown */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E4DDD3] bg-white p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#FF5A36]">
                01 / The Problem
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#44403C]">{project.story.problem}</p>
            </div>
            <div className="rounded-2xl border border-[#E4DDD3] bg-white p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#2563EB]">
                02 / Architectural Thinking
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#44403C]">{project.story.thinking}</p>
            </div>
            <div className="rounded-2xl border border-[#E4DDD3] bg-white p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#111113]">
                03 / Implementation
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                {project.story.implemented}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E4DDD3] bg-white p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#7C3AED]">
                04 / Decisions &amp; Outcomes
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                {project.story.decisions} {project.story.outcomes}
              </p>
            </div>
          </div>

          {/* Interactive Playground Inside Case Study */}
          <div className="mt-8 rounded-2xl bg-[#111113] p-6 text-[#FBF7F0]">
            {isVision ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="font-mono text-xs text-[#C8F54A]">
                    INTERACTIVE PIPELINE EXPLORER // 20K+ IMAGES · 12 CLASSES
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'yolo', label: 'YOLOv11 Detect', icon: Crosshair },
                        { id: 'botsort', label: 'BoT-SORT Track', icon: Radar },
                        { id: 'gradcam', label: 'Grad-CAM XAI', icon: Eye },
                      ] as const
                    ).map((tab) => {
                      const Icon = tab.icon;
                      const active = visionStage === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setVisionStage(tab.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition ${
                            active
                              ? 'bg-[#FF5A36] text-white'
                              : 'bg-white/10 text-white/75 hover:bg-white/20'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative mt-5 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#09090b] p-4">
                  <div className="bg-dark-grid pointer-events-none absolute inset-0" />

                  {visionStage === 'yolo' && (
                    <div className="relative flex w-full max-w-md items-center justify-around">
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="rounded-lg border-2 border-[#C8F54A] bg-[#C8F54A]/10 px-5 py-4 font-mono text-xs text-[#C8F54A]"
                      >
                        TANK // IoU NMS
                      </motion.div>
                      <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity }}
                        className="rounded-lg border-2 border-[#FF5A36] bg-[#FF5A36]/10 px-5 py-4 font-mono text-xs text-[#FF5A36]"
                      >
                        ARMOURED VEHICLE // mAP@0.5
                      </motion.div>
                    </div>
                  )}

                  {visionStage === 'botsort' && (
                    <div className="relative flex w-full max-w-md flex-col items-center gap-3">
                      <svg className="h-20 w-full" viewBox="0 0 360 80">
                        <motion.path
                          d="M 25 60 Q 130 15, 220 45 T 335 22"
                          fill="none"
                          stroke="#C8F54A"
                          strokeWidth="2.5"
                          strokeDasharray="7 5"
                          animate={{ strokeDashoffset: [48, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        />
                        <circle cx="335" cy="22" r="7" fill="#FF5A36" />
                      </svg>
                      <span className="font-mono text-xs text-white/80">
                        Frame-to-frame ID persistence across high-speed motion
                      </span>
                    </div>
                  )}

                  {visionStage === 'gradcam' && (
                    <div className="relative flex w-full flex-col items-center gap-3">
                      <div
                        className="h-24 w-56 rounded-full blur-xl transition-opacity"
                        style={{
                          opacity: gradCamAlpha / 100,
                          background:
                            'radial-gradient(circle, rgba(255,90,54,0.95) 0%, rgba(200,245,74,0.65) 50%, rgba(37,99,235,0.25) 85%)',
                        }}
                      />
                      <div className="absolute rounded-full border border-white/20 bg-[#111113]/85 px-4 py-1.5 font-mono text-xs">
                        Grad-CAM Saliency Map ({gradCamAlpha}%)
                      </div>
                    </div>
                  )}
                </div>

                {visionStage === 'gradcam' && (
                  <div className="mt-4 flex items-center gap-4">
                    <SlidersHorizontal className="h-4 w-4 text-[#FF5A36]" />
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={gradCamAlpha}
                      onChange={(e) => setGradCamAlpha(Number(e.target.value))}
                      className="flex-1 accent-[#FF5A36]"
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="font-mono text-xs text-[#60A5FA]">
                    AIR-GAPPED LANGGRAPH ORCHESTRATION TRACE
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ragTrace.map((item, idx) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setRagStep(idx)}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                          ragStep === idx
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-white/10 text-white/75 hover:bg-white/20'
                        }`}
                      >
                        Step 0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-white/15 bg-white/5 p-5">
                  <div className="font-mono text-xs font-semibold text-[#C8F54A]">
                    {ragTrace[ragStep].title}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {ragTrace[ragStep].desc}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Stack & Repo Link */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DDD3] pt-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#111113]/15 bg-white px-3 py-1 font-mono text-xs text-[#111113]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[#111113]"
              >
                <Github className="h-4 w-4" />
                <span>Open GitHub Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectCaseStudy | null>(null);

  const previewX = useMotionValue(-300);
  const previewY = useMotionValue(-300);
  const springX = useSpring(previewX, { stiffness: 260, damping: 28 });
  const springY = useSpring(previewY, { stiffness: 260, damping: 28 });

  const handleRowMove = (e: MouseEvent<HTMLElement>) => {
    previewX.set(e.clientX + 24);
    previewY.set(e.clientY - 70);
  };

  return (
    <section
      id="projects"
      className="relative z-10 overflow-hidden bg-[#FBF7F0] py-24 text-[#111113] sm:py-32"
    >
      <div className="bg-ivory-dots pointer-events-none absolute inset-0 opacity-75" />

      {/* Pointer-Following Floating Visual Preview (Desktop) */}
      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            style={{ left: springX, top: springY }}
            className="pointer-events-none fixed z-30 hidden w-72 overflow-hidden rounded-2xl border border-[#111113]/15 bg-[#111113] p-4 text-[#FBF7F0] shadow-2xl lg:block"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-[#C8F54A]">
              <span>EXHIBITION {hoveredProject.index}</span>
              <span>CLICK TO INSPECT</span>
            </div>
            <div className="mt-2 font-display text-sm font-bold leading-snug">
              {hoveredProject.title}
            </div>
            <div className="mt-3 space-y-1.5">
              {hoveredProject.pipeline.map((stage) => (
                <div
                  key={stage.step}
                  className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 font-mono text-[10px]"
                >
                  <span
                    className={
                      hoveredProject.accent === 'coral' ? 'text-[#FF5A36]' : 'text-[#60A5FA]'
                    }
                  >
                    {stage.step}
                  </span>
                  <span className="truncate text-white/85">{stage.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col justify-between gap-6 border-b border-[#111113]/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-wider text-[#FF5A36] uppercase">
              02 / Exhibition — Selected Works
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              Two Deep{' '}
              <span className="font-serif font-normal italic text-[#2563EB]">
                Experiments
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#111113]/70">
            Hover across each installation to preview its pipeline—click to open the interactive
            engineering case study.
          </p>
        </motion.div>

        {/* Full-Width Asymmetrical Exhibition Installations */}
        <div className="space-y-14">
          {PROJECTS.map((project, idx) => {
            const isCoral = project.accent === 'coral';
            const accentColor = isCoral ? '#FF5A36' : '#2563EB';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onMouseMove={handleRowMove}
                className="group relative overflow-hidden rounded-[2rem] border border-[#111113]/12 bg-white p-7 shadow-[0_14px_44px_rgba(17,17,19,0.05)] transition hover:border-[#111113]/35 sm:p-11"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Left: Oversized Number + Crisp Human Overview */}
                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-3.5">
                        <span
                          className="font-serif text-5xl leading-none italic sm:text-6xl"
                          style={{ color: accentColor }}
                        >
                          {project.index}
                        </span>
                        <span
                          className="rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium"
                          style={{
                            borderColor: `${accentColor}40`,
                            color: accentColor,
                            backgroundColor: `${accentColor}0D`,
                          }}
                        >
                          {project.category}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        data-cursor="INSPECT"
                        className="mt-5 block text-left"
                      >
                        <h3 className="font-display text-3xl leading-[1.06] font-extrabold tracking-tight text-[#111113] transition group-hover:text-[#FF5A36] sm:text-4xl">
                          {project.title}
                        </h3>
                      </button>

                      <p className="mt-3 font-serif text-2xl italic text-[#57534E]">
                        &ldquo;{project.tagline}&rdquo;
                      </p>

                      <p className="mt-5 max-w-xl text-base leading-relaxed text-[#111113]/80">
                        {project.overviewDescription}
                      </p>

                      {/* Compact Technology Strip */}
                      <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[#111113]/75">
                        {project.overviewTech.map((tech, tIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span className="rounded-full border border-[#111113]/15 bg-[#FBF7F0] px-3 py-1 font-medium text-[#111113]">
                              {tech}
                            </span>
                            {tIdx < project.overviewTech.length - 1 && (
                              <span className="text-[#111113]/30">|</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2 rounded-full bg-[#111113] px-6 py-3 text-xs font-semibold text-[#FBF7F0] transition hover:bg-[#FF5A36]"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Open Case Study &amp; Interactive Demo</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="GITHUB"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#111113]/20 px-4 py-3 font-mono text-xs text-[#111113] transition hover:border-[#111113]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Animated Custom Architecture Blueprint */}
                  <div className="flex flex-col justify-between rounded-2xl bg-[#111113] p-6 text-[#FBF7F0] lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] text-white/60">
                        <span>SYSTEM ARCHITECTURE</span>
                        <span style={{ color: isCoral ? '#C8F54A' : '#60A5FA' }}>
                          4-STAGE FLOW
                        </span>
                      </div>

                      <div className="mt-5 space-y-3">
                        {project.pipeline.map((stage, sIdx) => (
                          <motion.div
                            key={stage.step}
                            initial={{ opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: sIdx * 0.08 }}
                            className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-white/25"
                          >
                            <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                              <span style={{ color: accentColor }}>{stage.step}</span>
                              <span className="text-white">{stage.label}</span>
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed text-white/65">
                              {stage.detail}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

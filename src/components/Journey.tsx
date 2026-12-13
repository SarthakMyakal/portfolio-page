import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { JOURNEY, type JourneyItem } from '../data/portfolio';

const FILTERS = ['All', 'Research', 'Leadership', 'Campus', 'Education'] as const;

const ACCENT_HEX: Record<JourneyItem['accent'], string> = {
  lime: '#C8F54A',
  coral: '#FF5A36',
  electric: '#60A5FA',
  violet: '#A78BFA',
};

export function Journey() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [expandedId, setExpandedId] = useState<string>('drdo');
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const items =
    filter === 'All' ? JOURNEY : JOURNEY.filter((entry) => entry.category === filter);

  return (
    <section
      id="journey"
      className="relative z-10 overflow-hidden bg-[#141418] py-24 text-[#FBF7F0] sm:py-32"
    >
      <div className="bg-dark-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-xs tracking-wider text-[#C8F54A] uppercase">
              03 / Chapters — Experience &amp; Education
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              The{' '}
              <span className="font-serif font-normal italic text-[#FF5A36]">
                Trajectory
              </span>
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-white/5 p-1.5">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                    active ? 'text-[#111113]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journey-chapter-filter"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#C8F54A]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Animated Chapter Timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-12">
          <div className="absolute top-3 bottom-3 left-2 w-[2px] bg-white/10 sm:left-4" />
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute top-3 bottom-3 left-2 w-[2px] origin-top bg-gradient-to-b from-[#C8F54A] via-[#FF5A36] to-[#2563EB] sm:left-4"
          />

          <div className="space-y-6">
            {items.map((item, idx) => {
              const isOpen = expandedId === item.id;
              const hex = ACCENT_HEX[item.accent];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition hover:border-white/25 sm:p-8"
                >
                  {/* Animated Node */}
                  <span
                    className="absolute top-9 -left-[22px] h-3.5 w-3.5 rounded-full border-2 bg-[#141418] sm:-left-[39px]"
                    style={{ borderColor: hex }}
                  />

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : item.id)}
                    data-cursor={isOpen ? 'FOLD' : 'EXPAND'}
                    className="flex w-full flex-col justify-between gap-4 text-left sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-5">
                      <span
                        className="font-serif text-4xl leading-none italic sm:text-5xl"
                        style={{ color: hex }}
                      >
                        {item.chapter}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                          <span
                            className="rounded-full border px-2.5 py-0.5"
                            style={{
                              borderColor: `${hex}55`,
                              color: hex,
                              backgroundColor: `${hex}14`,
                            }}
                          >
                            {item.category}
                          </span>
                          {item.highlight && (
                            <span className="text-white/85">{item.highlight}</span>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                          {item.title}
                        </h3>
                        <div className="mt-0.5 text-sm text-white/65">{item.organization}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="text-left sm:text-right">
                        <div className="font-mono text-xs text-white/90">{item.period}</div>
                        <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-white/50">
                          <MapPin className="h-3 w-3" style={{ color: hex }} />
                          {item.location}
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-4 w-4 text-white/60 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 border-t border-white/10 pt-5">
                          <p className="max-w-3xl text-sm leading-relaxed text-white/80">
                            {item.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

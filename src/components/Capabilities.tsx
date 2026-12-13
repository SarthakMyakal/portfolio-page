import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { CAPABILITIES, PROFILE, PROJECTS, type CapabilityItem } from '../data/portfolio';

const ACCENT_STYLES = {
  coral: '#FF5A36',
  electric: '#2563EB',
  violet: '#7C3AED',
  lime: '#65A30D',
};

export function Capabilities() {
  const [activeSkill, setActiveSkill] = useState<CapabilityItem>(CAPABILITIES[0].items[0]);

  return (
    <section
      id="capabilities"
      className="relative z-10 overflow-hidden bg-[#FBF7F0] py-24 text-[#111113] sm:py-32"
    >
      <div className="bg-ivory-dots pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 border-b border-[#111113]/15 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-xs tracking-wider text-[#2563EB] uppercase">
              04 / Capability Observatory
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              How Skills{' '}
              <span className="font-serif font-normal italic text-[#FF5A36]">
                Connect
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Live Inspector Banner */}
        <div className="mb-12 flex flex-col justify-between gap-4 rounded-3xl border border-[#111113]/12 bg-[#111113] p-6 text-[#FBF7F0] sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#C8F54A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>ACTIVE NODE INSPECTOR (HOVER OR CLICK ANY SKILL BELOW)</span>
            </div>
            <div className="mt-2 font-display text-2xl font-bold">{activeSkill.name}</div>
            <p className="mt-1 text-sm text-white/75">{activeSkill.note}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeSkill.projects.length > 0 ? (
              activeSkill.projects.map((pid) => {
                const proj = PROJECTS.find((p) => p.id === pid);
                if (!proj) return null;
                return (
                  <a
                    key={pid}
                    href="#projects"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-4 py-2 font-mono text-[11px] font-semibold text-white transition hover:bg-[#C8F54A] hover:text-[#111113]"
                  >
                    <span>
                      {proj.index}: {proj.title.split(' ').slice(0, 3).join(' ')}...
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                );
              })
            ) : (
              <span className="rounded-full border border-white/15 px-3.5 py-2 font-mono text-[11px] text-white/65">
                Core Engineering &amp; Research Foundation
              </span>
            )}
          </div>
        </div>

        {/* Experimental Editorial Matrix (No Card Grids) */}
        <div className="divide-y divide-[#111113]/12 border-t border-b border-[#111113]/12">
          {CAPABILITIES.map((group, idx) => {
            const hex = ACCENT_STYLES[group.accent];
            return (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-start gap-4 lg:col-span-5">
                  <span
                    className="font-serif text-3xl leading-none italic"
                    style={{ color: hex }}
                  >
                    {group.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#111113]">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#57534E]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:col-span-7">
                  {group.items.map((item) => {
                    const isSelected = activeSkill.name === item.name;
                    return (
                      <motion.button
                        key={item.name}
                        type="button"
                        onMouseEnter={() => setActiveSkill(item)}
                        onClick={() => setActiveSkill(item)}
                        whileHover={{ y: -2 }}
                        data-cursor="INSPECT"
                        className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                          isSelected
                            ? 'border-[#111113] bg-[#111113] text-[#C8F54A] shadow-md'
                            : 'border-[#111113]/20 bg-white text-[#111113] hover:border-[#FF5A36]'
                        }`}
                      >
                        {item.name}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Codolio & Certifications Footer Note */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs text-[#57534E]">
            Certification: <strong className="text-[#111113]">Tailwind CSS Course</strong> by
            LetsUpgrade
          </div>

          <a
            href={PROFILE.links.codolio}
            target="_blank"
            rel="noreferrer"
            data-cursor="CODOLIO"
            className="inline-flex items-center gap-2 rounded-full border border-[#111113]/20 bg-white px-4 py-2 font-mono text-xs font-medium text-[#111113] transition hover:border-[#FF5A36] hover:text-[#FF5A36]"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Explore DSA &amp; C++ Progress on Codolio ({PROFILE.handle})</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';

export const NAV_SECTIONS = [
  { id: 'profile', label: 'Profile', theme: 'dark' },
  { id: 'projects', label: 'Projects', theme: 'light' },
  { id: 'journey', label: 'Journey', theme: 'dark' },
  { id: 'capabilities', label: 'Capabilities', theme: 'light' },
  { id: 'connect', label: 'Connect', theme: 'dark' },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]['id'];

interface NavbarProps {
  onOpenPlayground: () => void;
}

export function Navbar({ onOpenPlayground }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<SectionId>('profile');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current: SectionId = 'profile';

      for (const item of NAV_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= marker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentTheme =
    NAV_SECTIONS.find((s) => s.id === activeSection)?.theme ?? 'dark';
  const isLight = currentTheme === 'light';

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#FF5A36] via-[#C8F54A] to-[#2563EB]"
      />

      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
          isLight
            ? 'border-[#111113]/10 bg-[#FBF7F0]/85 text-[#111113]'
            : 'border-white/10 bg-[#111113]/80 text-[#FBF7F0]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#profile"
            onClick={() => handleNavClick('profile')}
            data-cursor="HOME"
            className="flex items-baseline gap-2.5"
          >
            <span className="font-display text-lg font-bold tracking-tight">
              SARTHAK
            </span>
            <span className="font-serif text-xl italic text-[#FF5A36]">Myakal</span>
          </a>

          {/* Five-Section Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_SECTIONS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                    active
                      ? isLight
                        ? 'text-[#FBF7F0]'
                        : 'text-[#111113]'
                      : isLight
                        ? 'text-[#111113]/65 hover:text-[#111113]'
                        : 'text-[#FBF7F0]/65 hover:text-[#FBF7F0]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="playground-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isLight ? 'bg-[#111113]' : 'bg-[#C8F54A]'
                      }`}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Subtle Playground Trigger & Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPlayground}
              data-cursor="PLAYGROUND"
              title="Open Experimental Console (Ctrl+K or ?)"
              aria-label="Open Experimental Console"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition ${
                isLight
                  ? 'border-[#111113]/20 bg-[#111113]/5 text-[#111113] hover:bg-[#111113] hover:text-[#FBF7F0]'
                  : 'border-white/15 bg-white/5 text-[#FBF7F0] hover:border-[#C8F54A] hover:text-[#C8F54A]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A36]" />
              <span className="hidden sm:inline">Lab</span>
              <span className="hidden text-[10px] opacity-60 lg:inline">⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex rounded-full border p-2 md:hidden ${
                isLight ? 'border-[#111113]/20' : 'border-white/20'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className={`border-t px-5 py-4 md:hidden ${
              isLight
                ? 'border-[#111113]/10 bg-[#FBF7F0]'
                : 'border-white/10 bg-[#111113]'
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_SECTIONS.map((item, idx) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-[#FF5A36] text-[#FBF7F0]'
                        : isLight
                          ? 'text-[#111113]/80 hover:bg-[#111113]/5'
                          : 'text-[#FBF7F0]/80 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-75">0{idx + 1}</span>
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

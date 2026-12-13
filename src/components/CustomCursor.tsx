import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointerDevice, setIsPointerDevice] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setIsPointerDevice(finePointer);
    if (!finePointer || prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const cursorText = target?.getAttribute('data-cursor') || null;
      setLabel(cursorText);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion, rawX, rawY, visible]);

  if (!isPointerDevice || prefersReducedMotion || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block"
    >
      {label ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-full bg-[#C8F54A] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#111113] shadow-lg"
        >
          {label}
        </motion.div>
      ) : (
        <div className="h-5 w-5 rounded-full border-[1.5px] border-[#FF5A36] bg-[#FF5A36]/10 backdrop-blur-[1px] transition-transform duration-150" />
      )}
    </motion.div>
  );
}

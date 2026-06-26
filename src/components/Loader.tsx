import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<'falling' | 'sliding' | 'revealing' | 'zooming' | 'done'>('falling');

  useEffect(() => {
    // Phase 1: Dot drops from top of screen to center
    const t1 = setTimeout(() => {
      setPhase('sliding');
    }, 1100);

    // Phase 2: Dot slides right and text reveals
    const t2 = setTimeout(() => {
      setPhase('revealing');
    }, 1450);

    // Phase 3: Hold logo and begin zoom circle portal expansion
    const t3 = setTimeout(() => {
      setPhase('zooming');
    }, 2250);

    // Phase 4: Complete zoom and fade out overlay
    const t4 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 bg-white dark:bg-[#0b0f19] flex items-center justify-center overflow-hidden"
        >
          {/* Portal zoom circle expanding from where the dot resides */}
          {phase === 'zooming' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 160 }}
              transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
              className="absolute w-[24px] h-[24px] rounded-full bg-white dark:bg-[#0b0f19] z-50 pointer-events-none"
              style={{
                // Align relative to the dot's final position after text reveal
                x: 64, 
                y: -4,
              }}
            />
          )}

          {/* Logo animation block */}
          <div className="relative flex items-center justify-center font-sans">
            <motion.div
              initial={{ width: 0 }}
              animate={phase === 'revealing' || phase === 'zooming' ? { width: 'auto' } : { width: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden flex"
            >
              <span className="text-5xl md:text-6xl font-extrabold text-[#0f172a] dark:text-white tracking-tight leading-none pr-1">
                Teczo
              </span>
            </motion.div>

            {/* Glowing Emerald Dot */}
            <motion.span
              initial={{ y: -600, x: 0 }}
              animate={
                phase === 'falling'
                  ? { y: 0, x: 0 }
                  : phase === 'sliding' || phase === 'revealing' || phase === 'zooming'
                  ? { y: 0, x: 4 }
                  : {}
              }
              transition={
                phase === 'falling'
                  ? { type: 'spring', damping: 14, stiffness: 100 }
                  : { duration: 0.3, ease: 'easeOut' }
              }
              className="text-5xl md:text-6xl font-extrabold text-[#10b981] leading-none"
              style={{ display: 'inline-block' }}
            >
              .
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

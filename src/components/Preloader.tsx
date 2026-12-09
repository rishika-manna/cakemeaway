import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (params.get('autostart') === '1' || reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1750);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8EE] px-6 text-[#3D2822]"
          aria-label="Cake Me Away loading reveal"
        >
          {/* Animated miniature tiered cake & cherry gliding through the wordmark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex items-center gap-3"
          >
            <svg
              width="54"
              height="54"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="drop-shadow-sm"
            >
              {/* Cherry on top */}
              <motion.g
                initial={{ y: -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.45, type: 'spring', stiffness: 220 }}
              >
                <path d="M32 16C33 10 37 7 41 6" stroke="#6F8C4F" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="32" cy="18" r="5" fill="#C83D52" />
              </motion.g>
              {/* Top buttercream tier */}
              <rect x="19" y="23" width="26" height="12" rx="4" fill="#FBE0E5" stroke="#60453D" strokeWidth="1.8" />
              {/* Bottom buttercream tier */}
              <rect x="12" y="35" width="40" height="15" rx="5" fill="#F6B5C5" stroke="#60453D" strokeWidth="1.8" />
              {/* Scalloped pedestal */}
              <path d="M8 50H56M24 50L22 57H42L40 50" stroke="#60453D" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Wordmark entrance */}
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-3xl font-semibold tracking-[0.14em] text-[#3D2822] sm:text-5xl"
            >
              CAKE ME AWAY
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 h-[1.5px] w-44 origin-center bg-[#C83D52]"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.45 }}
            className="mt-4 text-xs tracking-[0.2em] text-[#60453D]"
          >
            100% VEGETARIAN · CUSTOMISED CLOUD BAKERY
          </motion.p>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-8 text-xs font-medium underline underline-offset-4 text-[#60453D] hover:text-[#C83D52] focus-visible:outline-2 focus-visible:outline-[#C83D52]"
          >
            Enter bakery
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

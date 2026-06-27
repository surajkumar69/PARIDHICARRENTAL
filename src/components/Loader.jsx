import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (onComplete) {
        setTimeout(onComplete, 600); // Allow exit animation to complete
      }
    }, 2800); // Total animation duration

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090D1A]"
        >
          {/* Subtle moving background lines */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            <div className="absolute w-[800px] h-[800px] -top-1/2 -left-1/4 rounded-full bg-radial-gradient from-luxury-gold/10 to-transparent filter blur-3xl animate-pulse-slow" />
            <div className="absolute w-[800px] h-[800px] -bottom-1/2 -right-1/4 rounded-full bg-radial-gradient from-luxury-gold/5 to-transparent filter blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Spinning Gold Indicator */}
            <motion.div
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: 360, opacity: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut', repeat: 0 }}
              className="mb-8 h-16 w-16 rounded-full border-2 border-transparent border-t-luxury-gold border-r-luxury-gold"
            />

            {/* Logo Name Animation */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-widest text-center"
              >
                <span className="gold-gradient-text uppercase font-heading">
                  Paridhi
                </span>
              </motion.h1>
            </div>

            <div className="overflow-hidden mt-2">
              <motion.p
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.8 }}
                className="text-xs md:text-sm tracking-[0.4em] uppercase text-slate-400 text-center"
              >
                Car Rental Indore
              </motion.p>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.2 }}
                className="h-full bg-gradient-to-r from-yellow-500 via-luxury-gold to-yellow-300"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

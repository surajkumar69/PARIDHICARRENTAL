import { useState, useEffect } from 'react';
import { Phone, ArrowUp, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingActionButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleWhatsAppClick = () => {
    const formattedPhone = "919340590019";
    const text = "Hello! I am visiting your website and would like to inquire about booking a vehicle.";
    const url = `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Floating Call Button (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40 md:left-8 md:bottom-8">
        <a
          href="tel:+919340590019"
          aria-label="Call Owner"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 border border-luxury-gold/30 hover:border-luxury-gold text-luxury-gold shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 relative group"
        >
          <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] uppercase font-bold tracking-widest text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Call +91 9340590019
          </span>
          <Phone className="w-6 h-6 animate-pulse" />
        </a>
      </div>

      {/* Floating Buttons Right Stack */}
      <div className="fixed bottom-6 right-6 z-40 md:right-8 md:bottom-8 flex flex-col space-y-4 items-end">
        {/* Back To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-luxury-gold shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          aria-label="Chat on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 relative group"
        >
          {/* Pulsing ring */}
          <div className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
          
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[10px] uppercase font-bold tracking-widest text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            WhatsApp Booking
          </span>
          <MessageSquare className="w-6 h-6 fill-current" />
        </button>
      </div>
    </>
  );
}

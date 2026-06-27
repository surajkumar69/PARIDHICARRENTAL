import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const handleBookClick = () => {
    const element = document.getElementById('contact');
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Premium Luxury Pure CSS Animated Background */}
      <div className="absolute inset-0 bg-[#0A0E1A] z-0">
        {/* Radial Lights */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-yellow-500/5 rounded-full filter blur-[100px] animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-yellow-500/3 rounded-full filter blur-[120px] pointer-events-none" />
        
        {/* Animated grid lines representing stylized highways */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(250, 204, 21, 0.4) 1px, transparent 1px), 
                              linear-gradient(90deg, rgba(250, 204, 21, 0.4) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px)',
            transformOrigin: 'top center',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))'
          }}
        />

        {/* Diagonal Gold Light Streaks simulating highway traffic lights */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-10">
          <div className="absolute w-[2px] h-[150px] bg-gradient-to-b from-transparent via-luxury-gold to-transparent -rotate-45 left-[10%] top-[-20%] animate-[bounce_12s_infinite]" />
          <div className="absolute w-[2px] h-[250px] bg-gradient-to-b from-transparent via-luxury-gold to-transparent -rotate-45 left-[40%] top-[-30%] animate-[bounce_15s_infinite_delay-2s]" />
          <div className="absolute w-[2px] h-[180px] bg-gradient-to-b from-transparent via-luxury-gold to-transparent -rotate-45 left-[75%] top-[-10%] animate-[bounce_9s_infinite_delay-4s]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto space-y-8"
        >
          {/* Header Tag */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/25 text-luxury-gold">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]">Indore's Premier Car Hire</span>
          </motion.div>

          {/* Heading */}
          <motion.h2 
            variants={itemVariants} 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
          >
            Premium Car Rental <br className="hidden md:inline" />
            Service in <span className="gold-gradient-text font-heading font-semibold">Indore</span>
          </motion.h2>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Reliable, comfortable & affordable car rental for local sightseeing, outstation trips, Indore airport transfers, premium wedding event bookings, and corporate tours.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            {/* Book Now Button */}
            <button
              onClick={handleBookClick}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-yellow-500 via-luxury-gold to-yellow-300 hover:from-yellow-400 hover:to-yellow-300 text-luxury-black font-extrabold text-sm tracking-wider uppercase flex items-center justify-center space-x-2 transition-all hover:scale-105 hover:shadow-xl hover:shadow-luxury-gold/15 duration-300 shimmer-btn active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Journey Now</span>
            </button>

            {/* Call Button */}
            <a
              href="tel:+919340590019"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-700 hover:border-luxury-gold/50 bg-slate-900/60 hover:bg-slate-900 text-white hover:text-luxury-gold font-bold text-sm tracking-wider uppercase flex items-center justify-center space-x-2 transition-all hover:scale-105 duration-300 active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 9340590019</span>
            </a>

            {/* WhatsApp Button */}
            <a
              href="https://api.whatsapp.com/send?phone=919340590019&text=Hi%2C%20I%20would%20like%20to%20book%20a%20car%20rental%20from%20Paridhi%20Car%20Rental."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-emerald-500/20 hover:border-emerald-500/50 bg-emerald-950/20 hover:bg-emerald-950/40 text-emerald-400 font-bold text-sm tracking-wider uppercase flex items-center justify-center space-x-2 transition-all hover:scale-105 duration-300 active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>WhatsApp Chat</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom trust indicators */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto pt-8 border-t border-slate-900"
        >
          <div>
            <p className="text-2xl font-bold font-heading text-luxury-gold">100%</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Verified Drivers</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-heading text-luxury-gold">24/7</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Booking Support</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-heading text-luxury-gold">Clean</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Sanitized Vehicles</p>
          </div>
          <div>
            <p className="text-2xl font-bold font-heading text-luxury-gold">0%</p>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">Hidden Charges</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

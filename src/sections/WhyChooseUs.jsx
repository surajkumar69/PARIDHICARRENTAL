import { motion } from 'framer-motion';
import { 
  UserCheck, 
  Sparkles, 
  Coins, 
  ShieldAlert, 
  Navigation, 
  Headphones, 
  Clock, 
  CheckSquare, 
  Wrench 
} from 'lucide-react';

const REASONS = [
  { title: 'Professional Drivers', icon: UserCheck, desc: 'Well-mannered, experienced chauffeurs who know Indore and highway routes perfectly.' },
  { title: 'Clean Vehicles', icon: Sparkles, desc: 'Impeccably clean interior cabins, sanitized seats, and fresh ambient smell.' },
  { title: 'Affordable Pricing', icon: Coins, desc: 'Best deals in the market with zero hidden fuel charges or surprises.' },
  { title: 'Safe Journey', icon: ShieldAlert, desc: 'Fully vetted vehicles equipped with emergency kits and standard safety equipment.' },
  { title: 'GPS Enabled', icon: Navigation, desc: 'Real-time vehicle tracking for security, route efficiency, and family peace of mind.' },
  { title: '24×7 Support', icon: Headphones, desc: 'Get assistance at any time of the night. Dedicated customer support desk.' },
  { title: 'On Time Pickup', icon: Clock, desc: 'Punctuality is our core guarantee. Drivers arrive 15 minutes before the scheduled time.' },
  { title: 'Verified Drivers', icon: CheckSquare, desc: 'Drivers undergo police verification and rigorous licensing checks.' },
  { title: 'Well Maintained Fleet', icon: Wrench, desc: 'Regular servicing and mechanical checks to prevent any breakdown during trip.' }
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="why-choose-us" className="relative py-24 bg-luxury-black overflow-hidden border-t border-slate-900/40">
      {/* Background glow light */}
      <div className="glow-light-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
            <span>The Paridhi Advantage</span>
          </div>
          <h3 className="text-3.5xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Why Travel <span className="gold-gradient-text">With Us?</span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light">
            We hold ourselves to the highest standards of safety, convenience, and premium hospitality in the Indore commercial transport industry.
          </p>
        </div>

        {/* Reasons Grid (3x3 Grid) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 rounded-3xl glass-card border border-slate-900/60 hover:border-luxury-gold/20 flex space-x-4 items-start group"
              >
                {/* Glowing Left Icon Container */}
                <div className="p-3 rounded-2xl bg-luxury-gold/5 text-luxury-gold group-hover:bg-luxury-gold/15 group-hover:scale-105 transition-all duration-300 flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-base font-bold font-heading text-white group-hover:text-luxury-gold transition-colors duration-200">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 px-8 py-5 rounded-3xl glass-panel border border-slate-900 text-sm max-w-2xl mx-auto">
            <span className="text-slate-300 font-medium">Have a specific custom requirement for your family or corporate group?</span>
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-luxury-gold font-extrabold uppercase tracking-widest text-xs border-b border-luxury-gold hover:border-white hover:text-white transition-colors duration-300"
            >
              Get a custom plan
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { 
  Plane, 
  MapPin, 
  Milestone, 
  ArrowRightLeft, 
  Sparkles, 
  Briefcase, 
  Building, 
  Train, 
  Users, 
  Heart, 
  CalendarRange, 
  Clock,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

const SERVICES_DATA = [
  { title: 'Airport Pickup', icon: Plane, desc: 'Punctual Indore Devi Ahilya Bai Holkar Airport pickup with luggage assistance.' },
  { title: 'Airport Drop', icon: Plane, desc: 'Timely drops ensuring you never miss a flight. Guaranteed on-time service.' },
  { title: 'Local Rental', icon: MapPin, desc: 'Hire a car for local travel, shopping, sightseeing, and business in Indore.' },
  { title: 'Outstation Trip', icon: Milestone, desc: 'Comfortable long-distance journeys across Madhya Pradesh and bordering states.' },
  { title: 'One Way Trip', icon: ArrowRight, desc: 'Pay only for one-way journeys to major locations like Ujjain, Bhopal, etc.' },
  { title: 'Round Trip', icon: ArrowRightLeft, desc: 'Outstation round trips with professional drivers and flexible itineraries.' },
  { title: 'Wedding Booking', icon: Sparkles, desc: 'Luxury travel configurations for weddings, guest pickups, and ceremonial events.' },
  { title: 'Corporate Booking', icon: Briefcase, desc: 'Premium executive travel plans, monthly invoicing, and corporate event logistics.' },
  { title: 'Hotel Pickup', icon: Building, desc: 'Seamless pickups from luxury hotels in Indore like Marriott, Radisson, etc.' },
  { title: 'Railway Station Pickup', icon: Train, desc: 'Timely transfers from Indore Junction (Railway Station) to your destination.' },
  { title: 'Group Tour', icon: Users, desc: '17, 20, & 26 Seater Tempo Travellers customized for group tourist groups.' },
  { title: 'Family Trip', icon: Heart, desc: 'Spacious Ertiga and Innova Crysta rentals perfect for comfortable family holidays.' },
  { title: 'Monthly Rental', icon: CalendarRange, desc: 'Corporate fleets or individual rentals on customizable long-term monthly basis.' },
  { title: '24×7 Service', icon: Clock, desc: 'Emergency client booking support and roadside assistance available round-the-clock.' }
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="services" className="relative py-24 bg-luxury-dark/30 border-t border-slate-900/60 overflow-hidden">
      {/* Glow Lights */}
      <div className="glow-light-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
            <span>Our Premium Services</span>
          </div>
          <h3 className="text-3.5xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Specialized <span className="gold-gradient-text">Travel Offerings</span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light">
            We provide a diverse portfolio of vehicle solutions matching your exact schedule and comfort expectations.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="p-6 rounded-3xl glass-card border border-slate-900/60 hover:border-luxury-gold/20 flex flex-col items-start justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  {/* Service Icon inside glowing sphere */}
                  <div className="p-3.5 rounded-2xl bg-luxury-gold/5 text-luxury-gold group-hover:bg-luxury-gold/10 group-hover:scale-105 transition-all duration-300 inline-block">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <h4 className="text-lg font-bold font-heading text-white group-hover:text-luxury-gold transition-colors duration-200">
                    {service.title}
                  </h4>
                  
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    {service.desc}
                  </p>
                </div>
                
                {/* Subtle link indicator */}
                <div className="pt-2 text-[10px] uppercase font-bold tracking-wider text-slate-500 group-hover:text-luxury-gold flex items-center space-x-1 transition-colors duration-300">
                  <span>Available</span>
                  <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse ml-1" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

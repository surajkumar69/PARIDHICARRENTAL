import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Rahul Sharma',
    location: 'Indore, MP',
    text: 'Extremely professional service. We booked the Maruti Ertiga for an outstation trip to Ujjain Mahakal. The driver was 15 mins early, the vehicle was spotless, and the ride was exceptionally smooth. Highly recommended!',
    rating: 5,
    tag: 'Family Trip'
  },
  {
    name: 'Priya Patel',
    location: 'Mumbai, Maharashtra',
    text: 'Booked the Toyota Innova Crysta for our corporate delegates visiting our Indore office. Piyush Dusad organized everything perfectly. Excellent clean cabin, polite professional chauffeur. Very satisfied with the corporate standards.',
    rating: 5,
    tag: 'Corporate Travel'
  },
  {
    name: 'Sameer Khan',
    location: 'Indore, MP',
    text: 'We rented the 26 Seater Tempo Traveller for family transport during a wedding. The vehicle AC was very powerful even in summer heat, and pricing was fully transparent. No hidden per-KM drama. Very dependable!',
    rating: 5,
    tag: 'Wedding Booking'
  },
  {
    name: 'Anjali Joshi',
    location: 'Bhopal, MP',
    text: 'Incredible airport transfer experience. Booking was handled instantly over WhatsApp. The driver monitored my flight landing and was waiting right outside Indore Airport arrival. Safe, sanitized, and super fast.',
    rating: 5,
    tag: 'Airport Transfer'
  },
  {
    name: 'Vikram Singh',
    location: 'Delhi, NCR',
    text: 'Excellent service for outstation tours. Rented the Force Urbania for a weekend family sightseeing trip to Mandu and Maheshwar. Excellent premium seating, very comfortable suspension, and great driver.',
    rating: 5,
    tag: 'Group Sightseeing'
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' }
    })
  };

  return (
    <section id="testimonials" className="relative py-24 bg-luxury-dark/40 overflow-hidden border-t border-slate-900/60">
      {/* Background glow light */}
      <div className="glow-light-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
            <span>Verified Customer Reviews</span>
          </div>
          <h3 className="text-3.5xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            What Our <span className="gold-gradient-text">Clients Say</span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light">
            We take pride in serving our customers with high-quality standards. Here are verified reviews from premium Indian customers.
          </p>
        </div>

        {/* Testimonials Slider Area */}
        <div className="relative max-w-4xl mx-auto px-4">
          
          {/* Quote mark ornament */}
          <div className="absolute -top-10 -left-6 opacity-[0.03] text-luxury-gold pointer-events-none">
            <Quote className="w-40 h-40" />
          </div>

          <div className="min-h-[280px] md:min-h-[220px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full p-8 md:p-12 rounded-3xl glass-panel border border-slate-900 shadow-2xl flex flex-col justify-between space-y-6 relative"
              >
                {/* 5-Star Rating & category tag */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {[...Array(REVIEWS[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded bg-slate-900 text-[10px] uppercase font-bold tracking-widest text-slate-400 border border-slate-800">
                    {REVIEWS[activeIndex].tag}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-sm md:text-base text-slate-200 leading-relaxed font-light italic">
                  "{REVIEWS[activeIndex].text}"
                </p>

                {/* Reviewer Details */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-900">
                  <div>
                    <h4 className="font-bold text-white text-sm font-heading">{REVIEWS[activeIndex].name}</h4>
                    <p className="text-xs text-slate-500">{REVIEWS[activeIndex].location}</p>
                  </div>
                  <Quote className="w-8 h-8 text-luxury-gold/15" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={handlePrev}
              aria-label="Previous review"
              className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-luxury-gold transition-all hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider Dots */}
            <div className="flex space-x-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > activeIndex ? 1 : -1);
                    setActiveIndex(i);
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-luxury-gold' : 'w-2 bg-slate-800'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next review"
              className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-luxury-gold transition-all hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

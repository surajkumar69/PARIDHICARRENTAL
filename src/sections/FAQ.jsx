import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: 'What vehicles are available for hire in your Indore fleet?',
    answer: 'We offer an authentic, clean range of commercial vehicles: Maruti Dzire (Sedan), Toyota Innova Crysta (Premium MPV), Maruti Ertiga (7-Seater MPV), and multi-seater Tempo Travellers (in 17, 20, and 26-seater variants) along with the super-luxury Force Urbania coach.'
  },
  {
    question: 'Are driver allowances and fuel costs included in the rental?',
    answer: 'Yes! Fuel costs and driver charges are included in all our package estimates. Toll taxes, state border permits, and parking fees are typically charged on actuals during the trip unless you choose a custom all-inclusive fixed package.'
  },
  {
    question: 'Do you offer self-drive cars in Indore?',
    answer: 'No. To maintain the high safety standards, vehicle cleanliness, and mechanical reliability of our premium fleet, we exclusively offer commercial vehicles with our hand-picked, verified professional drivers.'
  },
  {
    question: 'How do I book a vehicle, and what is the payment structure?',
    answer: 'Booking is simple: submit a query via our online form, which will instantly load a pre-filled template on WhatsApp to owner Piyush Dusad. We ask for a small advance booking token to reserve the date and vehicle. The remaining balance is payable during or at the end of the trip.'
  },
  {
    question: 'Can you handle wedding events and large corporate bookings?',
    answer: 'Yes. We specialize in wedding guest coordination, luxury bride/groom entries, and long-term corporate vehicle leasing. We can customize a dedicated pool of cars and coaches for events in and around Indore.'
  },
  {
    question: 'Are your vehicles safe and tracked via GPS?',
    answer: 'Passenger safety is our highest priority. All vehicles in our fleet are equipped with functional GPS tracking devices for real-time location monitoring and speed limit compliance.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="relative py-24 bg-luxury-black overflow-hidden border-t border-slate-900/40">
      {/* Background glow light */}
      <div className="glow-light-2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
            <span>Faqs & Inquiries</span>
          </div>
          <h3 className="text-3.5xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light">
            Find answers to commonly asked questions about booking payments, fleet guidelines, and driver regulations.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className={`rounded-3xl border transition-all duration-300 ${
                  isOpen 
                    ? 'bg-slate-900/50 border-luxury-gold/30 shadow-lg' 
                    : 'bg-slate-900/20 border-slate-900 hover:border-slate-800'
                }`}
              >
                {/* Accordion Trigger Head */}
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex items-center space-x-4">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${isOpen ? 'text-luxury-gold' : 'text-slate-500'}`} />
                    <span className="font-bold text-sm sm:text-base text-white tracking-wide">
                      {faq.question}
                    </span>
                  </div>
                  <div className="p-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
                    {isOpen ? <Minus className="w-4 h-4 text-luxury-gold" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-14 text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                        <hr className="border-slate-800/80 mb-4" />
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

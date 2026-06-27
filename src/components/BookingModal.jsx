import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BookingForm from './BookingForm';

export default function BookingModal({ isOpen, onClose, vehicle }) {
  if (!isOpen || !vehicle) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-luxury-gold/20 shadow-2xl p-6 md:p-8 no-scrollbar"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white transition-all hover:scale-105 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
            {/* Left Column: Vehicle Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-semibold uppercase tracking-wider">
                  {vehicle.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-heading text-white mt-2">
                  {vehicle.name}
                </h3>
                <p className="text-sm text-slate-400 mt-1">Available for Local & Outstation bookings</p>
              </div>

              {/* Vehicle Image */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>

              {/* Vehicle Features */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-luxury-gold">
                  Vehicle Highlights
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {vehicle.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-slate-300">
                      <div className="h-4 w-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-emerald-400" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Alert */}
              <div className="p-4 rounded-2xl bg-luxury-gold/5 border border-luxury-gold/10">
                <p className="text-xs font-semibold text-luxury-gold uppercase tracking-wider">
                  Rates & Pricing
                </p>
                <p className="text-sm text-slate-200 mt-1 font-medium">
                  Contact for Best Price & Custom Packages. We promise the most competitive rates in Indore.
                </p>
              </div>
            </div>

            {/* Right Column: Booking Form */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
              <h3 className="text-xl font-bold font-heading text-white mb-4">
                Enter Booking Details
              </h3>
              <BookingForm initialVehicle={vehicle.name} onSuccess={onClose} />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

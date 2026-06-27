import { Phone, Mail, MapPin, ShieldCheck, Clock, MessageSquare } from 'lucide-react';
import BookingForm from '../components/BookingForm';

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-luxury-dark/30 border-t border-slate-900/60 overflow-hidden">
      {/* Background glow light */}
      <div className="glow-light-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
            <span>Contact & Bookings</span>
          </div>
          <h3 className="text-3.5xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Plan Your <span className="gold-gradient-text">Journey Today</span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light">
            Fill out the quick reservation form below. Your request will format into a WhatsApp message directly to owner Piyush Dusad for instant confirmation.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl glass-panel border border-slate-900 space-y-6">
              <div>
                <h4 className="text-2xl font-bold font-heading text-white">Paridhi Car Rental</h4>
                <p className="text-xs text-slate-500 mt-1">Authorized Travel Operator in Indore</p>
              </div>

              <hr className="border-slate-800" />

              {/* Detail Items */}
              <div className="space-y-5 text-sm">
                
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-luxury-gold/5 text-luxury-gold flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Call Owner</p>
                    <a href="tel:+919340590019" className="text-white hover:text-luxury-gold transition-colors font-bold mt-0.5 inline-block text-base">
                      +91 9340590019
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-emerald-500/5 text-emerald-400 flex-shrink-0">
                    <MessageSquare className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">WhatsApp Inquiries</p>
                    <a 
                      href="https://api.whatsapp.com/send?phone=919340590019&text=Hello%20Paridhi%20Car%20Rental%2C%20I%20would%20like%20to%20know%20more%20about%20vehicle%20booking."
                      target="_blank"
                      rel="noreferrer"
                      className="text-white hover:text-emerald-400 transition-colors font-bold mt-0.5 inline-block text-base"
                    >
                      +91 9340590019
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-luxury-gold/5 text-luxury-gold flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Email Address</p>
                    <a href="mailto:piyushdusad159@gmail.com" className="text-slate-300 hover:text-luxury-gold transition-colors font-semibold mt-0.5 inline-block break-all">
                      piyushdusad159@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-luxury-gold/5 text-luxury-gold flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Office Location</p>
                    <p className="text-slate-300 font-medium mt-0.5">
                      Vijay Nagar, Indore,<br />Madhya Pradesh, India
                    </p>
                  </div>
                </div>

                {/* Timing */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-luxury-gold/5 text-luxury-gold flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Operation Hours</p>
                    <p className="text-slate-300 font-semibold mt-0.5">
                      24 Hours / 7 Days Booking Support
                    </p>
                  </div>
                </div>

              </div>

              <hr className="border-slate-800" />

              {/* Owner Note */}
              <div className="p-4 rounded-2xl bg-luxury-gold/5 border border-luxury-gold/10 flex items-start space-x-3 text-xs">
                <ShieldCheck className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                <p className="text-slate-400 leading-normal">
                  All details submitted through this portal are securely processed. We do not store your journey details; booking redirects directly to the owner, <strong className="text-white">Piyush Dusad</strong>, for immediate quote pricing.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl glass-panel border border-slate-900/60 shadow-xl space-y-6">
              <div>
                <h4 className="text-2xl font-bold font-heading text-white">Online Inquiry Form</h4>
                <p className="text-xs text-slate-500 mt-1">Get custom rates for Indore local tours & multi-day outstation packages</p>
              </div>
              <hr className="border-slate-800/80" />
              <BookingForm />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

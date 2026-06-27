import { useState } from 'react';
import { Users, Wind, Compass, Calendar, MessageSquare, ShieldCheck, ChevronRight } from 'lucide-react';
import BookingModal from '../components/BookingModal';

// Static image imports
import dzireImg from '../assets/dzire.jpg';
import innovaImg from '../assets/innova.jpg';
import ertigaImg from '../assets/ertiga.jpg';
import travellerImg from '../assets/traveller.jpg';
import urbaniaImg from '../assets/urbania.jpg';
import toofanImg from '../assets/toofan.jpg';

const FLEET_DATA = [
  {
    id: 'dzire',
    name: 'Maruti Dzire',
    category: 'Sedan',
    seating: '5 Seater',
    ac: true,
    driverIncluded: true,
    image: dzireImg,
    features: ['5 Seater Comfort', 'Air Conditioned (AC)', 'Driver Included', 'Local Rental', 'Outstation Tour', 'Indore Airport Transfer', 'Corporate Rental', 'Wedding Booking'],
    suitability: ['Local Rental', 'Outstation', 'Airport Transfer', 'Corporate', 'Wedding']
  },
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'Premium MPV',
    seating: '8 Seater',
    ac: true,
    driverIncluded: true,
    image: innovaImg,
    features: ['8 Seater Premium Cabin', 'Dual Air Conditioned (AC)', 'Driver Included', 'Indore Airport Pickup/Drop', 'Wedding Event Booking', 'Corporate Travel', 'Outstation Journeys'],
    suitability: ['Airport Pickup', 'Wedding', 'Corporate', 'Outstation', 'Local Rental']
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga',
    category: 'MPV',
    seating: '7 Seater',
    ac: true,
    driverIncluded: true,
    image: ertigaImg,
    features: ['7 Seater Family MPV', 'Air Conditioned (AC)', 'Driver Included', 'Local Rental', 'Outstation Trips', 'Airport Transfers', 'Family Tour Package', 'Corporate Trips'],
    suitability: ['Family Trips', 'Local Rental', 'Outstation', 'Airport Transfer', 'Corporate']
  },
  {
    id: 'traveller-17',
    name: 'Tempo Traveller 17 Seater',
    category: 'Passenger Coach',
    seating: '17 Seater',
    ac: true,
    driverIncluded: true,
    image: travellerImg,
    features: ['17 Seater Luxury Coach', 'Roof Duct Air Conditioned (AC)', 'Driver Included', 'Group Outstation Tours', 'Wedding Transport', 'Corporate Trips', 'Local Sightseeing'],
    suitability: ['Group Tours', 'Wedding', 'Corporate Trips', 'Local Rental', 'Outstation']
  },
  {
    id: 'traveller-20',
    name: 'Tempo Traveller 20 Seater',
    category: 'Passenger Coach',
    seating: '20 Seater',
    ac: true,
    driverIncluded: true,
    image: travellerImg,
    features: ['20 Seater Group Travel Coach', 'Roof Duct Air Conditioned (AC)', 'Driver Included', 'Large Group Tours', 'Religious Tour Packages', 'Event Coordination', 'Outstation Travels'],
    suitability: ['Group Travel', 'Religious Tour', 'Events', 'Local Rental', 'Outstation']
  },
  {
    id: 'traveller-26',
    name: 'Tempo Traveller 26 Seater',
    category: 'Passenger Coach',
    seating: '26 Seater',
    ac: true,
    driverIncluded: true,
    image: travellerImg,
    features: ['26 Seater Maxi Cab', 'Dual AC Duct System', 'Driver Included', 'Large Group Booking', 'Indore School Trips', 'Company Outings', 'Outstation Journeys'],
    suitability: ['Large Group Booking', 'School Trip', 'Company Tour', 'Local Rental', 'Outstation']
  },
  {
    id: 'force-urbania',
    name: 'Force Urbania',
    category: 'Premium Luxury Van',
    seating: '17 Seater',
    ac: true,
    driverIncluded: true,
    image: urbaniaImg,
    features: ['17 Seater Super-Luxury Van', 'Reclining Luxury Seats', 'Individual AC Vents', 'Professional Chauffeur', 'Corporate Business Booking', 'Premium Weddings', 'Family Luxury Tours'],
    suitability: ['Corporate', 'Wedding', 'Family Tour', 'Local Rental', 'Outstation']
  },
  {
    id: 'force-toofan',
    name: 'Force Toofan',
    category: 'MUV',
    seating: '12 Seater',
    ac: true,
    driverIncluded: true,
    image: toofanImg,
    features: ['12 Seater MUV Cabin', 'Air Conditioned (AC)', 'Professional Driver', 'Diesel Engine', 'Manual Transmission', 'Local & Outstation Tours', 'Family Travel & Airport Transfer', 'Corporate & Wedding Events'],
    suitability: ['Local Rental', 'Outstation', 'Family Tours', 'Airport Transfer', 'Corporate', 'Wedding']
  }
];

export default function Fleet() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openBookingModal = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const handleWhatsAppInquiry = (vehicleName) => {
    const formattedPhone = "919340590019";
    const text = `Hello Paridhi Car Rental, I am interested in booking the *${vehicleName}*. Can you share custom packages for Indore local / outstation travel?`;
    window.open(`https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="fleet" className="relative py-24 bg-luxury-black overflow-hidden border-t border-slate-900/40">
      <div className="glow-light-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
            <span>Our Fleet Showcase</span>
          </div>
          <h3 className="text-3.5xl sm:text-4xl md:text-5xl font-bold font-heading text-white">
            Choose Your <span className="gold-gradient-text">Premium Vehicle</span>
          </h3>
          <p className="text-slate-400 text-sm md:text-base font-light">
            Providing high-quality cars and coaches in Indore. We exclusively show original images of our verified vehicles. No stock photos or false listings.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLEET_DATA.map((vehicle) => (
            <div 
              key={vehicle.id} 
              className="glass-card rounded-3xl overflow-hidden flex flex-col group h-full border border-slate-900 hover:border-luxury-gold/20 relative"
            >
              {/* Premium Category Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-extrabold uppercase tracking-widest text-luxury-gold">
                  {vehicle.category}
                </span>
              </div>

              {/* Large Premium Card Image Container */}
              <div className="relative aspect-[16/10] bg-slate-950/40 p-4 flex items-center justify-center overflow-hidden border-b border-slate-900">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info Area */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Title and Capacity badges */}
                  <div>
                    <h4 className="text-xl font-bold font-heading text-white group-hover:text-luxury-gold transition-colors duration-200">
                      {vehicle.name}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 mt-2.5">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 text-[10px] font-semibold text-slate-300">
                        <Users className="w-3 h-3 text-luxury-gold" />
                        <span>{vehicle.seating}</span>
                      </span>
                      {vehicle.ac && (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 text-[10px] font-semibold text-slate-300">
                          <Wind className="w-3 h-3 text-luxury-gold" />
                          <span>Air Conditioned</span>
                        </span>
                      )}
                      {vehicle.driverIncluded && (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 text-[10px] font-semibold text-slate-300">
                          <ShieldCheck className="w-3 h-3 text-luxury-gold" />
                          <span>Driver Included</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Suitabilities list */}
                  <div className="border-t border-slate-900 pt-4">
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2">Suitable For</p>
                    <div className="flex flex-wrap gap-1.5">
                      {vehicle.suitability.map((suit, index) => (
                        <span key={index} className="text-[10px] px-2 py-0.5 rounded bg-slate-900/60 text-slate-400 border border-slate-900">
                          {suit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom area: Rates & Booking CTAs */}
                <div className="space-y-4 pt-4 border-t border-slate-900">
                  {/* Luxury Pricing Message */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 uppercase tracking-wider font-semibold">Pricing Structure</span>
                    <span className="text-luxury-gold font-bold uppercase tracking-wider bg-luxury-gold/5 border border-luxury-gold/10 px-2.5 py-1 rounded-lg">
                      Contact for Best Price
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-400 flex items-center justify-between">
                    <span>✔ Custom Packages Available</span>
                    <span>✔ Best Offer Guaranteed</span>
                  </div>

                  {/* CTAs */}
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 pt-2">
                    <button
                      onClick={() => openBookingModal(vehicle)}
                      className="px-3 py-3 rounded-xl border border-slate-800 hover:border-luxury-gold bg-slate-900 hover:bg-slate-900 text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-luxury-gold transition-all duration-300 flex items-center justify-center space-x-1"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => openBookingModal(vehicle)}
                      className="px-3 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-luxury-gold text-luxury-black text-[10px] font-extrabold uppercase tracking-widest hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-1"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Book Now</span>
                    </button>

                    <button
                      onClick={() => handleWhatsAppInquiry(vehicle.name)}
                      className="px-3 py-3 rounded-xl border border-emerald-500/20 hover:border-emerald-500/50 bg-emerald-950/20 hover:bg-emerald-950/40 text-emerald-400 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-1"
                    >
                      <MessageSquare className="w-3 h-3 fill-current" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Booking Dialog Modal Component */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        vehicle={selectedVehicle} 
      />
    </section>
  );
}

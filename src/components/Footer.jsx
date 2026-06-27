import { Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#090D1A] border-t border-slate-900 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-radial-gradient from-luxury-gold/5 to-transparent filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800/60">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-2xl font-bold font-heading tracking-wider uppercase bg-gradient-to-r from-yellow-100 via-luxury-gold to-yellow-500 bg-clip-text text-transparent">
                Paridhi
              </span>
              <p className="text-[10px] tracking-[0.35em] text-slate-400 font-medium uppercase -mt-1">
                Car Rental Indore
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Indore's trusted luxury car rental service. Offering Maruti Dzire, Toyota Innova Crysta, Ertiga, and multi-seater Tempo Travellers & Force Urbania coaches for local, outstation, corporate, and wedding journeys.
            </p>
            <div className="flex items-center space-x-3 text-xs text-slate-300">
              <ShieldCheck className="w-5 h-5 text-luxury-gold flex-shrink-0" />
              <span>Owner: <strong className="text-white">Piyush Dusad</strong> (Verified Business Operator)</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-luxury-gold">
              Quick Nav
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['Home', 'About', 'Fleet', 'Services', 'Why Choose Us', 'Testimonials', 'FAQ', 'Contact'].map((section) => (
                <li key={section}>
                  <button
                    onClick={() => handleNavClick(section.toLowerCase().replace(/ /g, '-'))}
                    className="hover:text-luxury-gold transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {section}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-luxury-gold">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start space-x-3">
                <Phone className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <a href="tel:+919340590019" className="hover:text-luxury-gold transition-colors font-semibold">
                    +91 9340590019
                  </a>
                  <p className="text-xs text-slate-500">Call & WhatsApp Support</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                <a href="mailto:piyushdusad159@gmail.com" className="hover:text-luxury-gold transition-colors break-all">
                  piyushdusad159@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 leading-normal">
                  Vijay Nagar, Indore,<br />Madhya Pradesh, India
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4.5 h-4.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                <span className="text-slate-400">24/7 Booking Support</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Dark themed Google Map */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-luxury-gold">
              Our Location
            </h4>
            <div className="relative h-44 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
              <iframe
                title="Paridhi Car Rental Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.578644342201!2d75.89370001496263!3d22.753177985090176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db10214a1e941%3A0xe5a1b329433602f2!2sVijay%20Nagar%2C%20Indore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: 'invert(90%) hue-rotate(180deg) grayscale(30%) contrast(90%) brightness(90%)'
                }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Paridhi Car Rental. All Rights Reserved.</p>
          <div className="flex items-center space-x-1 mt-3 sm:mt-0">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-red-500 fill-current" />
            <span>in India for Indore travellers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

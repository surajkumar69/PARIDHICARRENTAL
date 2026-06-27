import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Fleet', id: 'fleet' },
    { label: 'Services', id: 'services' },
    { label: 'Why Choose Us', id: 'why-choose-us' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact', id: 'contact' },
  ];

  // Track scrolling for progress bar and navbar background intensity
  useEffect(() => {
    const handleScroll = () => {
      // Navbar background transition threshold
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll Progress Calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 120; // offset
      for (const item of menuItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // offset for sticky navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-navbar py-3 shadow-lg shadow-black/40'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-900 pointer-events-none">
          <div
            className="h-full bg-gradient-to-r from-yellow-500 via-luxury-gold to-yellow-300 transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Premium Logo */}
            <div
              onClick={() => handleNavClick('home')}
              className="cursor-pointer flex flex-col hover:opacity-90 transition-opacity"
            >
              <span className="text-xl md:text-2xl font-bold font-heading tracking-wider uppercase bg-gradient-to-r from-yellow-100 via-luxury-gold to-yellow-500 bg-clip-text text-transparent">
                Paridhi
              </span>
              <span className="text-[8px] md:text-[9px] tracking-[0.3em] text-slate-400 font-medium uppercase -mt-1">
                Car Rental Indore
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-luxury-black bg-luxury-gold font-bold shadow-md shadow-luxury-gold/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="tel:+919340590019"
                className="flex items-center space-x-2 px-4 py-2 rounded-full border border-luxury-gold/30 hover:border-luxury-gold bg-luxury-gold/5 hover:bg-luxury-gold/10 text-luxury-gold text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call +91 9340590019</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[60px] z-40 lg:hidden px-4 pt-4 pb-6 glass-panel border-b border-luxury-gold/20 shadow-2xl"
          >
            <div className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wider uppercase transition-colors ${
                    activeSection === item.id
                      ? 'text-luxury-black bg-luxury-gold font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <hr className="border-slate-800 my-2" />
              <a
                href="tel:+919340590019"
                className="flex items-center justify-center space-x-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-yellow-500 to-luxury-gold text-luxury-black text-sm font-bold tracking-wider uppercase hover:shadow-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call Owner: Piyush Dusad</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

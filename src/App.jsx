import { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import FloatingActionButtons from './components/FloatingActionButtons';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Fleet from './sections/Fleet';
import Services from './sections/Services';
import WhyChooseUs from './sections/WhyChooseUs';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {/* Premium custom cursor for desktop */}
      <CustomCursor />

      {/* Opening Loader Animation */}
      <Loader onComplete={() => setIsLoaded(true)} />

      {/* Main Page Layout */}
      {isLoaded && (
        <div className="relative min-h-screen bg-luxury-black text-slate-100 flex flex-col font-body">
          {/* Decorative absolute background lights (shared layout) */}
          <div className="absolute top-0 inset-x-0 h-screen pointer-events-none overflow-hidden z-0">
            <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-yellow-500/10 rounded-full filter blur-[150px] animate-pulse-slow" />
          </div>

          {/* Sticky Navigation Navbar */}
          <Navbar />

          {/* Page sections */}
          <main className="flex-grow">
            <Hero />
            <About />
            <Fleet />
            <Services />
            <WhyChooseUs />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>

          {/* Location Map & Details Footer */}
          <Footer />

          {/* Floating Actions Stack */}
          <FloatingActionButtons />
        </div>
      )}
    </>
  );
}

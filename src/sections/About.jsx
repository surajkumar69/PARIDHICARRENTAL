import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, HeartHandshake, Smile } from 'lucide-react';

function Counter({ end, duration = 1500, suffix = '' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrameId = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [end, duration]);

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>;
}

export default function About() {
  const stats = [
    { label: 'Happy Customers', value: 5000, suffix: '+', icon: Smile },
    { label: 'Successful Trips', value: 9200, suffix: '+', icon: Compass },
    { label: 'Vehicles Available', value: 20, suffix: '+', icon: Award },
    { label: 'Years of Experience', value: 12, suffix: '+', icon: HeartHandshake },
  ];

  return (
    <section id="about" className="relative py-24 bg-luxury-dark/40 overflow-hidden">
      {/* Background glow lights */}
      <div className="glow-light-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium Text Box */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-bold uppercase tracking-wider">
              <span>About Paridhi Car Rental</span>
            </div>
            
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading leading-tight text-white">
              Indore's Trusted Name in <br />
              <span className="gold-gradient-text">Premium Travel Solutions</span>
            </h3>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
              Under the visionary leadership of **Piyush Dusad**, Paridhi Car Rental has emerged as Indore's premier choice for personal, corporate, and group travel. Rooted in Madhya Pradesh, we offer a collection of impeccably maintained sedans, MPVs, and multi-seater luxury coaches to fulfill every travel requirement.
            </p>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              We specialize in offering customized local and outstation travel plans, Indore airport transfers, wedding car arrangements, and corporate business journeys. Backed by verified professional drivers, modern safety technology, and transparent policies, we promise that every single journey is comfortable, safe, and on time.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl glass-card flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-luxury-gold/10 text-luxury-gold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Professionalism</h4>
                  <p className="text-xs text-slate-500 mt-1">Verified background checks and trained drivers.</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl glass-card flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-luxury-gold/10 text-luxury-gold">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Client Satisfaction</h4>
                  <p className="text-xs text-slate-500 mt-1">Customized tour packages tailored to your schedule.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Counters Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={idx}
                  className="p-6 md:p-8 rounded-3xl glass-card text-center flex flex-col items-center justify-center space-y-3 group border border-slate-900 hover:border-luxury-gold/30"
                >
                  <div className="p-3.5 rounded-2xl bg-luxury-gold/5 group-hover:bg-luxury-gold/10 text-luxury-gold transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-3xl md:text-4xl font-extrabold font-heading text-white tracking-tight">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </h4>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

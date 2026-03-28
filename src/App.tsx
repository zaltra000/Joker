import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgressRing } from './components/ui/ScrollProgressRing';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Stats } from './components/sections/Stats';
import { Marquee } from './components/sections/Marquee';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Philosophy } from './components/sections/Philosophy';
import { Contact } from './components/sections/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => {
      clearTimeout(timer);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#030303] min-h-screen text-white font-sans selection:bg-purple-500/30 selection:text-purple-200" dir="rtl">
      <AnimatePresence mode="wait">
        {loading && <Preloader />}
      </AnimatePresence>

      <CustomCursor />
      <ScrollProgressRing />

      {/* Global Backgrounds */}
      <div className="fixed inset-0 bg-mesh z-0" />
      <div className="fixed inset-0 bg-noise z-0 opacity-50" />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Stats />
        <Marquee />
        <Services />
        <Projects />
        <Philosophy />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;

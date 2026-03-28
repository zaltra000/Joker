import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Menu, X } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { useIsTouchDevice } from '../../hooks/useIsTouchDevice';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isTouchDevice = useIsTouchDevice();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'خدماتي', href: '#services' },
    { name: 'أعمالي', href: '#projects' },
    { name: 'فلسفتي', href: '#philosophy' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 md:py-4 bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'py-5 md:py-8 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-5 md:px-8 flex justify-between items-center">
          <Magnetic>
            <motion.a 
              href="#home" 
              className="text-2xl md:text-3xl font-black tracking-tighter flex items-center gap-2 group"
              whileHover={isTouchDevice ? {} : { scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Crown className="w-6 h-6 md:w-8 md:h-8 text-purple-500 group-hover:text-cyan-400 transition-colors duration-500" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:to-white transition-all">
                عبدالرحمن<span className="text-purple-500 group-hover:text-cyan-400 transition-colors">.</span>
              </span>
            </motion.a>
          </Magnetic>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <Magnetic key={i}>
                <a 
                  href={link.href} 
                  className="text-sm font-bold text-gray-300 hover:text-white transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 group-hover:w-full transition-all duration-300 ease-out" />
                </a>
              </Magnetic>
            ))}
            <Magnetic>
              <a 
                href="#contact" 
                className="ml-4 px-6 py-2.5 rounded-full bg-white text-black font-bold text-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                تواصل معي
              </a>
            </Magnetic>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl md:hidden flex flex-col justify-center items-center"
          >
            <button 
              className="absolute top-6 right-6 p-2 text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-black text-white hover:text-purple-400 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-black text-xl shadow-[0_0_30px_rgba(147,51,234,0.3)]"
              >
                تواصل معي
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

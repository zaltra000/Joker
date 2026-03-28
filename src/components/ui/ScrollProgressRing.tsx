import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export const ScrollProgressRing = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setIsVisible(latest > 0.05);
    });
  }, [scrollYProgress]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0 }}
      className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-50 cursor-pointer group"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-black/50 backdrop-blur-md rounded-full border border-white/10 shadow-lg group-hover:bg-white/10 transition-colors">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
          <motion.circle 
            cx="50" cy="50" r="46" fill="none" stroke="url(#gradient)" strokeWidth="4"
            strokeDasharray="289"
            strokeDashoffset={289}
            style={{ strokeDashoffset: useSpring(useTransform(scrollYProgress, [0, 1], [289, 0])) }}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
        <ArrowUp className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:-translate-y-1 transition-transform" />
      </div>
    </motion.div>
  );
};

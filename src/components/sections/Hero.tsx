import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Zap, ArrowLeft, ChevronDown } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { Particles } from '../ui/Particles';
import { containerVariants, itemVariants, textRevealVariants } from '../../lib/utils';

export const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.2]);

  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col items-center justify-center pt-24 md:pt-20 overflow-hidden perspective-1000">
      <Particles />
      
      <motion.div style={{ y, opacity, scale }} className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[150vw] h-[150vw] md:w-[900px] md:h-[900px] border-[1px] border-white/5 rounded-full absolute animate-[spin_60s_linear_infinite]" />
        <div className="w-[100vw] h-[100vw] md:w-[700px] md:h-[700px] border-[1px] border-white/5 rounded-full absolute animate-[spin_40s_linear_infinite_reverse]" />
        <div className="w-[60vw] h-[60vw] md:w-[500px] md:h-[500px] border-[1px] border-purple-500/20 rounded-full absolute animate-[spin_20s_linear_infinite] shadow-[inset_0_0_100px_rgba(147,51,234,0.1)]" />
      </motion.div>

      <div className="container mx-auto px-5 md:px-8 relative z-10 text-center mt-8 md:mt-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-5xl mx-auto"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 rounded-full glass-panel text-xs md:text-sm font-bold mb-8 md:mb-10 text-purple-300 border-purple-500/30 shadow-[0_0_30px_rgba(147,51,234,0.2)] backdrop-blur-xl"
          >
            <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
            <span>لا حدود للإبداع، لا قيود للمهارة</span>
          </motion.div>
          
          <div className="overflow-hidden mb-4 md:mb-6">
            <motion.h1 
              variants={textRevealVariants}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] font-black leading-[1.1] md:leading-[1.05] tracking-tight"
            >
              أنا <span className="text-gradient-purple">عبدالرحمن</span>
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8 md:mb-12">
            <motion.h1 
              variants={textRevealVariants}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[7rem] font-black leading-[1.2] md:leading-[1.1] tracking-tight"
            >
              <span className="text-gradient-joker">الجوكر</span> لمشروعك
            </motion.h1>
          </div>
          
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-2xl text-gray-400 mb-10 md:mb-14 leading-relaxed font-light max-w-3xl mx-auto px-2"
          >
            أتقن اللعبة، أبتكر القواعد، وأحول رؤيتك إلى واقع مذهل. من الأكواد المعقدة إلى التصاميم الخاطفة للأنفاس، أمتلك الورقة الرابحة لكل تحدٍ.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-8 px-4"
          >
            <Magnetic>
              <a href="#contact" className="glow-button group relative px-8 py-4 md:px-10 md:py-5 rounded-full bg-white text-black font-black text-lg md:text-xl w-full sm:w-auto transition-transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)] block">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  ابدأ اللعب معي <Zap className="w-5 h-5 md:w-6 md:h-6 fill-black" />
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#services" className="px-8 py-4 md:px-10 md:py-5 rounded-full glass-panel text-white font-bold text-lg md:text-xl hover:bg-white/10 transition-all w-full sm:w-auto flex items-center justify-center gap-3 group border-white/20 block">
                استكشف أوراقي
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-3 transition-transform" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 text-gray-500 hidden md:block"
      >
        <ChevronDown className="w-8 h-8 md:w-10 md:h-10" />
      </motion.div>
    </section>
  );
};

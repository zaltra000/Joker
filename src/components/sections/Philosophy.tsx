import { motion } from 'framer-motion';
import { Crown, Sparkles } from 'lucide-react';
import { useIsTouchDevice } from '../../hooks/useIsTouchDevice';

export const Philosophy = () => {
  const isTouchDevice = useIsTouchDevice();

  return (
    <section id="philosophy" className="py-24 md:py-40 relative z-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />
      
      <div className="container mx-auto px-5 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-sm md:text-base font-bold mb-8 backdrop-blur-md text-purple-300">
              <Crown className="w-5 h-5" />
              فلسفة الجوكر
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-black mb-8 leading-tight">
              لماذا <span className="text-gradient-purple">الجوكر؟</span>
            </h2>
            <div className="space-y-6 md:space-y-8 text-gray-400 text-lg md:text-2xl leading-relaxed font-light">
              <p>
                في لعبة الورق، الجوكر هو الورقة الوحيدة التي لا تلتزم بقواعد ثابتة. يمكنه أن يكون أي شيء تحتاجه في اللحظة المناسبة.
              </p>
              <p>
                هكذا أعمل. لا أحصر نفسي في إطار واحد. أنا المطور حين تحتاج إلى كود معقد، والمصمم حين تبحث عن واجهة مذهلة، والمخطط الاستراتيجي حين تريد بناء منتج متكامل.
              </p>
              <ul className="space-y-4 mt-8">
                {[
                  "مرونة مطلقة في التعامل مع التقنيات المختلفة.",
                  "رؤية بانورامية للمشروع من الكود إلى التصميم.",
                  "حلول مبتكرة للمشاكل المستعصية."
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    whileHover={isTouchDevice ? {} : { x: -10 }}
                    className="flex items-center gap-4 text-white font-bold text-base md:text-xl"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* 3D Joker Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="order-1 lg:order-2 flex justify-center items-center perspective-1000"
          >
            <motion.div
              whileHover={isTouchDevice ? {} : { rotateY: 15, rotateX: -10, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="w-[280px] h-[400px] sm:w-[320px] sm:h-[460px] md:w-[400px] md:h-[580px] rounded-[2rem] md:rounded-[3rem] glass-panel border-2 border-white/20 relative overflow-hidden group shadow-[0_0_50px_rgba(147,51,234,0.2)] flex flex-col justify-between p-6 md:p-8 transform-style-3d"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-transparent to-cyan-600/30 opacity-60 group-hover:opacity-100 transition-opacity duration-500 rounded-inherit" />
              
              {/* Top Left */}
              <div className="relative z-10 text-left translate-z-10">
                <div className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">J</div>
                <Crown className="w-8 h-8 md:w-12 md:h-12 text-purple-400 mt-2 drop-shadow-[0_0_15px_rgba(147,51,234,0.8)]" />
              </div>

              {/* Center */}
              <div className="relative z-10 flex-1 flex items-center justify-center translate-z-20">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150" />
                  <Sparkles className="w-24 h-24 md:w-40 md:h-40 text-white relative z-10 animate-pulse drop-shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
                </div>
              </div>

              {/* Bottom Right (Inverted) */}
              <div className="relative z-10 text-right rotate-180 translate-z-10">
                <div className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">J</div>
                <Crown className="w-8 h-8 md:w-12 md:h-12 text-cyan-400 mt-2 mr-auto drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

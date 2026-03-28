import { motion } from 'framer-motion';
import { TiltCard } from '../ui/TiltCard';
import { services } from '../../data';
import { containerVariants, itemVariants } from '../../lib/utils';

export const Services = () => {
  return (
    <section id="services" className="py-24 md:py-40 relative z-20">
      <div className="container mx-auto px-5 md:px-8">
        <div className="mb-16 md:mb-24 md:flex justify-between items-end text-center md:text-right">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl mx-auto md:mx-0"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6 md:mb-8">
              ترسانة <span className="text-gradient-joker">المهارات</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-2xl leading-relaxed">
              لا أؤمن بالتخصص الضيق. الإبداع الحقيقي يولد من تقاطع المجالات. إليك ما يمكنني تقديمه لبناء إمبراطوريتك الرقمية والمادية.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 md:auto-rows-[280px]"
        >
          {services.map((service) => (
            <TiltCard
              key={service.id}
              variants={itemVariants}
              className={`glass-panel glass-panel-hover rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden group flex flex-col justify-between min-h-[250px] md:min-h-0 ${service.colSpan} ${service.rowSpan} ${service.glowColor}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-40 group-hover:opacity-100 transition-opacity duration-700`} />
              
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 w-full h-1 ${service.accent} opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className="relative z-10 translate-z-10">
                <div className="w-12 h-12 md:w-20 md:h-20 rounded-xl md:rounded-3xl bg-black/60 border border-white/10 flex items-center justify-center mb-4 md:mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-xl md:text-4xl font-black mb-2 md:mb-4 text-white md:group-hover:text-transparent md:group-hover:bg-clip-text md:group-hover:bg-gradient-to-r md:group-hover:from-white md:group-hover:to-gray-400 transition-all">
                  {service.title}
                </h3>
              </div>
              
              <p className="text-gray-300 md:text-gray-400 text-sm md:text-xl leading-relaxed relative z-10 md:group-hover:text-gray-200 transition-colors mt-3 md:mt-0 translate-z-10">
                {service.desc}
              </p>

              <div className="absolute bottom-0 left-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-tr from-white/10 to-transparent rounded-tr-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

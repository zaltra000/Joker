import { motion } from 'framer-motion';
import { stats } from '../../data';

export const Stats = () => {
  return (
    <section className="py-12 md:py-20 relative z-20 border-t border-white/5 bg-black/40 backdrop-blur-md">
      <div className="container mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {stats.map((stat) => (
            <motion.div 
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: stat.id * 0.1 }}
              className="flex flex-col items-center justify-center text-center p-4 md:p-6 rounded-2xl md:rounded-3xl glass-panel hover:bg-white/5 transition-colors border-white/10 group"
            >
              <div className="mb-3 md:mb-4 p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-5xl font-black text-white mb-1 md:mb-2">{stat.value}</div>
              <div className="text-xs md:text-base text-gray-400 font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { motion } from 'framer-motion';
import { Briefcase, ArrowUpLeft } from 'lucide-react';
import { TiltCard } from '../ui/TiltCard';
import { projects } from '../../data';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-40 relative z-20 bg-[#020202]">
      <div className="container mx-auto px-5 md:px-8">
        <div className="mb-16 md:mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/10 text-sm md:text-base font-bold mb-6 backdrop-blur-md">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              أعمال الجوكر
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-6 md:mb-8">
              مشاريع <span className="text-gradient-cyan">تتحدث</span> عن نفسها
            </h2>
            <p className="text-gray-400 text-lg md:text-2xl leading-relaxed max-w-3xl mx-auto">
              جولة سريعة في معرض أعمالي. كل مشروع هنا هو قصة نجاح، وتحدٍ تم التغلب عليه بلمسة إبداعية.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <TiltCard className="group relative rounded-[2rem] md:rounded-[3rem] overflow-hidden glass-panel border-white/10 aspect-[4/3] md:aspect-[16/10] block w-full h-full">
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full translate-z-10 scale-110">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 md:via-black/50 to-transparent opacity-90 md:opacity-80 md:group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end z-10 translate-z-20">
                  <div className="translate-y-0 md:translate-y-8 md:group-hover:translate-y-0 transition-transform duration-500">
                    <div className={`inline-block px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold mb-3 md:mb-4 bg-gradient-to-r ${project.color} text-white`}>
                      {project.category}
                    </div>
                    <h3 className="text-2xl md:text-4xl font-black text-white mb-3 md:mb-4 leading-tight">
                      {project.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-2 mb-4 md:mb-6 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-75">
                      {project.tags?.map((tag, i) => (
                        <span key={i} className="px-2 py-1 md:px-3 md:py-1 rounded-md bg-white/10 backdrop-blur-sm text-[10px] md:text-xs font-bold text-gray-300 border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span className="text-sm md:text-base font-bold text-cyan-400">استكشف المشروع</span>
                      <ArrowUpLeft className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

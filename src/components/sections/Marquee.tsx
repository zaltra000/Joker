import { Sparkles, Target } from 'lucide-react';
import { skillsRow1, skillsRow2 } from '../../data';

export const Marquee = () => {
  return (
    <div className="py-6 md:py-8 border-y border-white/10 bg-black/60 backdrop-blur-xl overflow-hidden flex flex-col gap-4 relative z-20">
      <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#030303] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#030303] to-transparent z-10" />
      
      <div className="flex whitespace-nowrap animate-marquee items-center">
        {skillsRow1.map((skill, index) => (
          <div key={index} className="flex items-center mx-6 md:mx-10 text-xl md:text-3xl font-black text-gray-700 uppercase tracking-wider">
            <span className="text-transparent -webkit-text-stroke-[1.5px] -webkit-text-stroke-gray-700 hover:text-white hover:-webkit-text-stroke-transparent transition-all duration-300 cursor-default">
              {skill}
            </span>
            <Sparkles className="w-5 h-5 md:w-8 md:h-8 mx-6 md:mx-10 text-purple-500/40" />
          </div>
        ))}
      </div>
      
      <div className="flex whitespace-nowrap animate-marquee-reverse items-center">
        {skillsRow2.map((skill, index) => (
          <div key={index} className="flex items-center mx-6 md:mx-10 text-xl md:text-3xl font-black text-gray-700 uppercase tracking-wider">
            <span className="text-transparent -webkit-text-stroke-[1.5px] -webkit-text-stroke-gray-700 hover:text-cyan-400 hover:-webkit-text-stroke-transparent transition-all duration-300 cursor-default">
              {skill}
            </span>
            <Target className="w-5 h-5 md:w-8 md:h-8 mx-6 md:mx-10 text-cyan-500/40" />
          </div>
        ))}
      </div>
    </div>
  );
};

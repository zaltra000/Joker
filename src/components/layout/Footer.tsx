import { Crown, Github, Linkedin, Twitter } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-10 md:py-16 relative z-20 bg-[#020202]">
      <div className="container mx-auto px-5 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
        <div className="text-3xl md:text-4xl font-black tracking-tighter flex items-center gap-2">
          <Crown className="w-6 h-6 md:w-8 md:h-8 text-purple-500" />
          <span>عبدالرحمن<span className="text-purple-500">.</span></span>
        </div>
        
        <div className="text-gray-500 font-medium text-base md:text-lg text-center md:text-right">
          © {new Date().getFullYear()} عبدالرحمن عبيدة (الجوكر). صُنع بشغف وإتقان.
        </div>
        
        <div className="flex gap-5 md:gap-6">
          {[Github, Linkedin, Twitter].map((Icon, i) => (
            <Magnetic key={i}>
              <a href="#" className="w-12 h-12 md:w-14 md:h-14 rounded-full glass-panel flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 group border-white/10">
                <Icon className="w-5 h-5 md:w-6 md:h-6 text-gray-400 group-hover:text-black transition-colors" />
              </a>
            </Magnetic>
          ))}
        </div>
      </div>
    </footer>
  );
};

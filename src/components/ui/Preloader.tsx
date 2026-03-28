import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

export const Preloader = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, y: -50 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="fixed inset-0 z-[100] bg-[#030303] flex flex-col items-center justify-center"
  >
    <div className="relative">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-24 h-24 border-t-2 border-r-2 border-purple-500 rounded-full absolute -top-4 -left-4"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="w-24 h-24 border-b-2 border-l-2 border-cyan-500 rounded-full absolute -top-4 -left-4"
      />
      <Crown className="w-16 h-16 text-white relative z-10 animate-pulse" />
    </div>
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="mt-8 text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400"
    >
      جاري التحضير...
    </motion.div>
  </motion.div>
);

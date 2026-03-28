import { motion } from 'framer-motion';
import { Mail, Phone, Send, ChevronDown } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-40 relative z-20 px-4 md:px-0 bg-[#030303]">
      <div className="container mx-auto px-0 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 text-center lg:text-right"
          >
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/10 text-sm md:text-base font-bold mb-8 backdrop-blur-md">
              <Mail className="w-5 h-5 text-purple-500" />
              تواصل معي
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 md:mb-8 leading-tight">
              جاهز للعب <br className="hidden lg:block"/><span className="text-gradient-joker">ورقتك الرابحة؟</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              سواء كنت تبحث عن تطبيق برمجي معقد، تصميم يخطف الأنظار، أو محتوى يتحدث بلسانك. أنا هنا لأجعل المستحيل ممكناً. دعنا نبدأ العمل على مشروعك القادم.
            </p>

            <div className="flex flex-col gap-6 mb-12">
              <a href="mailto:abdrhmanabide@gmail.com" className="flex items-center justify-center lg:justify-start gap-6 group">
                <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center group-hover:bg-purple-500/20 transition-colors border-white/10">
                  <Mail className="w-8 h-8 text-purple-400" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 font-bold mb-1">البريد الإلكتروني</div>
                  <div className="text-xl md:text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">abdrhmanabide@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center justify-center lg:justify-start gap-6 group cursor-pointer">
                <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors border-white/10">
                  <Phone className="w-8 h-8 text-cyan-400" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 font-bold mb-1">الهاتف / واتساب</div>
                  <div className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">متاح للمشاريع الكبرى</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 glass-panel rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 relative overflow-hidden border-purple-500/20 shadow-[0_0_80px_rgba(147,51,234,0.1)]"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-cyan-500 to-emerald-500" />
            
            <h3 className="text-3xl font-black text-white mb-8">أرسل رسالة سريعة</h3>
            
            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-400 px-2">الاسم الكريم</label>
                  <input type="text" placeholder="محمد عبدالله" className="bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all placeholder:text-gray-600" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-400 px-2">البريد الإلكتروني</label>
                  <input type="email" placeholder="email@example.com" className="bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all placeholder:text-gray-600 text-left" dir="ltr" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-400 px-2">نوع الخدمة المطلوبة</label>
                <div className="relative">
                  <select className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all appearance-none cursor-pointer">
                    <option value="dev">تطوير برمجيات ومواقع</option>
                    <option value="design">تصميم واجهات / جرافيك</option>
                    <option value="content">كتابة محتوى</option>
                    <option value="other">استشارة / شيء آخر</option>
                  </select>
                  <ChevronDown className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-400 px-2">تفاصيل المشروع</label>
                <textarea placeholder="حدثني عن فكرتك الرائعة..." rows={4} className="bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all placeholder:text-gray-600 resize-none" />
              </div>

              <button className="mt-4 glow-button group relative w-full py-5 rounded-2xl bg-white text-black font-black text-xl overflow-hidden transition-transform hover:scale-[1.02] flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                <span>إرسال الطلب</span>
                <Send className="w-5 h-5 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

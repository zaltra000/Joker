import {
  Code2,
  PenTool,
  Presentation,
  FileSearch,
  Image as ImageIcon,
  Store,
  Briefcase,
  Star,
  CheckCircle
} from 'lucide-react';

export const skillsRow1 = [
  "تطوير البرمجيات", "تصميم واجهات المستخدم", "تحليل البيانات المعقدة", 
  "كتابة المحتوى الإبداعي", "تصميم العروض التقديمية", "المعالجة الرقمية للصور",
  "تطوير البرمجيات", "تصميم واجهات المستخدم", "تحليل البيانات المعقدة"
];

export const skillsRow2 = [
  "الهندسة المعمارية للمحلات", "إدارة المشاريع التقنية", "تحسين محركات البحث (SEO)",
  "الذكاء الاصطناعي", "التسويق الرقمي", "أمن المعلومات",
  "الهندسة المعمارية للمحلات", "إدارة المشاريع التقنية", "تحسين محركات البحث (SEO)"
];

export const services = [
  {
    id: 'dev',
    icon: <Code2 className="w-8 h-8 md:w-10 md:h-10 text-purple-400" />,
    title: 'هندسة البرمجيات',
    desc: 'بناء أنظمة رقمية متكاملة، تطبيقات ويب وموبايل بأداء فائق وتجربة مستخدم لا تُنسى.',
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2',
    bgGradient: 'from-purple-900/30 to-transparent',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(147,51,234,0.4)]',
    accent: 'bg-purple-500'
  },
  {
    id: 'write',
    icon: <PenTool className="w-8 h-8 md:w-10 md:h-10 text-cyan-400" />,
    title: 'صياغة المحتوى',
    desc: 'كلمات تصنع الفارق. مقالات، نصوص تسويقية، ومحتوى إبداعي يعكس هوية علامتك.',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    bgGradient: 'from-cyan-900/30 to-transparent',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]',
    accent: 'bg-cyan-500'
  },
  {
    id: 'present',
    icon: <Presentation className="w-8 h-8 md:w-10 md:h-10 text-pink-400" />,
    title: 'عروض استراتيجية',
    desc: 'تصميم عروض تقديمية تسلب الألباب وتقنع المستثمرين والعملاء من اللحظة الأولى.',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    bgGradient: 'from-pink-900/30 to-transparent',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(236,72,153,0.4)]',
    accent: 'bg-pink-500'
  },
  {
    id: 'analyze',
    icon: <FileSearch className="w-8 h-8 md:w-10 md:h-10 text-emerald-400" />,
    title: 'ذكاء الأعمال',
    desc: 'تحويل البيانات الخام والملفات المعقدة إلى رؤى استراتيجية وقرارات حاسمة.',
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    bgGradient: 'from-emerald-900/30 to-transparent',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]',
    accent: 'bg-emerald-500'
  },
  {
    id: 'design',
    icon: <ImageIcon className="w-8 h-8 md:w-10 md:h-10 text-amber-400" />,
    title: 'السحر البصري',
    desc: 'تعديل ومعالجة الصور باحترافية سينمائية لإنتاج لوحات فنية تخدم أهدافك.',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-2',
    bgGradient: 'from-amber-900/30 to-transparent',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]',
    accent: 'bg-amber-500'
  },
  {
    id: 'store',
    icon: <Store className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />,
    title: 'تصميم المساحات',
    desc: 'ابتكار تصاميم ذكية وجذابة للمحلات التجارية تضاعف المبيعات وتحسن تجربة الزائر.',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
    bgGradient: 'from-blue-900/30 to-transparent',
    glowColor: 'group-hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]',
    accent: 'bg-blue-500'
  }
];

export const stats = [
  { id: 1, label: 'مشاريع مكتملة', value: '+50', icon: <Briefcase className="w-6 h-6 text-purple-400" /> },
  { id: 2, label: 'عملاء راضون', value: '100%', icon: <Star className="w-6 h-6 text-cyan-400" /> },
  { id: 3, label: 'ساعات عمل', value: '+10K', icon: <Code2 className="w-6 h-6 text-pink-400" /> },
  { id: 4, label: 'دقة في التسليم', value: '100%', icon: <CheckCircle className="w-6 h-6 text-emerald-400" /> },
];

export const projects = [
  {
    id: 1,
    title: 'منصة تجارة إلكترونية متكاملة',
    category: 'تطوير ويب',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800&h=600',
    tags: ['React', 'Node.js', 'Stripe'],
    color: 'from-purple-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'تطبيق إدارة مهام ذكي',
    category: 'تطبيقات هواتف',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800&h=600',
    tags: ['Flutter', 'Firebase', 'UI/UX'],
    color: 'from-cyan-500 to-emerald-500'
  },
  {
    id: 3,
    title: 'هوية بصرية لشركة تقنية',
    category: 'تصميم جرافيك',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800&h=600',
    tags: ['Illustrator', 'Photoshop', 'Branding'],
    color: 'from-pink-500 to-purple-500'
  },
  {
    id: 4,
    title: 'لوحة تحكم وتحليل بيانات',
    category: 'ذكاء الأعمال',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600',
    tags: ['Python', 'DataViz', 'Dashboard'],
    color: 'from-emerald-500 to-blue-500'
  }
];

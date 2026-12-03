import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollY = useMotionValue(0);
  const floatY = useSpring(scrollY, { stiffness: 100, damping: 20 });
  const floatX = useTransform(scrollY, [0, 1000], [0, 20]);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative waves */}
      <div className="absolute top-0 left-0 w-full h-[200px] bg-brand-yellow" />
      <div className="absolute top-[-100px] left-0 w-full h-[300px] bg-charcoal -skew-y-12" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-yellow text-charcoal text-[11px] font-bold font-playfair uppercase tracking-widest">
              HIGH STANDARDS
            </div>
            <motion.h1
              className="text-5xl lg:text-7xl font-bold leading-tight mb-6 text-charcoal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              فيرست كافيه <br />
              <span className="text-brand-yellow">مذاق استثنائي بمعايير عالية</span>
            </motion.h1>
            <motion.p
              className="text-lg text-gray-600 max-w-md leading-relaxed mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              قهوة مختصة محضرة بعناية فائقة، حبوب مختارة من أفضل المزارع، وتجربة فريدة لا تُنسى
              في كل زيارة لمقهى فيرست.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Button size="lg" variant="secondary" asChild>
                <Link to="/menu">ابدأ الطلب الآن <ArrowRight className="w-4 h-4 ml-1.5" /></Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/menu">تصفح المنيو <ArrowRight className="w-4 h-4 ml-1.5" /></Link>
              </Button>
            </motion.div>

            <div className="mt-12 flex items-center gap-6 border-t border-border/30 pt-8">
              <div className="flex items-center gap-2.5 text-charcoal/80 text-sm font-playfair">
                <Coffee className="w-4 h-4 text-brand-yellow" />
                <span>حبوب مختصة 100%</span>
              </div>
              <div className="flex items-center gap-2.5 text-charcoal/80 text-sm font-playfair">
                <Clock className="w-4 h-4 text-brand-yellow" />
                <span>تحضير طازج يومياً</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative h-[520px]">
              <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/60 to-transparent rounded-[40px]" />
              <motion.img
                src="https://images.unsplash.com/photo-1447933601403-0c698cde376a?w=900&q=80"
                alt="قهوة مختصة"
                className="w-full h-full object-cover rounded-[40px] shadow-2xl border-4 border-white"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
            </div>
            <div className="absolute bottom-8 left-8 flex items-center gap-3 bg-white/95 backdrop-blur px-5 py-3 rounded-[20px] border border-white shadow-xl">
              <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-charcoal font-bold text-lg font-playfair">
                5.0
              </div>
              <div className="ltr">
                <div className="text-charcoal font-bold text-sm font-playfair">تقييم العملاء</div>
                <div className="text-brand-yellow text-[10px] font-bold">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

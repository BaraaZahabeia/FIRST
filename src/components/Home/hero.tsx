import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollY = useMotionValue(0);
  const floatY = useSpring(scrollY, { stiffness: 100, damping: 20 });
  const floatX = useTransform(scrollY, [0, 1000], [0, 20]);

  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[700px] bg-brand-yellow/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[1000px] h-[500px] bg-brand-yellow/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-yellow text-charcoal text-xs font-bold font-playfair uppercase tracking-wider">
              HIGH STANDARDS
            </div>
            <motion.h1
              className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              فيرست كافيه <br />
              <span className="text-brand-yellow">مذاق استثنائي بمعايير عالية</span>
            </motion.h1>
            <motion.p
              className="text-lg text-gray-300 max-w-lg leading-relaxed mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              قهوة مختصة محضرة بعناية فائقة، حبوب مختارة من أفضل المزارع، وتجربة فريدة لا تُ忘ُ في كل زيارة لمقهى فيرست.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link to="/menu">تصفح المنيو <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                <Link to="/">اطلب الآن <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </motion.div>

            <div className="mt-12 flex items-center gap-6 border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <Coffee className="w-4 h-4 text-brand-yellow" />
                <span>حبوب مختصة 100%</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <Clock className="w-4 h-4 text-brand-yellow" />
                <span>تحضير طازج يومياً</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative h-[560px] w-full flex items-center justify-center">
              <motion.div
                className="relative z-10 w-48 h-64 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden"
                style={{ y: floatY, x: floatX }}
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src="https://images.unsplash.com/photo-1447933601403-0c698cde376a?w=800&q=80" alt="قهوة مختصة" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                className="absolute -bottom-12 -right-12 w-32 h-40 bg-brand-yellow rounded-3xl shadow-2xl"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              />
              <motion.div
                className="absolute -top-12 -left-12 w-20 h-24 bg-white/20 rounded-3xl shadow-2xl backdrop-blur-sm"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              />
            </div>
            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 shadow-xl">
              <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-charcoal font-bold text-lg">5.0</div>
              <div>
                <div className="text-white font-bold text-sm">تقييم العملاء</div>
                <div className="flex items-center gap-1 text-yellow-400 text-xs">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400" />
              ))}
            </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

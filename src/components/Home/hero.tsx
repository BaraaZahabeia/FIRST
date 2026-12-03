import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-brand-yellow/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[800px] h-[400px] bg-brand-yellow/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-yellow text-charcoal text-xs font-bold font-playfair uppercase tracking-wider">
              HIGH STANDARDS
            </div>
            <motion.h1
              className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              فيرست كافيه <br />
              <span className="text-brand-yellow">معايير عالية في كل رشفة</span>
            </motion.h1>
            <motion.p
              className="text-lg text-gray-300 max-w-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              قهوة مختصة محضرة بعناية فائقة، حبوب مختارة من أفضل المزارع، وتجربة فريدة لا تُ忘ُ في كل زيارة لمقهى فيرست.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button size="lg" asChild>
                <Link to="/menu">تصفح المنيو <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/">اطلب الآن <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </motion.div>

            <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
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
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/80 to-transparent" />
              <img src="https://images.unsplash.com/photo-1447933601403-0c698cde376a?w=800&q=80" alt="قهوة مختصة" className="w-full h-[500px] object-cover rounded-3xl shadow-2xl border-4 border-white/10" />
            </div>
            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20">
              <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-charcoal font-bold text-lg">5.0</div>
              <div>
                <div className="text-white font-bold text-sm">تقييم العملاء</div>
                <div className="text-yellow-400 text-xs">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

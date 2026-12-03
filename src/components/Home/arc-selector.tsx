import * as React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { cn, formatPrice } from '@/lib/utils';
import type { MenuItem } from '@/types/menu';

interface ArcSelectorProps {
  products: MenuItem[];
}

export function ArcSelector({ products }: ArcSelectorProps) {
  const featured = products.slice(0, 4);
  const { addItem } = useCartStore();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [quantity, setQuantity] = React.useState(1);

  const selectedProduct = featured[selectedIndex];

  const sizes = selectedProduct?.sizes ?? [];
  const sizeLabels = sizes.map((s) => s.label);

  return (
    <section className="py-24 bg-white overflow-hidden arc-carousel" id="special">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-yellow text-charcoal text-xs font-bold font-playfair uppercase tracking-wider mb-4">
            مختارات خاصة لك
          </div>
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-charcoal mb-4">
            مشروبات فيرست المميزة
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            تشكيلة من أشهر مشروباتنا المختارة، مصممة لتسعدك مع كل رشفة.
          </p>
        </div>

        <div className="relative h-[520px] flex items-end justify-center gap-6">
          {/* Left curved accent */}
          <div className="absolute inset-0 -z-10 w-full h-full">
            <div className="absolute top-0 left-0 w-full h-[400px] bg-brand-yellow rounded-full blur-[120px] opacity-40" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-charcoal rounded-full blur-[100px] opacity-40" />
          </div>

          {featured.map((product, index) => {
            const isSelected = index === selectedIndex;
            const x = (index - selectedIndex) * 220;
            const scale = isSelected ? 1 : 0.75;
            const opacity = isSelected ? 1 : 0.5;
            const zIndex = isSelected ? 10 : 0;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className={`absolute bottom-0 transform transition-all duration-500 ease-out ${isSelected ? '' : ''}`}
                style={{
                  transform: `translateX(${x}px) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
              >
                <div className="flex flex-col items-center gap-4 w-full max-w-xs">
                  <div className="relative group cursor-pointer" onClick={() => setSelectedIndex(index)}>
                    <div className="absolute -inset-2 rounded-full bg-white/80 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity" />
                    <img
                      src={product.image}
                      alt={product.nameAr}
                      className={`w-32 h-32 object-cover rounded-full border-4 ${isSelected ? 'border-brand-yellow shadow-2xl' : 'border-gray-soft'} pop-out-img`}
                    />
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white px-2 py-1 rounded-full border border-border shadow-lg">
                      <span className="text-xs font-bold text-charcoal">{product.price.toFixed(0)}</span>
                      <span className="text-[10px] text-gray-500 uppercase">ريال</span>
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isSelected ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className={`mt-2 text-center ${isSelected ? 'block' : 'hidden'}`}
                  >
                    <h3 className="font-playfair font-bold text-xl text-charcoal">{product.nameAr}</h3>
                    <p className="text-sm text-gray-600">{product.descriptionAr}</p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {selectedProduct && (
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-8 bg-cream rounded-3xl p-8 sm:p-12 border border-brand-yellow/20 shadow-xl">
            <div className="flex-1 max-w-md">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand-yellow text-charcoal text-xs font-bold font-playfair uppercase tracking-wider mb-3">
                تخصيص المشروب
              </div>
              <h3 className="text-3xl font-playfair font-bold text-charcoal mb-2">{selectedProduct.nameAr}</h3>
              <p className="text-gray-600 mb-6">{selectedProduct.descriptionAr}</p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-bold text-charcoal mb-2">الحجم</label>
                  <div className="flex gap-2">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size.label}
                        onClick={() => {}}
                        className={cn(
                          'px-4 py-2 rounded-xl text-sm font-bold border transition-colors',
                          'border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white'
                        )}
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-charcoal mb-2">نوع الحليب</label>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-xl text-sm font-bold border border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white transition-colors">
                      حليب كامل
                    </button>
                    <button className="px-4 py-2 rounded-xl text-sm font-bold border border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white transition-colors">
                      حليب لوز
                    </button>
                    <button className="px-4 py-2 rounded-xl text-sm font-bold border border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white transition-colors">
                      شوفان
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-charcoal mb-2">درجة الحلاوة</label>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-xl text-sm font-bold border border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white transition-colors">
                      خفيف
                    </button>
                    <button className="px-4 py-2 rounded-xl text-sm font-bold border border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white transition-colors">
                      متوسط
                    </button>
                    <button className="px-4 py-2 rounded-xl text-sm font-bold border border-charcoal text-charcoal bg-white hover:bg-charcoal hover:text-white transition-colors">
                      كثير
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-lg flex flex-col items-center justify-center">
              <div className="flex items-center justify-center gap-4 mb-8 w-full max-w-xs">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-full bg-charcoal flex items-center justify-center text-white hover:bg-brand-yellow hover:text-charcoal transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-10 h-10 rounded-full bg-white border border-brand-yellow flex items-center justify-center font-bold text-xl text-charcoal">
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 rounded-full bg-charcoal flex items-center justify-center text-white hover:bg-brand-yellow hover:text-charcoal transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="w-full">
                <span className="text-2xl font-playfair font-bold text-charcoal mb-4 block">
                  {formatPrice(selectedProduct.price * quantity)}
                </span>
                <button
                  onClick={() => {
                    const item = {
                      id: selectedProduct.id,
                      productId: selectedProduct.id,
                      name: selectedProduct.nameAr,
                      price: selectedProduct.price,
                      quantity,
                      image: selectedProduct.image,
                      size: (sizeLabels[0] ?? 'صغير') as 'small' | 'medium' | 'large',
                      extras: [],
                    };
                    addItem(item);
                  }}
                  className="w-full py-5 bg-charcoal text-white font-playfair font-bold text-lg rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-[0_4px_0_#0A0A0A]"
                >
                  أضف إلى الطلب <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

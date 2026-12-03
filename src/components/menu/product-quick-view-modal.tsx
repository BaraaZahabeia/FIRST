import * as React from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Plus, Sparkles } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { cn, formatPrice } from '@/lib/utils';
import type { MenuItem } from '@/types/menu';

interface ProductQuickViewModalProps {
  product: MenuItem;
  onClose: () => void;
}

export function ProductQuickViewModal({ product, onClose }: ProductQuickViewModalProps) {
  const { addItem } = useCartStore();
  const [size, setSize] = React.useState(product.sizes[0]?.label ?? 'صغير');
  const [milk, setMilk] = React.useState('حليب كامل');
  const [sweetness, setSweetness] = React.useState('متوسط');
  const [quantity, setQuantity] = React.useState(1);

  const selectedSize = product.sizes.find((s) => s.label === size);
  const price = product.price + (selectedSize?.priceModifier ?? 0);

  const milkOptions = ['حليب كامل', 'حليب لوز', 'شوفان', 'حليب جوز الهند'];
  const sweetnessOptions = ['خفيف', 'متوسط', 'كثير'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4">
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-gray-soft flex items-center justify-center text-gray-600 hover:bg-charcoal hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="relative group h-64 rounded-2xl overflow-hidden border border-border shadow-lg">
            <img src={product.image} alt={product.nameAr} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-md">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-xs font-bold text-charcoal">متوفر</span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand-yellow text-charcoal text-xs font-bold font-playfair uppercase tracking-wider">
                تخصيص المنتج
              </div>
              <h2 className="text-3xl font-playfair font-bold text-charcoal leading-tight">{product.nameAr}</h2>
              <p className="text-gray-600 leading-relaxed">{product.descriptionAr}</p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-charcoal mb-2">الحجم</label>
                <div className="flex gap-3">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      onClick={() => setSize(s.label)}
                      className={cn(
                        'px-5 py-2.5 rounded-xl text-sm font-bold border transition-all',
                        size === s.label
                          ? 'bg-charcoal text-white border-charcoal shadow-md'
                          : 'bg-white text-charcoal border-border hover:bg-charcoal hover:text-white'
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-charcoal mb-2">نوع الحليب</label>
                <div className="flex gap-3">
                  {milkOptions.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMilk(m)}
                      className={cn(
                        'px-5 py-2.5 rounded-xl text-sm font-bold border transition-all',
                        milk === m
                          ? 'bg-charcoal text-white border-charcoal shadow-md'
                          : 'bg-white text-charcoal border-border hover:bg-charcoal hover:text-white'
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-charcoal mb-2">درجة الحلاوة</label>
                <div className="flex gap-3">
                  {sweetnessOptions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSweetness(s)}
                      className={cn(
                        'px-5 py-2.5 rounded-xl text-sm font-bold border transition-all',
                        sweetness === s
                          ? 'bg-charcoal text-white border-charcoal shadow-md'
                          : 'bg-white text-charcoal border-border hover:bg-charcoal hover:text-white'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-lg">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-charcoal font-bold hover:bg-charcoal hover:text-white transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-charcoal">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-charcoal font-bold hover:bg-charcoal hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => {
                  const item = {
                    id: product.id,
                    productId: product.id,
                    name: product.nameAr,
                    nameAr: product.nameAr,
                    price,
                    quantity,
                    image: product.image,
                    size: size as 'small' | 'medium' | 'large',
                    extras: [milk, sweetness],
                  };
                  addItem(item);
                  onClose();
                }}
                className="flex-1 py-4 bg-charcoal text-white font-playfair font-bold text-lg rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-[0_4px_0_#0A0A0A]"
              >
                أضف إلى الطلب <Sparkles className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <span className="font-bold text-charcoal">السعر الإجمالي:</span>
              <span className="font-playfair font-bold text-xl text-charcoal">{formatPrice(price * quantity)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

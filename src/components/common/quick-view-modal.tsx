import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Plus, Minus, Heart, PlusCircle } from 'lucide-react';
import type { MenuItem } from '@/types/menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/stores/cart';
import { useFavoritesStore } from '@/stores/favorites';
import { cn, formatPrice } from '@/lib/utils';

interface QuickViewModalProps {
  product: MenuItem;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addItem } = useCartStore();
  const { toggle, isFavorite } = useFavoritesStore();
  const [qty, setQty] = React.useState(1);
  const [size, setSize] = React.useState<string>(product.sizes[0]?.label ?? 'medium');

  const handleAddToCart = () => {
    const item = {
      id: product.id,
      productId: product.id,
      name: product.name,
      nameAr: product.nameAr,
      price: product.price,
      quantity: qty,
      image: product.image,
      size: (size as 'small' | 'medium' | 'large') ?? 'medium',
      milk: product.milkOptions?.[0],
      sweetness: 'normal' as const,
      extras: [],
    };
    addItem(item);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg max-h-[90vh] translate-x-[-50%] translate-y-[-50%] bg-white rounded-[40px] shadow-2xl border border-border flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-border flex items-center justify-between">
              <button onClick={onClose} className="p-2 text-gray-500 hover:text-charcoal transition-colors">
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={() => toggle(product.id)}
                className={cn(
                  'absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200',
                  isFavorite(product.id)
                    ? 'bg-brand-yellow text-charcoal shadow-md'
                    : 'bg-white/80 backdrop-blur text-gray-500 shadow-sm hover:bg-brand-yellow hover:text-charcoal'
                )}
              >
                <Heart className="w-4.5 h-4.5" fill={isFavorite(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="relative h-64 overflow-hidden rounded-[24px] border border-border bg-white">
                <div className="absolute inset-0 bg-white/60" />
                <img
                  src={product.image}
                  alt={product.nameAr}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.isSignature && (
                  <div className="absolute top-4 left-4 bg-brand-yellow text-charcoal px-2.5 py-1 rounded-full text-[10px] font-bold font-playfair shadow-sm">
                    توقيع فيرست
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <Badge variant="secondary">{product.category}</Badge>
                  <h2 className="mt-2 text-3xl font-playfair font-bold text-charcoal tracking-tight">
                    {product.nameAr}
                  </h2>
                  <p className="mt-3 text-lg text-gray-600 leading-relaxed">{product.descriptionAr}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-charcoal mb-2">المقاس</label>
                    <div className="flex gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s.label}
                          onClick={() => setSize(s.label)}
                          className={cn(
                            'px-4 py-2 rounded-full text-sm font-bold transition-all border',
                            size === s.label
                              ? 'bg-charcoal text-white border-charcoal shadow-md'
                              : 'bg-white text-charcoal border-border hover:bg-gray-soft'
                          )}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="font-playfair font-bold text-2xl text-charcoal">{formatPrice(product.price)}</span>
                      <span className="text-sm text-gray-500">/ قطعة</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setQty((p) => Math.max(1, p - 1))}
                        className="w-8 h-8 rounded-full border border-charcoal flex items-center justify-center text-charcoal font-bold hover:bg-charcoal hover:text-white transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-charcoal">{qty}</span>
                      <button
                        onClick={() => setQty((p) => p + 1)}
                        className="w-8 h-8 rounded-full border border-charcoal flex items-center justify-center text-charcoal font-bold hover:bg-charcoal hover:text-white transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border p-6">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className="w-full shadow-[0_4px_0_#0A0A0A] active:scale-95"
              >
                <ShoppingCart className="w-5 h-5" />
                أضف إلى السلة
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  addItem({
                    id: product.id,
                    productId: product.id,
                    name: product.name,
                    nameAr: product.nameAr,
                    price: product.price,
                    quantity: qty,
                    image: product.image,
                    size: (size as 'small' | 'medium' | 'large') ?? 'medium',
                    milk: product.milkOptions?.[0],
                    sweetness: 'normal' as const,
                    extras: [],
                  });
                  onClose();
                }}
                className="w-full mt-3"
              >
                <PlusCircle className="w-4 h-4" />
                إضافة السريعة
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default QuickViewModal;

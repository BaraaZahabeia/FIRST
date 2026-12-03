import * as React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { MenuItem } from '@/types/menu';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cart';
import { cn, formatPrice } from '@/lib/utils';
interface ArcItemProps {
  product: MenuItem;
  angle: number;
  isActive: boolean;
  onSelect: (product: MenuItem) => void;
}

function ArcItem({ product, angle, isActive, onSelect }: ArcItemProps) {
  const { addItem } = useCartStore();
  const [qty, setQty] = React.useState(1);

  const handleAdd = () => {
    const item = {
      id: product.id,
      productId: product.id,
      name: product.name,
      nameAr: product.nameAr,
      price: product.price,
      quantity: qty,
      image: product.image,
      size: (product.sizes[0]?.label as 'small' | 'medium' | 'large') ?? 'medium',
      milk: product.milkOptions?.[0],
      sweetness: 'normal' as const,
      extras: [],
    };
    addItem(item);
    onSelect(product);
  };

  const radius = 260;
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 cursor-pointer group"
      style={{
        transform: `translate(${x}px, ${y}px) ${isActive ? 'scale(1.15)' : 'scale(1)'}`,
      }}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.nameAr}
          className="w-24 h-24 rounded-[24px] object-cover shadow-lg border-4 border-white transition-all duration-300 group-hover:scale-110"
        />
        <div className="absolute -top-2 -right-2 bg-brand-yellow text-charcoal px-2 py-0.5 rounded-full text-[10px] font-bold font-playfair shadow-sm">
          {product.isSignature ? 'توقيع فيرست' : 'شائع'}
        </div>
      </div>
      <h3 className="font-playfair font-bold text-charcoal text-sm text-center leading-tight">{product.nameAr}</h3>
      <div className="flex items-center gap-2 font-playfair font-bold text-charcoal">
        {formatPrice(product.price * qty)}
      </div>
      <div className="flex items-center gap-2 bg-white border border-brand-yellow rounded-full px-2 py-1">
        <button
          onClick={() => setQty((p) => Math.max(1, p - 1))}
          className="w-5 h-5 rounded-full flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-white transition-colors"
        >
          −
        </button>
        <span className="text-xs font-bold text-charcoal">{qty}</span>
        <button
          onClick={() => setQty((p) => p + 1)}
          className="w-5 h-5 rounded-full flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-white transition-colors"
        >
          +
        </button>
      </div>
      <Button variant="secondary" size="sm" onClick={handleAdd} className="w-full text-xs font-playfair shadow-[0_2px_0_#0A0A0A]">
        أضف إلى الطلب
      </Button>
    </motion.div>
  );
}

interface ArcSelectorProps {
  products: MenuItem[];
}

export function ArcSelector({ products }: ArcSelectorProps) {
  const signatureProducts = products.filter((p) => p.isSignature).slice(0, 4);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const angles = signatureProducts.map((_, i) => -45 + i * 45);

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-yellow/10 blur-[100px]" />
        <div className="absolute -bottom-20 right-1/2 translate-x-1/2 w-[700px] h-[700px] rounded-full bg-charcoal/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-charcoal mb-4">
            مختارات خاصة لك
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            مشروباتنا المميزة المختارة بعناية لتجربة لا تُنسى في فيرست كافيه.
          </p>
        </div>

        <div className="relative h-[520px] flex items-center justify-center">
          <div className="relative w-[560px] h-[560px] mx-auto">
            {signatureProducts.map((product, i) => (
              <ArcItem
                key={product.id}
                product={product}
                angle={angles[i]}
                isActive={activeIndex === i}
                onSelect={() => setActiveIndex(i)}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mb-6">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  activeIndex === i ? 'bg-charcoal' : 'bg-gray-300'
                )}
              />
            ))}
          </div>
          <Button size="lg" asChild>
            <button className="flex items-center gap-2">
              استعرض المنيو completo
              <Plus className="w-4 h-4" />
            </button>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ArcSelector;

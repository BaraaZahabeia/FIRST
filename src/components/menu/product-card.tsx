import { Plus, Heart, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import type { MenuItem } from '@/types/menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QuickViewModal } from '@/components/common/quick-view-modal';
import { useCartStore } from '@/stores/cart';
import { useFavoritesStore } from '@/stores/favorites';
import { cn, formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: MenuItem;
  onAddToCart?: (product: MenuItem) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggle, isFavorite } = useFavoritesStore();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [qty] = useState(1);

  const handleAddToCart = () => {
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
    onAddToCart?.(product);
  };

  return (
    <div className="group relative bg-gray-soft border border-border rounded-[36px] overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-brand-yellow/60">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-white/60 group-hover:bg-white/40 transition-colors" />
        <motion.img
          src={product.image}
          alt={product.nameAr}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:-translate-y-4"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05, y: -8 }}
        />
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs font-bold text-charcoal font-playfair">متوفر</span>
        </div>
        {product.isSignature && (
          <div className="absolute top-4 right-4 bg-brand-yellow text-charcoal px-2.5 py-1 rounded-full text-[10px] font-bold font-playfair shadow-sm">
            مميز
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsQuickViewOpen(true);
            }}
            className="w-12 h-12 rounded-full bg-brand-yellow flex items-center justify-center text-charcoal font-bold shadow-lg hover:bg-charcoal hover:text-white transition-all"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggle(product.id);
          }}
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

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-playfair font-bold text-charcoal text-lg leading-tight group-hover:text-brand-yellow transition-colors">
            {product.nameAr}
          </h3>
          <Badge variant="secondary">{product.category}</Badge>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{product.descriptionAr}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="font-playfair font-bold text-xl text-charcoal">{formatPrice(product.price)}</span>
            <span className="text-sm text-gray-500">/ قطعة</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleAddToCart} className="h-8 w-8 p-0 bg-charcoal text-white hover:bg-brand-yellow hover:text-charcoal shadow-[0_2px_0_#0A0A0A]">
            <Plus className="w-3 h-3" />
          </Button>
        </div>
      </div>

      <QuickViewModal product={product} isOpen={isQuickViewOpen} onClose={() => setIsQuickViewOpen(false)} />
    </div>
  );
}

export default ProductCard;

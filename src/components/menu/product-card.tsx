import { Plus, Heart, Eye } from 'lucide-react';
import type { MenuItem } from '@/types/menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/stores/cart';
import { useFavoritesStore } from '@/stores/favorites';
import { cn, formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: MenuItem;
  onAddToCart?: (product: MenuItem) => void;
  onQuickView?: (product: MenuItem) => void;
}

export function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggle, isFavorite } = useFavoritesStore();

  const handleAddToCart = () => {
    const item = {
      id: product.id,
      productId: product.id,
      name: product.nameAr,
      price: product.price,
      quantity: 1,
      image: product.image,
      size: (product.sizes[0]?.label as 'small' | 'medium' | 'large') ?? 'small',
      extras: [],
    };
    addItem(item);
    onAddToCart?.(product);
  };

  return (
    <div className="group relative bg-white border border-border rounded-3xl overflow-hidden transition-all hover:shadow-2xl hover:border-brand-yellow/50">
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <img src={product.image} alt={product.nameAr} className={`w-full h-full object-cover pop-out-img group-hover:scale-110 duration-300`} />
        <div className="absolute top-3 left-3 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-md">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs font-bold text-charcoal">متوفر</span>
        </div>
        {product.isPopular && (
          <div className="absolute top-3 right-3 bg-brand-yellow text-charcoal px-2.5 py-1 rounded-full text-xs font-bold font-playfair">شائع</div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggle(product.id);
          }}
          className={cn(
            'absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md',
            isFavorite(product.id) ? 'bg-brand-yellow text-charcoal' : 'bg-white/90 backdrop-blur text-gray-500 hover:bg-brand-yellow hover:text-charcoal'
          )}
        >
          <Heart className="w-5 h-5" fill={isFavorite(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2.5} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView?.(product);
          }}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-brand-yellow text-charcoal flex items-center justify-center shadow-lg hover:bg-charcoal hover:text-white transition-all"
          aria-label="عرض تفاصيل المنتج"
        >
          <Eye className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-playfair font-bold text-charcoal text-lg leading-tight group-hover:text-brand-yellow transition-colors">{product.nameAr}</h3>
          <Badge variant="secondary">{product.category}</Badge>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{product.descriptionAr}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="font-playfair font-bold text-xl text-charcoal">{formatPrice(product.price)}</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleAddToCart} className="w-10 h-10 rounded-full bg-charcoal text-white hover:bg-brand-yellow hover:text-charcoal p-0">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

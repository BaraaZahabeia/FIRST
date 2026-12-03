import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { MenuItem } from '@/types/menu';
import { ProductCard } from '@/components/menu/product-card';
import { ProductQuickViewModal } from '@/components/menu/product-quick-view-modal';

export function MenuGrid({ products, onAddToCart }: { products: MenuItem[]; onAddToCart?: (product: MenuItem) => void }) {
  const categories = [
    { id: 'all', label: 'الكل' },
    { id: 'hot', label: 'قهوة ساخنة' },
    { id: 'cold', label: 'مشروبات باردة' },
    { id: 'specialty', label: 'قهوة مختصة V60' },
    { id: 'desserts', label: 'حلويات ومخبوزات' },
  ];

  const [activeCategory, setActiveCategory] = React.useState('all');
  const [quickViewProduct, setQuickViewProduct] = React.useState<MenuItem | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = React.useState(false);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 bg-white" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-charcoal mb-4">منيتنا</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            قائمة من القهوة المختصة والمشروبات المحضرة بعناية ومكونات عالية الجودة.
          </p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-12 scrollbar-hidden">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-colors border',
                activeCategory === cat.id
                  ? 'bg-brand-yellow text-charcoal border-brand-yellow shadow-md'
                  : 'border-border text-gray-500 hover:bg-charcoal hover:text-white'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} onQuickView={() => {
                setQuickViewProduct(product);
                setIsQuickViewOpen(true);
              }} />
            </motion.div>
          ))}
        </div>
      </div>

      {isQuickViewOpen && quickViewProduct && (
        <ProductQuickViewModal
          product={quickViewProduct}
          onClose={() => {
            setIsQuickViewOpen(false);
            setQuickViewProduct(null);
          }}
        />
      )}
    </section>
  );
}

export default MenuGrid;

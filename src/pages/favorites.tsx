import type { MenuItem } from '@/types/menu';
import { ProductCard } from '@/components/menu/product-card';

const FAVORITE_PRODUCTS: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso',
    nameAr: 'إسبرسو',
    description: 'Strong and concentrated coffee shot.',
    descriptionAr: 'لقطة قهوة مركزة وقوية.',
    price: 12,
    image: 'https://images.unsplash.com/photo-1510707565737-359729325381?w=400&q=80',
    category: 'hot',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    isPopular: true,
  },
  {
    id: '5',
    name: 'V60 Pour Over',
    nameAr: 'في سستم sixty',
    description: 'Specialty pour-over coffee.',
    descriptionAr: 'قهوة مختصة بالسكب اليدوي.',
    price: 25,
    image: 'https://images.unsplash.com/photo-1559056199-641a0a8b7518?w=400&q=80',
    category: 'specialty',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    isPopular: true,
  },
];

export default function FavoritesPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-playfair font-bold text-charcoal mb-4">المفضلة</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            منتجاتك المفضلة المحفوظة لإضافتها بسهولة إلى سلة التسوق.
          </p>
        </div>

        {FAVORITE_PRODUCTS.length === 0 ? (
          <div className="text-center py-32">
            <h2 className="text-2xl font-playfair font-bold text-charcoal mb-4">لا توجد منتجات مفضلة بعد</h2>
            <p className="text-gray-600 max-w-md mx-auto">ابدأ بإضافة المنتجات إلى المفضلة من خلال الضغط على أيقونة القلب.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FAVORITE_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

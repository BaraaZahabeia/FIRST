import type { MenuItem } from '@/types/menu';
import { ProductCard } from '@/components/menu/product-card';

const MOCK_PRODUCTS: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso',
    nameAr: 'إسبرسو',
    description: 'Strong and concentrated coffee shot.',
    descriptionAr: 'لقطة قهوة مركزة وقوية.',
    price: 12,
    image: 'https://images.unsplash.com/photo-1510707565737-359729325381?w=500&q=80',
    category: 'hot',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    milkOptions: ['حليب كامل', 'حليب خالي الدسم', 'حليب لوز', 'حليب شوفان'],
    isPopular: true,
  },
  {
    id: '2',
    name: 'Cappuccino',
    nameAr: 'كابتشينو',
    description: 'Espresso with steamed milk foam.',
    descriptionAr: 'إسبرسو مع حليب ساخن ورغوة.',
    price: 18,
    image: 'https://images.unsplash.com/photo-1534778530-2809ef870981?w=500&q=80',
    category: 'hot',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    milkOptions: ['حليب كامل', 'حليب خالي الدسم', 'حليب لوز', 'حليب شوفان'],
  },
  {
    id: '3',
    name: 'Latte',
    nameAr: 'لاتيه',
    description: 'Creamy espresso with steamed milk.',
    descriptionAr: 'إسبرسو كريمي مع حليب مغلي.',
    price: 20,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
    category: 'hot',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    milkOptions: ['حليب كامل', 'حليب خالي الدسم', 'حليب لوز', 'حليب شوفان'],
    isPopular: true,
    isSignature: true,
  },
  {
    id: '4',
    name: 'Iced Coffee',
    nameAr: 'قهوة مثلجة',
    description: 'Chilled espresso over ice.',
    descriptionAr: 'إسبرسو مبرد على مكعبات ثلج.',
    price: 16,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
    category: 'cold',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    milkOptions: ['حليب كامل', 'حليب خالي الدسم', 'حليب لوز', 'حليب شوفان'],
  },
  {
    id: '5',
    name: 'V60 Pour Over',
    nameAr: 'في سستم sixty',
    description: 'Specialty pour-over coffee.',
    descriptionAr: 'قهوة مختصة بالسكب اليدوي.',
    price: 25,
    image: 'https://images.unsplash.com/photo-1559056199-641a0a8b7518?w=500&q=80',
    category: 'specialty',
    sizes: [{ label: 'وسط', priceModifier: 0 }, { label: 'كبير', priceModifier: 6 }],
    milkOptions: [],
    isSignature: true,
  },
  {
    id: '6',
    name: 'Croissant',
    nameAr: 'كرواسون',
    description: 'Buttery French pastry.',
    descriptionAr: 'معجنات فرنسية بالزبدة.',
    price: 15,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
    category: 'desserts',
    sizes: [{ label: 'واحدة', priceModifier: 0 }],
    milkOptions: [],
  },
  {
    id: '7',
    name: 'Cheesecake',
    nameAr: 'تشيز كيك',
    description: 'Classic New York cheesecake.',
    descriptionAr: 'تشيز كيك كلاسيكي.',
    price: 22,
    image: 'https://images.unsplash.com/photo-1533432310457-e4713f605e6b?w=500&q=80',
    category: 'desserts',
    sizes: [{ label: 'قطعة', priceModifier: 0 }],
    milkOptions: [],
  },
  {
    id: '8',
    name: 'Matcha Latte',
    nameAr: 'ماتشا لاتيه',
    description: 'Green tea latte with steamed milk.',
    descriptionAr: 'لاتيه شاي أخضر مع حليب مغلي.',
    price: 22,
    image: 'https://images.unsplash.com/photo-1544848805-670d6d148e69?w=500&q=80',
    category: 'cold',
    sizes: [{ label: 'صغير', priceModifier: 0 }, { label: 'وسط', priceModifier: 3 }, { label: 'كبير', priceModifier: 6 }],
    milkOptions: ['حليب كامل', 'حليب خالي الدسم', 'حليب لوز', 'حليب شوفان'],
    isSignature: true,
  },
];

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-playfair font-bold text-charcoal mb-4">المنيو الكامل</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            قائمة من القهوة المختصة والمشروبات المحضرة بعناية ومكونات عالية الجودة.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Logo } from '@/components/layout/logo';
import { ShoppingCart, Heart, Search, X, Menu, Moon, Sun } from 'lucide-react';
import { useCartStore } from '@/stores/cart';
import { cn, formatPrice } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المنيو', href: '/menu' },
  { label: 'نادي النقاط', href: '/loyalty' },
  { label: 'طلباتي', href: '/orders' },
  { label: 'عن المقهى', href: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  const { itemCount } = useCartStore();
  const cartCount = itemCount();

  const toggleTheme = () => setIsDark((prev) => {
    const next = !prev;
    document.documentElement.classList.toggle('dark', next);
    return next;
  });

  const toggleMobile = () => setIsOpen(!isOpen);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md wave-bottom border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Logo size="md" />
              <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-charcoal">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      'hover:text-brand-yellow transition-colors',
                      location.pathname === link.href ? 'text-brand-yellow' : ''
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-gray-500 hover:text-brand-yellow transition-colors"
                aria-label="بحث"
              >
                <Search className="w-5 h-5" />
              </button>

              <button className="relative p-2 text-gray-500 hover:text-brand-yellow transition-colors" aria-label="المفضلة">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-brand-yellow" />
              </button>

              <button onClick={toggleTheme} className="p-2 text-gray-500 hover:text-brand-yellow transition-colors" aria-label="تغيير النمط">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button className="relative p-0" aria-label="السلة">
                <ShoppingCart className="w-6 h-6 text-charcoal" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-yellow text-charcoal text-xs font-bold">
                    {cartCount}
                  </span>
                )}
              </button>

              <button onClick={toggleMobile} className="md:hidden p-2 text-charcoal" aria-label="قائمة التنقل">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {isSearchOpen && (
          <div className="border-b border-border bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 py-3 max-w-7xl mx-auto">
              <div className="flex w-full items-center gap-2 rounded-full border border-brand-yellow bg-white px-4 py-2 focus-within:ring-2 focus:ring-brand-yellow">
                <Search className="w-4 h-4 text-brand-yellow" />
                <input type="text" placeholder="ابحث عن منتج..." className="flex-1 bg-transparent text-charcoal placeholder-gray-400 outline-none sm:text-sm" />
              </div>
              <button onClick={() => setIsSearchOpen(false)} className="p-2 text-charcoal hover:text-brand-yellow" aria-label="إغلاق البحث">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </header>

      <CartDrawer />
      <MobileDrawer isOpen={isOpen} onClose={toggleMobile} isDark={isDark} />
    </>
  );
}

function MobileDrawer({ isOpen, onClose, isDark }: { isOpen: boolean; onClose: () => void; isDark: boolean }) {
  const { itemCount } = useCartStore();
  const cartCount = itemCount();

  return (
    <>
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm" onClick={onClose} />
          <div className="fixed inset-x-0 bottom-0 z-50 w-full bg-white border-t border-border shadow-2xl transform transition-transform duration-300 translate-y-0 md:hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <button onClick={onClose} className="p-2 text-gray-500">
                <X className="w-5 h-5" />
              </button>
              <div className="flex-1 flex items-center justify-center">
                <Logo size="sm" />
              </div>
              <button className="p-2 text-charcoal" aria-label="تغيير النمط">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
            <nav className="p-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <button key={link.href} onClick={onClose} className="w-full text-left text-lg font-bold text-charcoal py-3 border-b border-gray-soft last:border-0">
                  {link.label}
                </button>
              ))}
            </nav>
            <div className="p-6 flex items-center gap-3">
              <button className="flex-1 px-4 py-3 bg-brand-yellow text-charcoal font-bold rounded-full text-center">
                سلة التسوق ({cartCount})
              </button>
              <button className="flex-1 px-4 py-3 bg-charcoal text-white font-bold rounded-full text-center">
                تسجيل الدخول
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

function CartDrawer() {
  const { items, total, removeItem, updateQuantity } = useCartStore();
  const [isOpen, setIsOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 md:flex items-center gap-2 px-4 py-3 bg-brand-yellow text-charcoal font-bold rounded-full shadow-xl hover:opacity-90 transition-all"
        aria-label="عرض السلة"
      >
        <ShoppingCart className="w-5 h-5" />
        <span>السلة ({items.length})</span>
      </button>

      <div className={`fixed inset-0 z-50 ${isOpen ? 'flex' : 'hidden'}`} aria-modal="true" role="dialog">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 translate-x-0 flex flex-col border-l border-border">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-xl font-playfair font-bold text-charcoal">سلة التسوق</h2>
            <button onClick={() => setIsOpen(false)} className="p-2 text-gray-500 hover:text-charcoal">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center text-gray-500">
                <ShoppingCart className="w-10 h-10 text-gray-300 mb-3" />
                <p className="font-bold text-charcoal">سلة فارغة</p>
                <p className="text-sm">أضف منتجاتك المفضلة من المنيو</p>
              </div>
            ) : (
              <>
                {items.map((item: any) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.image || `https://images.unsplash.com/photo-1495474472287-4d71bc7d0855?w=100&h=100&fit=crop`} alt={item.name} className="w-16 h-16 rounded-lg object-cover border border-border" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-charcoal truncate">{item.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors">−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-charcoal">{formatPrice(item.price * item.quantity)}</div>
                      <button onClick={() => removeItem(item.id)} className="text-red-500 text-sm hover:underline mt-1">حذف</button>
                    </div>
                  </div>
                ))}

                <div className="mt-8 pt-6 border-t border-border space-y-4">
                  <div className="p-4 rounded-xl bg-gray-soft border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-charcoal">طريقة الاستلام</span>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setFulfillment('pickup')}
                        className={cn(
                          'flex-1 py-3 rounded-xl border font-bold text-sm transition-all',
                          fulfillment === 'pickup'
                            ? 'bg-brand-yellow text-charcoal border-brand-yellow shadow-md'
                            : 'bg-white text-charcoal border-border hover:bg-charcoal hover:text-white'
                        )}
                      >
                        استلام من الفرع
                      </button>
                      <button
                        onClick={() => setFulfillment('delivery')}
                        className={cn(
                          'flex-1 py-3 rounded-xl border font-bold text-sm transition-all',
                          fulfillment === 'delivery'
                            ? 'bg-brand-yellow text-charcoal border-brand-yellow shadow-md'
                            : 'bg-white text-charcoal border-border hover:bg-charcoal hover:text-white'
                        )}
                      >
                        توصيل
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-6">
                    <input type="text" placeholder="كود خصم" className="flex-1 border border-border rounded-lg px-3 py-2 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand-yellow" />
                  </div>

                  <div className="flex justify-between mb-2">
                    <span className="text-charcoal font-bold">المجموع</span>
                    <span className="font-playfair font-bold text-xl text-charcoal">{formatPrice(total())}</span>
                  </div>
                  {fulfillment === 'delivery' && (
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-500">رسوم التوصيل</span>
                      <span className="font-playfair font-bold text-xl text-charcoal">15 ريال</span>
                    </div>
                  )}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span>نقاط الولاء المكتسبة:</span>
                      <span className="font-bold text-brand-yellow">{Math.floor(total() / 10)} نقطة</span>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-brand-yellow text-charcoal font-bold font-playfair rounded-xl hover:opacity-90 transition-colors">إتمام الطلب</button>
                  <button className="w-full py-3 mt-3 text-charcoal font-bold hover:text-brand-yellow transition-colors">إلغاء السلة</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

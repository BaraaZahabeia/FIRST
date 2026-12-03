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
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();

  const { itemCount } = useCartStore();
  const cartCount = itemCount();

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const toggleMobile = () => setIsOpen(!isOpen);

  const closeCart = () => setCartOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="relative">
          <div className="absolute inset-0 w-full bg-white z-10" />
          <div className="absolute inset-0 w-full bg-white z-20 organic-wave"></div>

          <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between py-2">
              <div className="flex items-center gap-4">
                <Logo size="md" />
                <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-charcoal font-playfair">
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

              <div className="hidden md:flex items-center gap-4">
                <div className="flex w-80 items-center gap-2 rounded-full border border-brand-yellow bg-white px-4 py-2.5 shadow-sm focus-within:ring-2 focus:ring-brand-yellow transition-all">
                  <Search className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="ابحث عن منتج..."
                    className="flex-1 bg-transparent text-charcoal placeholder-gray-400 outline-none text-sm font-playfair"
                  />
                </div>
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
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brand-yellow" />
                </button>

                <button onClick={toggleTheme} className="p-2 text-gray-500 hover:text-brand-yellow transition-colors" aria-label="تغيير النمط">
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setCartOpen(true)}
                  className="relative p-2 text-charcoal"
                  aria-label="السلة"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-yellow text-charcoal text-[10px] font-bold">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button onClick={toggleMobile} className="md:hidden p-2 text-charcoal" aria-label="قائمة التنقل">
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <div className="flex w-full max-w-md items-center gap-2 rounded-full border border-brand-yellow bg-white px-4 py-2.5 shadow-sm focus-within:ring-2 focus:ring-brand-yellow transition-all">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث عن منتج..."
                  className="flex-1 bg-transparent text-charcoal placeholder-gray-400 outline-none text-sm font-playfair"
                />
              </div>
            </div>

            {isSearchOpen && (
              <div className="border-t border-border bg-white px-4 sm:px-6 lg:px-8 py-3">
                <button onClick={() => setIsSearchOpen(false)} className="text-charcoal hover:text-brand-yellow">
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <CartDrawer isOpen={cartOpen} onClose={closeCart} />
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
              <button className="flex-1 px-4 py-3 bg-brand-yellow text-charcoal font-bold rounded-full text-center font-playfair">
                سلة التسوق ({cartCount})
              </button>
              <button className="flex-1 px-4 py-3 bg-charcoal text-white font-bold rounded-full text-center font-playfair">
                تسجيل الدخول
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, total, removeItem, updateQuantity } = useCartStore();

  return (
    <>
      <div className={`fixed inset-0 z-50 ${isOpen ? 'flex' : 'hidden'}`} aria-modal="true" role="dialog">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
        <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 translate-x-0 flex flex-col border-l border-border">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-2xl font-playfair font-bold text-charcoal">سلة الطلب</h2>
            <button onClick={onClose} className="p-2 text-gray-500 hover:text-charcoal">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center text-gray-500">
                <ShoppingCart className="w-12 h-12 text-gray-300 mb-4" />
                <p className="font-playfair font-bold text-charcoal">سلة فارغة</p>
                <p className="text-sm">أضف مشروباتك المفضلة من المنيو</p>
              </div>
            ) : (
              <>
                {items.map((item: any) => (
                  <div key={item.id} className="flex gap-4 items-start">
                    <img
                      src={item.image || `https://images.unsplash.com/photo-1495474472287-4d71bc7d0855?w=100&h=100&fit=crop`}
                      alt={item.name}
                      className="w-16 h-16 rounded-[20px] object-cover border border-border"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="font-playfair font-bold text-charcoal truncate">{item.name}</h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-charcoal transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{item.size || ''} {item.milk ? '| ' + item.milk : ''}</div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full border border-charcoal flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors"
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full border border-charcoal flex items-center justify-center hover:bg-charcoal hover:text-white transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-playfair font-bold text-charcoal">{formatPrice(item.price * item.quantity)}</div>
                    </div>
                  </div>
                ))}

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-end justify-between mb-3 gap-3">
                    <span className="text-charcoal font-bold font-playfair">المجموع</span>
                    <span className="font-playfair font-bold text-xl text-charcoal">{formatPrice(total())}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-5">
                    <input
                      type="text"
                      placeholder="كود خصم"
                      className="flex-1 border border-border rounded-full px-4 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brand-yellow font-playfair"
                    />
                  </div>
                  <div className="flex gap-3 mb-5">
                    <button className="flex-1 py-3.5 rounded-[20px] border border-charcoal text-charcoal font-bold font-playfair hover:bg-charcoal hover:text-white transition-colors">
                      استلام من الفرع
                    </button>
                    <button className="flex-1 py-3.5 rounded-[20px] bg-charcoal text-white font-bold font-playfair hover:opacity-90 transition-colors">
                      توصيل
                    </button>
                  </div>
                  <button className="w-full py-4 bg-brand-yellow text-charcoal font-bold font-playfair rounded-[20px] hover:opacity-90 transition-colors shadow-[0_4px_0_#0A0A0A] active:scale-95">
                    إتمام الطلب
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => onClose()}
        className="fixed bottom-8 right-8 z-50 md:flex items-center gap-2 px-5 py-3 bg-brand-yellow text-charcoal font-bold rounded-full shadow-xl hover:opacity-90 transition-all font-playfair"
        aria-label="عرض السلة"
      >
        <ShoppingCart className="w-5 h-5" />
        <span>السلة ({items.length})</span>
      </button>
    </>
  );
}

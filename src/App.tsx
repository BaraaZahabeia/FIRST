import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/navbar';
import HomePage from '@/pages/home';
import MenuPage from '@/pages/menu';
import LoyaltyPage from '@/pages/loyalty';
import OrdersPage from '@/pages/orders';
import FavoritesPage from '@/pages/favorites';
import AboutPage from '@/pages/about';
import { Toaster } from 'sonner';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/loyalty" element={<LoyaltyPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
}

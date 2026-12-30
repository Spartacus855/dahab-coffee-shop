import { ShopProvider } from '@/context/ShopContext';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Storefront } from '@/components/Storefront';
import { ProductModal } from '@/components/ProductModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { OrdersModal } from '@/components/OrdersModal';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <ShopProvider>
      <Header />
      <main>
        <Hero />
        <Storefront />
      </main>
      <Footer />
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <OrdersModal />
    </ShopProvider>
  );
}

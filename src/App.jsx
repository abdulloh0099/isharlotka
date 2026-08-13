import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Toast } from './components/Toast/Toast';

import { Home } from './pages/Home/Home';
import { Catalog } from './pages/Catalog/Catalog';
import { ProductDetails } from './pages/ProductDetails/ProductDetails';
import { Favorites } from './pages/Favorites/Favorites';
import { Cart } from './pages/Cart/Cart';
import { ServiceTerms } from './pages/ServiceTerms/ServiceTerms';
import { Contacts } from './pages/Contacts/Contacts';
import { NotFound } from './pages/NotFound/NotFound';
import { Checkout } from './pages/Checkout/Checkout';
import { PurchaseHistory } from './pages/PurchaseHistory/PurchaseHistory';

import './styles/global.css';

// Scroll to top on route change helper
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const App = () => {
  return (
    <ShopProvider>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<PurchaseHistory />} />
          <Route path="/service-terms" element={<ServiceTerms />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </ShopProvider>
  );
};

export default App;

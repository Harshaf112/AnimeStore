import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './components/pages/Home';
import About from './components/pages/About';
import Contact from './components/pages/Contact';
import AuthPage from './components/auth/AuthPage';
import Cart from './components/cart/Cart';

type PageType = 'home' | 'about' | 'contact' | 'auth';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handlePageChange = (page: string) => {
    setCurrentPage(page as PageType);
  };

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleAuthRequired = () => {
    setCurrentPage('auth');
    setIsCartOpen(false);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'auth':
        return <AuthPage onClose={() => setCurrentPage('home')} />;
      default:
        return <Home />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col">
          {currentPage !== 'auth' && (
            <Header
              currentPage={currentPage}
              onPageChange={handlePageChange}
              onCartToggle={handleCartToggle}
            />
          )}
          
          <main className="flex-1">
            {renderCurrentPage()}
          </main>
          
          {currentPage !== 'auth' && <Footer />}
          
          <Cart
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onAuthRequired={handleAuthRequired}
          />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
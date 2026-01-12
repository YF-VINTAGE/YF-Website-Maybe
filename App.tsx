
import React, { useState, useEffect } from 'react';
import Ticker from './components/Ticker';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CollectionPage from './components/CollectionPage';
import ProductPage from './components/ProductPage';
import CartDrawer from './components/CartDrawer';
import NotFoundPage from './components/NotFoundPage';
import TermsPage from './components/TermsPage';
import RefundPage from './components/RefundPage';
import ShippingPage from './components/ShippingPage';
import ContactPage from './components/ContactPage';
import ArchivePage from './components/ArchivePage';

export interface Product {
  id: string;
  title: string;
  price: string;
  brand: string;
  image: string;
  images?: string[];
  category: string;
  description?: string;
  condition?: string;
  measurements?: { pitToPit: string; length: string };
}

export interface CartItem extends Product {
  quantity: number;
}

type View = 'home' | 'shop' | 'product' | '404' | 'terms' | 'refunds' | 'shipping' | 'contact' | 'archive';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href?.startsWith('#')) {
          e.preventDefault();
          const targetId = href.substring(1);
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }, []);

  const navigateTo = (view: View, product?: Product) => {
    if (product) setSelectedProduct(product);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    navigateTo('shop');
  };

  return (
    <div className={`min-h-screen bg-white text-black selection:bg-red-600 selection:text-white ${isCartOpen ? 'overflow-hidden' : ''}`}>
      <Ticker />
      <Header onNavigateHome={() => navigateTo('home')} />
      <Navigation 
        cartCount={cartCount} 
        onNavigate={(view) => {
          if (view === 'shop') setSearchQuery(''); 
          navigateTo(view as View);
        }} 
        currentView={currentView === 'product' ? 'shop' : currentView as any}
        onSearch={handleSearch}
        onOpenCart={() => setIsCartOpen(true)}
      />
      
      <main className="transition-opacity duration-500">
        {currentView === 'home' && (
          <>
            <Hero onShopNow={() => navigateTo('shop')} />
            <Collections onCategoryClick={() => navigateTo('shop')} />
            <Newsletter />
          </>
        )}
        
        {currentView === 'shop' && (
          <CollectionPage 
            onAddToCart={handleAddToCart} 
            onProductClick={(p) => navigateTo('product', p)}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
          />
        )}

        {currentView === 'product' && selectedProduct && (
          <ProductPage 
            product={selectedProduct} 
            onAddToCart={() => handleAddToCart(selectedProduct)}
            onBack={() => navigateTo('shop')}
          />
        )}

        {currentView === 'terms' && <TermsPage />}
        {currentView === 'refunds' && <RefundPage />}
        {currentView === 'shipping' && <ShippingPage />}
        {currentView === 'contact' && <ContactPage />}
        {currentView === 'archive' && <ArchivePage />}

        {currentView === '404' && (
          <NotFoundPage onBackHome={() => navigateTo('home')} />
        )}
      </main>
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onGoShop={() => {
          setIsCartOpen(false);
          navigateTo('shop');
        }}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
      
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;

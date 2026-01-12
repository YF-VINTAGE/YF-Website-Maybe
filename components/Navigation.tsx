
import React, { useState, useEffect, useRef } from 'react';

interface Props {
  cartCount: number;
  onNavigate: (view: any) => void;
  currentView: 'home' | 'shop';
  onSearch: (query: string) => void;
  onOpenCart: () => void;
}

const Navigation: React.FC<Props> = ({ cartCount, onNavigate, currentView, onSearch, onOpenCart }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPopActive, setIsPopActive] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cartCount === 0) return;
    setIsPopActive(true);
    const timer = setTimeout(() => setIsPopActive(false), 450);
    return () => clearTimeout(timer);
  }, [cartCount]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput.trim());
      setIsSearchOpen(false);
      setSearchInput('');
    }
  };

  const handleMobileNav = (view: any) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className="sticky top-[18px] z-50 h-[50px] bg-white border-b border-black flex items-center justify-between px-6 md:px-12 transition-colors duration-300"
        onMouseLeave={() => setActiveDropdown(null)}
      >
        {/* Desktop Links */}
        <div className="hidden md:flex h-full items-center gap-8">
          <div 
            className="relative h-full flex items-center group cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <span className={`font-space-grotesk font-bold text-sm tracking-widest ${currentView === 'home' ? 'text-red-600' : 'text-black'}`}>
              HOME
            </span>
          </div>

          <div 
            className="relative h-full flex items-center group cursor-pointer"
            onMouseEnter={() => setActiveDropdown('shop')}
          >
            <span className={`font-space-grotesk font-bold text-sm tracking-widest flex items-center gap-2 ${currentView === 'shop' ? 'text-red-600' : 'text-black'}`}>
              SHOP
              <div className={`h-0.5 w-full bg-red-600 absolute bottom-0 left-0 transition-all duration-300 origin-left ${activeDropdown === 'shop' || currentView === 'shop' ? 'scale-x-100' : 'scale-x-0'}`} />
            </span>
          </div>
          
          <div 
            className="relative h-full flex items-center group cursor-pointer text-black"
            onMouseEnter={() => setActiveDropdown('more')}
          >
            <span className="font-space-grotesk font-bold text-sm tracking-widest hover:text-red-600 transition-colors uppercase">MORE</span>
            <div className={`h-0.5 w-full bg-red-600 absolute bottom-0 left-0 transition-all duration-300 origin-left ${activeDropdown === 'more' ? 'scale-x-100' : 'scale-x-0'}`} />
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden h-full items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="font-space-grotesk font-black text-sm tracking-widest uppercase hover:text-red-600 transition-colors"
          >
            Menu
          </button>
        </div>

        {/* Global Utilities (Search/Cart) */}
        <div className="flex h-full items-center gap-6 md:gap-8">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="group relative flex items-center h-full"
          >
            <span className="font-space-grotesk font-bold text-sm tracking-widest uppercase">Search</span>
            <div className="h-[3px] w-full bg-black absolute bottom-0 left-0 transition-all duration-300 scale-x-0 group-hover:scale-x-100" />
          </button>

          <button 
            onClick={onOpenCart}
            className={`group relative flex items-center h-full gap-2 transition-transform ${isPopActive ? 'animate-pop' : ''}`}
          >
            <span className="font-space-grotesk font-bold text-sm tracking-widest uppercase">Cart</span>
            <span className="text-red-600 font-space-grotesk font-bold text-sm underline decoration-1 underline-offset-2 min-w-[1ch] text-center">
              {cartCount}
            </span>
            <div className="h-[3px] w-full bg-black absolute bottom-0 left-0 transition-all duration-300 scale-x-0 group-hover:scale-x-100" />
          </button>
        </div>

        {/* DESKTOP DROPDOWN - SHOP */}
        <div 
          className={`hidden md:flex absolute top-full left-0 w-full bg-white border-b border-red-600 z-[90] p-10 gap-16 transition-all duration-500 ease-in-out transform origin-top shadow-2xl ${
            activeDropdown === 'shop' 
              ? 'opacity-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <div className="flex gap-16">
            <div className="space-y-4">
              <h4 className="font-space-grotesk font-bold text-red-600 underline underline-offset-4 mb-4 uppercase">Shop</h4>
              <button onClick={() => onNavigate('shop')} className="block font-space-grotesk font-semibold text-sm hover:text-red-600 transition-colors uppercase tracking-tight">Browse All Drops</button>
              <button onClick={() => onNavigate('archive')} className="block font-space-grotesk font-semibold text-sm hover:text-red-600 transition-colors uppercase tracking-tight">Archive / Sales</button>
            </div>
          </div>
        </div>

        {/* DESKTOP DROPDOWN - MORE */}
        <div 
          className={`hidden md:flex absolute top-full left-0 w-full bg-white border-b border-red-600 z-[80] p-10 gap-16 transition-all duration-500 ease-in-out transform origin-top shadow-2xl ${
            activeDropdown === 'more' 
              ? 'opacity-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <div className="flex gap-20">
            <div className="space-y-4">
              <h4 className="font-space-grotesk font-bold text-black mb-4 uppercase tracking-tighter">Help</h4>
              <button onClick={() => onNavigate('shipping')} className="block font-space-grotesk font-semibold text-xs hover:text-red-600 transition-colors uppercase tracking-widest text-left">Shipping Policy</button>
              <button onClick={() => onNavigate('refunds')} className="block font-space-grotesk font-semibold text-xs hover:text-red-600 transition-colors uppercase tracking-widest text-left">Refund Policy</button>
              <button onClick={() => onNavigate('contact')} className="block font-space-grotesk font-semibold text-xs hover:text-red-600 transition-colors uppercase tracking-widest text-left">Contact Us</button>
            </div>
            <div className="space-y-4">
              <h4 className="font-space-grotesk font-bold text-black mb-4 uppercase tracking-tighter">Legal</h4>
              <button onClick={() => onNavigate('terms')} className="block font-space-grotesk font-semibold text-xs hover:text-red-600 transition-colors uppercase tracking-widest text-left">Terms of Service</button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU DRAWER */}
      <div 
        className={`fixed inset-0 z-[1001] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />
      <div 
        className={`fixed top-0 left-0 h-full w-[80%] max-w-xs bg-white z-[1002] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] transform ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col p-8`}
      >
        <div className="flex justify-between items-center mb-12">
          <span className="font-space-grotesk font-black text-lg tracking-tighter uppercase">Menu</span>
          <button onClick={() => setIsMobileMenuOpen(false)} className="w-8 h-8 flex items-center justify-center">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          <button onClick={() => handleMobileNav('home')} className={`text-left font-space-grotesk font-black text-3xl tracking-tighter uppercase ${currentView === 'home' ? 'text-red-600' : 'text-black'}`}>Home</button>
          <button onClick={() => handleMobileNav('shop')} className={`text-left font-space-grotesk font-black text-3xl tracking-tighter uppercase ${currentView === 'shop' ? 'text-red-600' : 'text-black'}`}>Shop All</button>
          <button onClick={() => handleMobileNav('archive')} className={`text-left font-space-grotesk font-black text-3xl tracking-tighter uppercase text-black/40`}>Archive</button>
          
          <div className="h-px bg-black/10 my-4" />
          
          <button onClick={() => handleMobileNav('shipping')} className="text-left font-space-grotesk font-bold text-xs uppercase tracking-widest text-black/60">Shipping</button>
          <button onClick={() => handleMobileNav('refunds')} className="text-left font-space-grotesk font-bold text-xs uppercase tracking-widest text-black/60">Refunds</button>
          <button onClick={() => handleMobileNav('contact')} className="text-left font-space-grotesk font-bold text-xs uppercase tracking-widest text-black/60">Contact</button>
          <button onClick={() => handleMobileNav('terms')} className="text-left font-space-grotesk font-bold text-xs uppercase tracking-widest text-black/60">Terms</button>

          <div className="mt-auto pt-8 border-t border-black/10 space-y-4">
            <p className="text-[10px] font-space-mono text-black/30">© 2026 Yesterday's Fits</p>
          </div>
        </nav>
      </div>

      {/* SEARCH OVERLAY */}
      <div 
        className={`fixed inset-0 z-[1000] bg-white transition-all duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] ${
          isSearchOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="h-full flex flex-col p-6 md:p-20">
          <div className="flex justify-between items-center mb-16">
            <span className="font-space-grotesk font-black text-xl uppercase tracking-tighter">Search</span>
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="w-12 h-12 flex items-center justify-center border border-black rounded-full hover:bg-black hover:text-white transition-all"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative group">
            <input 
              ref={inputRef}
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Start typing..."
              className="w-full text-4xl md:text-7xl lg:text-8xl font-space-grotesk font-black uppercase tracking-tighter outline-none placeholder:text-gray-100 border-b-4 border-black pb-4"
            />
            <button 
              type="submit"
              className="absolute right-0 bottom-8 md:bottom-12 group-hover:text-red-600 transition-colors"
            >
              <svg className="w-8 h-8 md:w-12 md:h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Navigation;

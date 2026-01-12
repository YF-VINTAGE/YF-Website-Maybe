
import React, { useState, useRef, useEffect } from 'react';
import { Product } from '../App';

interface Props {
  product: Product;
  onAddToCart: () => void;
  onBack: () => void;
}

const ProductPage: React.FC<Props> = ({ product, onAddToCart, onBack }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>('desc');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // If no images array, use the single image as the first item
  const allImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image, product.image, product.image]; // Mock extra images for demo

  const sizes = ['S', 'M', 'L', 'XL'];

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const index = Math.round(container.scrollLeft / container.clientWidth);
    setCurrentImageIndex(index);
  };

  const scrollToImage = (index: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: scrollRef.current.clientWidth * index,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Mobile Design - Swipeable Gallery */}
      <div className="lg:hidden flex flex-col w-full bg-white pb-12">
        <div className="h-[50px] border-b border-black flex items-center px-6 bg-white sticky top-[68px] z-40">
          <button 
            onClick={onBack}
            className="flex items-center gap-1 font-space-grotesk font-black text-[10px] uppercase tracking-widest text-black"
          >
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            BACK
          </button>
        </div>

        {/* Swipe Container */}
        <div className="relative w-full aspect-[4/5] bg-gray-50 border-b border-black">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
          >
            {allImages.map((img, idx) => (
              <div key={idx} className="min-w-full h-full snap-center overflow-hidden">
                <img 
                  src={img} 
                  alt={`${product.title} ${idx + 1}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          
          {/* Gallery Progress Indicators */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 pointer-events-none">
            {allImages.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 transition-all duration-300 rounded-full bg-black ${currentImageIndex === idx ? 'w-6' : 'w-2 opacity-20'}`}
              />
            ))}
          </div>
        </div>

        {/* Mini Thumbs Strip for Mobile Interaction */}
        <div className="flex items-center w-full px-1 py-1 gap-1 border-b border-black overflow-x-auto no-scrollbar">
          {allImages.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => scrollToImage(idx)}
              className={`relative flex-1 min-w-[80px] aspect-square bg-gray-100 overflow-hidden transition-all ${currentImageIndex === idx ? 'ring-1 ring-black ring-inset' : 'opacity-50'}`}
            >
              <img src={img} className="w-full h-full object-cover" alt={`Thumb ${idx + 1}`} />
            </button>
          ))}
        </div>

        <div className="p-6 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-white px-2 py-0.5 text-[8px] font-space-grotesk font-black uppercase tracking-widest">Rare Find</span>
              <span className="text-[9px] font-space-mono font-bold text-black/30">SKU: YF-{product.id}092</span>
            </div>
            <h1 className="text-3xl font-space-grotesk font-black uppercase tracking-tighter leading-[0.95] text-black">
              {product.title}
            </h1>
            <p className="text-2xl font-space-mono font-medium tracking-tighter text-black">
              ${product.price}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-black/10 pb-1">
              <h3 className="font-space-grotesk font-black text-[10px] uppercase tracking-widest text-black">Select Size</h3>
              <button className="text-[10px] font-space-grotesk font-bold uppercase tracking-tighter underline opacity-40">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {sizes.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-12 border flex items-center justify-center font-space-mono text-xs transition-all ${selectedSize === size ? 'bg-black text-white border-black shadow-md' : 'border-black/10 text-black'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => {
              if (!selectedSize) return alert('Please select a size');
              onAddToCart();
            }}
            className={`w-full h-14 bg-black text-white flex items-center justify-center font-space-grotesk font-black text-sm uppercase tracking-[0.2em] transition-all active:scale-95 shadow-xl ${!selectedSize ? 'opacity-50 grayscale' : 'hover:bg-red-600'}`}
          >
            Add To Cart
          </button>

          <div className="space-y-1 border-t border-black/10 pt-2">
             <AccordionItem 
                title="Description" 
                isOpen={openAccordion === 'desc'} 
                onToggle={() => toggleAccordion('desc')}
              >
                <p className="text-xs leading-relaxed text-black font-medium">
                  {product.description || "This authentic vintage piece has been hand-selected for its unique character and timeless appeal."}
                </p>
             </AccordionItem>
             <AccordionItem 
                title="Condition" 
                isOpen={openAccordion === 'cond'} 
                onToggle={() => toggleAccordion('cond')}
              >
                <p className="text-[10px] font-medium leading-relaxed">
                  {product.condition || "Excellent Vintage State. Light general wear consistent with age."}
                </p>
             </AccordionItem>
          </div>
        </div>
      </div>

      {/* Desktop Design - Remaining Consistent */}
      <div className="hidden lg:flex flex-col">
        <div className="h-[60px] border-b border-black flex items-center px-6 md:px-12 bg-white sticky top-[68px] z-40">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 group font-space-grotesk text-[10px] md:text-xs font-bold uppercase tracking-widest text-black"
          >
            <svg className="w-3 h-3 transition-transform group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="opacity-40 group-hover:opacity-100">Back to Shop</span>
          </button>
          <div className="ml-auto flex items-center gap-2 font-space-grotesk text-[10px] md:text-xs font-bold uppercase tracking-widest text-black/20">
            <span>{product.brand}</span>
            <span>/</span>
            <span className="text-black">{product.title}</span>
          </div>
        </div>

        <div className="flex border-b border-black">
          <div className="flex-1 border-r border-black">
            <div className="flex flex-col">
              <div className="aspect-[3/4] border-b border-black overflow-hidden bg-gray-50">
                <img 
                  src={allImages[currentImageIndex]} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              </div>
              <div className="grid grid-cols-2">
                 {allImages.slice(1).map((img, idx) => (
                   <div key={idx} className={`aspect-[1/1] border-b border-r last:border-r-0 border-black bg-gray-100 flex items-center justify-center cursor-pointer group overflow-hidden`} onClick={() => setCurrentImageIndex(idx + 1)}>
                      <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                   </div>
                 ))}
                 {/* Fill remaining slots if needed or just use consistent grid */}
              </div>
            </div>
          </div>

          <div className="w-[450px] xl:w-[550px] p-12 space-y-10 sticky top-[128px] h-[calc(100vh-128px)] overflow-y-auto no-scrollbar">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="bg-red-600 text-white px-2 py-0.5 text-[8px] font-space-grotesk font-black uppercase tracking-widest">Rare Find</span>
                <span className="text-[10px] font-space-mono font-bold text-black/40 underline decoration-1">SKU: YF-{product.id}092</span>
              </div>
              <h1 className="text-4xl xl:text-5xl font-space-grotesk font-black uppercase tracking-tighter leading-[0.9] text-black">
                {product.title}
              </h1>
              <div className="flex items-end gap-3">
                <span className="text-3xl font-space-mono font-medium tracking-tighter text-black">
                  ${product.price}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-black pb-2">
                <h3 className="font-space-grotesk font-black text-[10px] uppercase tracking-widest text-black">Select Size</h3>
                <button className="text-[10px] font-space-grotesk font-bold uppercase tracking-tighter underline opacity-40 hover:opacity-100 transition-opacity">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-14 border flex items-center justify-center font-space-mono text-sm transition-all ${selectedSize === size ? 'bg-black text-white border-black shadow-lg scale-[1.02]' : 'border-black/10 hover:border-black text-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => {
                  if (!selectedSize) return alert('Please select a size');
                  onAddToCart();
                }}
                className={`w-full h-16 bg-black text-white flex items-center justify-center font-space-grotesk font-black text-sm uppercase tracking-[0.2em] transition-all hover:bg-red-600 active:scale-95 shadow-2xl ${!selectedSize && 'opacity-50 cursor-not-allowed'}`}
              >
                Add To Cart
              </button>
            </div>

            <div className="space-y-1">
               <AccordionItem 
                  title="Description" 
                  isOpen={openAccordion === 'desc'} 
                  onToggle={() => toggleAccordion('desc')}
                >
                  <p className="text-xs leading-relaxed text-black font-medium">
                    {product.description || "This authentic vintage piece has been hand-selected for its unique character and timeless appeal."}
                  </p>
               </AccordionItem>

               <AccordionItem 
                  title="Condition" 
                  isOpen={openAccordion === 'cond'} 
                  onToggle={() => toggleAccordion('cond')}
                >
                  <p className="text-[10px] font-medium leading-relaxed">
                    {product.condition || "Excellent Vintage State. Light general wear consistent with age."}
                  </p>
               </AccordionItem>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AccordionItem: React.FC<{ title: string; isOpen: boolean; onToggle: () => void; children: React.ReactNode }> = ({ title, isOpen, onToggle, children }) => (
  <div className="border-b border-black/10 last:border-b-0">
    <button 
      onClick={onToggle}
      className="w-full py-4 flex items-center justify-between group"
    >
      <span className={`font-space-grotesk font-black text-[11px] uppercase tracking-widest transition-colors ${isOpen ? 'text-red-600' : 'text-black opacity-40 group-hover:opacity-100'}`}>
        {title}
      </span>
      <span className={`text-xl transition-transform duration-300 font-light ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
        +
      </span>
    </button>
    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
      {children}
    </div>
  </div>
);

export default ProductPage;

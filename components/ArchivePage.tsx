
import React from 'react';
import { Product } from '../App';

const ARCHIVE_DATA: Product[] = [
  { id: 'sold-1', title: 'Ultra Rare 90s Liquid Blue Dragon Tee', price: '320.00', brand: 'LIQUID BLUE', category: 'Mens', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop' },
  { id: 'sold-2', title: 'Vintage 1996 Chicago Bulls Championship Tee', price: '180.00', brand: 'PRO PLAYER', category: 'Mens', image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=1000&auto=format&fit=crop' },
  { id: 'sold-3', title: '90s Nike Center Swoosh Hoodie - Grey', price: '145.00', brand: 'NIKE', category: 'Mens', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop' },
  { id: 'sold-4', title: 'Vintage Polo Ralph Lauren Bear Sweater', price: '275.00', brand: 'POLO', category: 'Mens', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop' },
  { id: 'sold-5', title: 'Rare 1992 Harley Davidson 3D Emblem Tee', price: '210.00', brand: '3D EMBLEM', category: 'Mens', image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop' },
  { id: 'sold-6', title: '90s Patagonia Deep Pile Snap-T Fleece', price: '195.00', brand: 'PATAGONIA', category: 'Mens', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop' },
];

const ArchivePage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="h-[150px] md:h-[200px] border-b border-black flex flex-col items-center justify-center gap-4 bg-gray-50 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-space-grotesk font-black uppercase tracking-tighter">The Archive</h1>
        <p className="font-space-mono text-[10px] md:text-xs uppercase tracking-widest opacity-40">Previous Gems & Sold Out Grails</p>
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-l border-black">
          {ARCHIVE_DATA.map((product) => (
            <div 
              key={product.id}
              className="relative border-b border-r border-black aspect-[3/4.5] sm:aspect-[3/4] overflow-hidden bg-white grayscale group"
            >
              <div className="h-full w-full overflow-hidden bg-gray-50 opacity-60">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  loading="lazy" 
                  className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                />
              </div>

              {/* Sold Out Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="border-4 border-red-600 px-6 py-2 rotate-[-12deg] bg-white/90 shadow-xl">
                   <span className="text-2xl md:text-4xl font-space-grotesk font-black text-red-600 uppercase tracking-tighter">SOLD</span>
                 </div>
              </div>

              <div className="absolute top-2 left-2 md:top-4 md:left-4">
                 <div className="bg-black text-white px-1.5 md:px-2 py-0.5 text-[7px] md:text-[8px] font-space-grotesk font-black uppercase tracking-widest">
                   {product.brand}
                 </div>
              </div>

              <div className="absolute bottom-0 left-0 w-full bg-white/95 border-t border-black p-2 md:p-4 flex flex-col gap-1">
                <h4 className="font-space-grotesk font-black text-[9px] md:text-xs uppercase leading-tight tracking-tight h-6 md:h-8 line-clamp-2">
                  {product.title}
                </h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-space-mono text-xs md:text-sm font-medium tracking-tighter line-through opacity-40">
                    ${product.price}
                  </span>
                  <span className="text-[7px] md:text-[9px] font-space-grotesk font-bold text-gray-400 uppercase">
                    ARCHIVED
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State / End of Archive */}
        <div className="py-20 flex flex-col items-center justify-center text-center px-6">
           <h3 className="text-2xl font-space-grotesk font-black uppercase tracking-tight mb-4">Want to see more?</h3>
           <p className="font-space-mono text-sm opacity-40 mb-8 max-w-md">Our archive contains thousands of pieces from the last decade. Follow our Instagram to see our curated museum collection.</p>
           <a 
             href="#" 
             className="px-10 py-4 border-2 border-black font-space-grotesk font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all active:scale-95"
           >
             Follow @YesterdaysFits
           </a>
        </div>
      </div>
    </div>
  );
};

export default ArchivePage;

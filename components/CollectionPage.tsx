
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Product } from '../App';
import { shopifyFetch, GET_PRODUCTS_QUERY, MOCK_PRODUCTS } from '../lib/shopify';

interface Props {
  onAddToCart: (product: Product) => void;
  onProductClick: (p: Product) => void;
  searchQuery?: string;
  onClearSearch?: () => void;
}

type SortOption = 'NEWEST' | 'OLDEST' | 'PRICE_LOW' | 'PRICE_HIGH';

const CollectionPage: React.FC<Props> = ({ onAddToCart, onProductClick, searchQuery = '', onClearSearch }) => {
  const [filter, setFilter] = useState('ALL');
  const [sort, setSort] = useState<SortOption>('NEWEST');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      const data = await shopifyFetch({
        query: GET_PRODUCTS_QUERY,
        variables: { first: 20 }
      });

      if (data && data.products) {
        const transformed = data.products.edges.map(({ node }: any) => ({
          id: node.id,
          title: node.title,
          brand: node.vendor,
          price: node.priceRange.minVariantPrice.amount,
          image: node.images.edges[0]?.node.url || '',
          images: node.images.edges.map((e: any) => e.node.url),
          category: node.productType || 'Mens',
          description: node.description,
          availableSizes: node.variants.edges.map((e: any) => e.node.title)
        }));
        setProducts(transformed);
        setIsDemoMode(false);
      } else {
        // FALLBACK: Use mock products if API fails or isn't configured
        setProducts(MOCK_PRODUCTS);
        setIsDemoMode(true);
      }
      setIsLoading(false);
    }
    fetchProducts();
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products].filter(p => {
      const matchesCategory = filter === 'ALL' || p.category.toUpperCase() === filter;
      const matchesSearch = !searchQuery || 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });

    switch (sort) {
      case 'PRICE_LOW': return result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      case 'PRICE_HIGH': return result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      default: return result;
    }
  }, [products, filter, searchQuery, sort]);

  const categories = ['ALL', 'MENS', 'WOMENS', 'ACCESSORIES'];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Search/Sort Bar */}
      <div className="h-[60px] border-b border-black flex items-center px-6 md:px-12 bg-white sticky top-[68px] z-40">
        <div className="flex items-center gap-2 font-space-grotesk text-[10px] md:text-xs font-bold uppercase tracking-widest">
          <span className="opacity-40">Shop</span>
          <span className="opacity-40">/</span>
          {searchQuery ? (
             <div className="flex items-center gap-2">
               <span className="text-red-600">"{searchQuery}"</span>
               <button onClick={onClearSearch} className="bg-gray-100 hover:bg-black hover:text-white px-1.5 py-0.5 rounded">X</button>
             </div>
          ) : (
            <span className="text-black">{filter}</span>
          )}
          {isDemoMode && (
            <span className="ml-4 bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full text-[8px]">DEMO DATA</span>
          )}
        </div>
        
        <div className="hidden lg:flex ml-auto items-center gap-4">
          <select 
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="bg-transparent font-space-grotesk font-bold text-[10px] uppercase outline-none cursor-pointer text-black"
          >
            <option value="NEWEST">Newest</option>
            <option value="PRICE_LOW">Price: Low to High</option>
            <option value="PRICE_HIGH">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-[300px] border-r border-black p-10 space-y-12 sticky top-[128px] h-[calc(100vh-128px)] bg-white overflow-y-auto no-scrollbar">
          <div className="space-y-6">
            <h3 className="font-space-grotesk font-black text-sm uppercase tracking-widest border-b border-black pb-2">Categories</h3>
            <div className="flex flex-col gap-4">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => { setFilter(cat); onClearSearch?.(); }}
                  className={`text-left font-space-grotesk text-sm font-bold tracking-tight hover:text-red-600 transition-all ${filter === cat ? 'text-red-600 underline' : 'text-black opacity-60'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1 bg-white">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-l border-black">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-[3/4] border-b border-r border-black animate-pulse bg-gray-50" />
              ))}
            </div>
          ) : filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-l border-black">
              {filteredAndSortedProducts.map((product) => (
                <div 
                  key={product.id}
                  onClick={() => onProductClick(product)}
                  className="relative border-b border-r border-black group cursor-pointer aspect-[3/4.5] sm:aspect-[3/4] overflow-hidden bg-white"
                >
                  <div className="h-full w-full overflow-hidden bg-gray-50">
                    <img src={product.image} alt={product.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="absolute top-2 left-2 md:top-4 md:left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-black text-white px-2 py-1 text-[8px] font-space-grotesk font-black uppercase tracking-widest">
                      View Piece
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full bg-white/95 border-t border-black p-2 md:p-4">
                    <h4 className="font-space-grotesk font-black text-[9px] md:text-xs uppercase line-clamp-1">{product.title}</h4>
                    <div className="flex justify-between items-center">
                       <span className="font-space-mono text-xs md:text-sm">${product.price}</span>
                       <span className="text-[8px] font-space-grotesk font-bold text-gray-400 uppercase">{product.brand}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h2 className="text-2xl font-space-grotesk font-black uppercase tracking-tighter">No Products Found</h2>
              <button onClick={onClearSearch} className="mt-4 text-xs font-space-grotesk font-bold uppercase underline">Clear all filters</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default CollectionPage;

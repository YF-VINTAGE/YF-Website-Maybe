
import React, { useState } from 'react';
import { CartItem } from '../App';
import { shopifyFetch, CREATE_CHECKOUT_MUTATION } from '../lib/shopify';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onGoShop: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

const CartDrawer: React.FC<Props> = ({ isOpen, onClose, onGoShop, items, onUpdateQuantity, onRemoveItem }) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const subtotal = items.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);

    const lineItems = items.map(item => ({
      variantId: item.id, // Ensure this is the Global ID for the Shopify variant
      quantity: item.quantity
    }));

    try {
      const data = await shopifyFetch({
        query: CREATE_CHECKOUT_MUTATION,
        variables: { input: { lineItems } }
      });

      if (data && data.checkoutCreate && data.checkoutCreate.checkout) {
        window.location.href = data.checkoutCreate.checkout.webUrl;
      } else {
        alert('Could not initiate checkout. Please check variant IDs.');
      }
    } catch (err) {
      alert('Checkout failed. Make sure variant IDs are valid Shopify Global IDs.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 z-[100] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <div className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[101] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="h-[65px] border-b border-black flex items-center justify-between px-6 shrink-0">
          <h2 className="font-space-grotesk font-black text-sm uppercase tracking-widest">Cart ({cartCount})</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <p className="font-space-grotesk font-bold text-gray-300 uppercase">Cart is empty</p>
              <button onClick={onGoShop} className="text-xs font-space-grotesk font-black uppercase underline">Go Shop</button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 aspect-[3/4] bg-gray-50 border border-black/5 overflow-hidden shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-space-grotesk font-black text-[10px] uppercase leading-tight">{item.title}</h4>
                      <span className="font-space-mono text-xs font-bold">${item.price}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                       <div className="flex items-center border border-black/10 text-xs">
                          <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-2 py-1">—</button>
                          <span className="px-2">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-2 py-1">+</button>
                       </div>
                       <button onClick={() => onRemoveItem(item.id)} className="text-[10px] uppercase opacity-40">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-black p-6 space-y-4 bg-white shrink-0">
          <div className="flex justify-between items-center font-space-grotesk font-black">
            <span className="text-xs uppercase">Subtotal</span>
            <span className="font-space-mono text-xl">${subtotal.toFixed(2)}</span>
          </div>
          <button 
            disabled={items.length === 0 || isCheckingOut}
            onClick={handleCheckout}
            className={`w-full h-14 bg-black text-white flex items-center justify-center font-space-grotesk font-black text-sm uppercase tracking-widest transition-all ${isCheckingOut ? 'opacity-50' : 'hover:bg-red-600'}`}
          >
            {isCheckingOut ? 'Opening Checkout...' : 'Secure Checkout'}
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;

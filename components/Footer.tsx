
import React from 'react';

interface Props {
  onNavigate: (view: any) => void;
}

const Footer: React.FC<Props> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-black py-12">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        <div className="space-y-4">
          <h4 className="font-space-grotesk font-bold text-xs uppercase tracking-[0.2em] text-gray-400">Help</h4>
          <div className="flex flex-col gap-2">
             <button onClick={() => onNavigate('contact')} className="text-left font-space-grotesk font-semibold text-sm hover:text-red-600 transition-colors uppercase">CONTACT</button>
             <button onClick={() => onNavigate('shipping')} className="text-left font-space-grotesk font-semibold text-sm hover:text-red-600 transition-colors uppercase">SHIPPING</button>
             <button onClick={() => onNavigate('refunds')} className="text-left font-space-grotesk font-semibold text-sm hover:text-red-600 transition-colors uppercase">REFUNDS</button>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-space-grotesk font-bold text-xs uppercase tracking-[0.2em] text-gray-400">Legal</h4>
          <div className="flex flex-col gap-2">
             <button onClick={() => onNavigate('terms')} className="text-left font-space-grotesk font-semibold text-sm hover:text-red-600 transition-colors text-black uppercase">TERMS OF SERVICE</button>
          </div>
        </div>

        <div className="hidden md:block"></div>

        <div className="flex items-center justify-end">
           <div className="h-0.5 w-16 bg-red-600 md:block hidden"></div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 gap-6">
        <span className="font-space-grotesk font-bold text-xs uppercase tracking-widest text-black">
          BY YUNGSUSHIES
        </span>
        
        <button onClick={() => onNavigate('home')} className="text-2xl md:text-3xl font-space-grotesk font-bold uppercase tracking-tighter hover:text-red-600 transition-colors">
          Yesterday's Fits
        </button>

        <span className="font-space-grotesk font-bold text-xs uppercase tracking-widest text-black">
          © {currentYear}, YF.
        </span>
      </div>
    </footer>
  );
};

export default Footer;

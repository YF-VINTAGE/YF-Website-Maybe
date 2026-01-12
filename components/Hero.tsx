
import React from 'react';

interface Props {
  onShopNow: () => void;
}

const Hero: React.FC<Props> = ({ onShopNow }) => {
  return (
    <section className="relative h-[85vh] w-full border-b border-black overflow-hidden group bg-gray-200">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://framerusercontent.com/images/CQxsPM14zohQJlMACNt6tPD82Y.png" 
          alt="Yesterday's Fits Hero" 
          className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105"
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content Overlay */}
      <div className="relative h-full w-full flex flex-col justify-center items-end px-6 md:px-20 lg:px-32 pointer-events-none">
        <div className="flex flex-col items-end text-right">
          <h2 className="text-[60px] md:text-[100px] lg:text-[130px] font-black font-inter tracking-tighter leading-[0.85] text-white uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]">
            The Best
          </h2>
          <h2 className="text-[60px] md:text-[100px] lg:text-[130px] font-black font-inter tracking-tighter leading-[0.85] text-white uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]">
            Online
          </h2>
          <h2 className="text-[60px] md:text-[100px] lg:text-[130px] font-black font-inter tracking-tighter leading-[0.85] text-white uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]">
            Thrift Store
          </h2>
        </div>
      </div>

      {/* Bottom Right CTA */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-20 lg:right-32">
        <button 
          onClick={onShopNow}
          className="bg-white text-black px-6 md:px-10 py-4 font-space-grotesk font-black text-xs md:text-base uppercase tracking-widest transition-all hover:bg-black hover:text-white active:scale-95 shadow-2xl pointer-events-auto border border-black/10 flex items-center gap-2 md:gap-3 group"
        >
          <span>Browse Release</span>
          <svg className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
             <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;

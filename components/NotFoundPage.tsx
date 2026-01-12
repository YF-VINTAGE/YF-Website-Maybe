
import React from 'react';

interface Props {
  onBackHome: () => void;
}

const NotFoundPage: React.FC<Props> = ({ onBackHome }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center animate-in fade-in duration-700">
      <div className="space-y-2">
        <h1 className="text-[120px] md:text-[200px] font-inter font-black leading-none tracking-tighter text-black select-none">
          404
        </h1>
        <h2 className="text-3xl md:text-5xl font-inter font-black uppercase tracking-tight text-black">
          Page Not Found
        </h2>
      </div>

      <p className="mt-8 mb-10 font-space-grotesk font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] text-black">
        "FIND YOUSELF, STAY SAFE"
      </p>

      <button 
        onClick={onBackHome}
        className="bg-[#FF6900] text-white px-8 py-3 rounded-xl font-space-grotesk font-black text-sm md:text-base uppercase tracking-widest transition-all hover:brightness-110 active:scale-95 shadow-[0_10px_20px_-5px_rgba(255,105,0,0.4)]"
      >
        Back To Home
      </button>
    </div>
  );
};

export default NotFoundPage;

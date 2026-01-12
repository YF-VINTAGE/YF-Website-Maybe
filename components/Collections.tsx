
import React, { useState, useEffect } from 'react';

interface Props {
  onCategoryClick: (cat: string) => void;
}

const Collections: React.FC<Props> = ({ onCategoryClick }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      // Calculate next Friday at 10:00 AM PST
      let nextFriday = new Date();
      nextFriday.setDate(now.getDate() + (5 - now.getDay() + 7) % 7);
      nextFriday.setHours(10, 0, 0, 0);

      if (now > nextFriday) {
        nextFriday.setDate(nextFriday.getDate() + 7);
      }

      const difference = nextFriday.getTime() - now.getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="collections" className="bg-white">
      {/* Secondary Banner */}
      <div className="h-[50px] border-b border-black flex items-center justify-between gap-4 px-6 md:px-12 overflow-hidden bg-white">
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[10px] md:text-sm font-space-grotesk font-medium uppercase tracking-tighter text-red-600 whitespace-nowrap">
            The Best thrift store on the web.
          </span>
        </div>
        <button onClick={() => onCategoryClick('ALL')} className="flex items-center gap-2 md:gap-4 group shrink-0">
          <span className="text-[10px] md:text-sm font-space-grotesk font-bold uppercase tracking-tighter text-red-600 group-hover:underline whitespace-nowrap">
            BROWSE RELEASE
          </span>
          <svg className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
             <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Welcome Banner */}
      <div className="h-[100px] border-b border-red-600 flex flex-col items-center justify-center gap-1 bg-white">
        <h3 className="text-sm md:text-base font-space-grotesk font-bold uppercase tracking-widest text-black">
          WELCOME To Yesterday's fits.
        </h3>
        <h2 className="text-xl md:text-2xl font-space-grotesk font-bold uppercase italic tracking-tight text-black">
          "out with the new, in with the old"
        </h2>
      </div>

      {/* Countdown Bar */}
      <div className="h-[40px] border-b border-black flex items-center justify-center bg-black text-white px-6">
        <div className="flex items-center gap-4 md:gap-8">
          <span className="text-[8px] md:text-[10px] font-space-grotesk font-black uppercase tracking-[0.3em] text-red-600 animate-pulse">
            Next Drop Friday 10AM
          </span>
          <div className="flex items-center gap-3 md:gap-4 font-space-mono text-xs md:text-sm font-bold">
            <div className="flex items-center gap-1">
              <span className="w-[1.5ch] text-center">{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="text-[8px] uppercase opacity-40 font-space-grotesk">d</span>
            </div>
            <span className="opacity-20">:</span>
            <div className="flex items-center gap-1">
              <span className="w-[1.5ch] text-center">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="text-[8px] uppercase opacity-40 font-space-grotesk">h</span>
            </div>
            <span className="opacity-20">:</span>
            <div className="flex items-center gap-1">
              <span className="w-[1.5ch] text-center">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="text-[8px] uppercase opacity-40 font-space-grotesk">m</span>
            </div>
            <span className="opacity-20">:</span>
            <div className="flex items-center gap-1">
              <span className="w-[1.5ch] text-center text-red-600">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="text-[8px] uppercase opacity-40 font-space-grotesk">s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex flex-col md:flex-row min-h-[600px] border-b border-red-600">
        {/* Mens Drop */}
        <div 
          onClick={() => onCategoryClick('MENS')}
          className="flex-1 relative group overflow-hidden border-b md:border-b-0 md:border-r border-red-600 cursor-pointer"
        >
          <img 
            src="https://framerusercontent.com/images/43rWoboWbcwh4QnuJdwBzxDVAfM.jpg" 
            alt="Mens" 
            className="w-full h-full object-cover transition-all duration-[1s] group-hover:scale-110 group-hover:brightness-90 filter brightness-[0.8] contrast-[1.1] hue-rotate-[12deg]"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white px-8 py-3 rounded-lg border border-black shadow-lg transform transition-transform duration-500 group-hover:scale-110">
              <span className="text-xl md:text-3xl font-space-grotesk font-bold uppercase tracking-tighter text-black">NEW DROP</span>
            </div>
          </div>
        </div>

        {/* Womens Drop */}
        <div 
          onClick={() => onCategoryClick('WOMENS')}
          className="flex-1 relative group overflow-hidden cursor-pointer"
        >
          <img 
            src="https://framerusercontent.com/images/oltHs3pVzDCJZP5pLljDJ8M3Wg0.jpg" 
            alt="Womens" 
            className="w-full h-full object-cover transition-all duration-[1s] group-hover:scale-110 group-hover:brightness-90 filter contrast-[1.1]"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white px-8 py-3 rounded-lg border border-black shadow-lg transform transition-transform duration-500 group-hover:scale-110">
              <span className="text-xl md:text-3xl font-space-grotesk font-bold uppercase tracking-tighter text-black">LAST WEEKS DROP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collections;

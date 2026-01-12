
import React, { useState, useEffect } from 'react';

interface Props {
  onNavigateHome: () => void;
}

const Header: React.FC<Props> = ({ onNavigateHome }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'America/Los_Angeles'
    });
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigateHome();
  };

  return (
    <header className="h-[65px] px-6 md:px-12 flex items-center justify-between border-b border-black bg-white">
      <div className="flex items-center">
        <a 
          href="/" 
          onClick={handleLogoClick}
          className="group flex items-center gap-3"
        >
          <div className="w-10 h-10 overflow-hidden rounded-sm border border-black p-0.5 bg-white transition-transform group-hover:rotate-12">
            <img 
              src="https://framerusercontent.com/images/Te1n3y2Gdz7UtonGzbM2G7gWrE4.png" 
              alt="Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl md:text-3xl font-space-grotesk font-bold tracking-tighter uppercase leading-none mt-1">
            Yesterday's Fits
          </h1>
        </a>
      </div>

      <div className="flex flex-col items-end justify-center h-full">
        <span className="text-[10px] md:text-xs font-space-grotesk font-bold uppercase tracking-widest text-black/60">
          Las Vegas, NV
        </span>
        <span className="text-lg md:text-2xl font-space-mono font-medium tracking-tighter text-black">
          {formatTime(time)}
        </span>
      </div>
    </header>
  );
};

export default Header;


import React from 'react';

const Ticker: React.FC = () => {
  const messages = [
    "- FREE SHIPPING ON ORDERS OVER $100 -",
    "NEW DROPS EVERY WEEK",
    "- WORLDWIDE VINTAGE DELIVERY -",
    "JOIN THE YF FAMILY"
  ];

  return (
    <div className="sticky top-0 z-[100] h-[18px] bg-white border-b border-black overflow-hidden flex items-center">
      <div className="whitespace-nowrap flex animate-scroll">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex gap-16 px-8 items-center">
            {messages.map((msg, j) => (
              <span 
                key={j} 
                className="text-[10px] font-space-grotesk font-semibold tracking-wider uppercase text-black"
              >
                {msg}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;

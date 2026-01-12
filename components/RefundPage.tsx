
import React from 'react';

const RefundPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="h-[200px] border-b border-black flex flex-col items-center justify-center gap-4 bg-red-600 text-white">
        <h1 className="text-4xl md:text-6xl font-space-grotesk font-black uppercase tracking-tighter">Refund Policy</h1>
        <p className="font-space-mono text-[10px] md:text-xs uppercase tracking-widest opacity-80">"All Sales Final"</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">Our Policy</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            At Yesterday's Fits, we specialize in unique, one-of-a-kind vintage items. Due to the vintage nature of our inventory, <strong>all sales are final</strong>. We do not offer returns, exchanges, or store credit for items that do not fit or for a change of heart.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">Condition and Sizing</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            Vintage sizing varies significantly from modern sizing. We provide measurements (pit-to-pit and length) for most garments. Please review these carefully before purchasing. Minor wear is expected with vintage clothing.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">Exceptions</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            If an item is significantly misrepresented or contains a major flaw that was not disclosed in the description, please contact us within 48 hours of delivery at support@yesterdaysfits.com. We will review these cases individually.
          </p>
        </section>
      </div>
    </div>
  );
};

export default RefundPage;

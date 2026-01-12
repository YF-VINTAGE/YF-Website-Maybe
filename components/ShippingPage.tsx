
import React from 'react';

const ShippingPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="h-[200px] border-b border-black flex flex-col items-center justify-center gap-4 bg-black text-white">
        <h1 className="text-4xl md:text-6xl font-space-grotesk font-black uppercase tracking-tighter">Shipping Policy</h1>
        <p className="font-space-mono text-[10px] md:text-xs uppercase tracking-widest opacity-60">Domestic & International</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">Processing Times</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            Orders are typically processed and shipped within 3-5 business days. During high-volume "Drop" periods (Fridays), please allow up to 7 business days for processing.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">Shipping Carriers</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            We primarily ship via USPS (United States Postal Service). Tracking information will be sent to the email address provided at checkout once your order has been dispatched.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">International Orders</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            We ship worldwide! International shipping rates are calculated at checkout. Please note that customs fees, duties, and taxes are the responsibility of the recipient. Delivery times for international orders typically range from 10-21 business days.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">Lost or Damaged Packages</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            Yesterday's Fits is not responsible for lost or stolen packages once they have been marked as delivered by the carrier. We recommend shipping to a secure location.
          </p>
        </section>
      </div>
    </div>
  );
};

export default ShippingPage;

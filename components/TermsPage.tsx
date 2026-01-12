
import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="h-[200px] border-b border-black flex flex-col items-center justify-center gap-4 bg-gray-50">
        <h1 className="text-4xl md:text-6xl font-space-grotesk font-black uppercase tracking-tighter">Terms of Service</h1>
        <p className="font-space-mono text-[10px] md:text-xs uppercase tracking-widest opacity-40">Last Updated: January 2026</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-16 space-y-12">
        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">1. Overview</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            This website is operated by Yesterday's Fits. Throughout the site, the terms “we”, “us” and “our” refer to Yesterday's Fits. We offer this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies and notices stated here.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">2. Vintage Item Condition</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            Please be aware that our items are vintage and previously worn. They may show signs of wear, fading, or minor imperfections. We strive to provide accurate descriptions and high-quality photos of all items. By purchasing, you acknowledge the inherent nature of vintage goods.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">3. Accuracy of Billing</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. In the event that we make a change to or cancel an order, we may attempt to notify you by contacting the e-mail and/or billing address provided.
          </p>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-space-grotesk font-black uppercase tracking-tight">4. Prohibited Uses</h3>
          <p className="font-inter text-sm leading-relaxed text-gray-700">
            In addition to other prohibitions as set forth in the Terms of Service, you are prohibited from using the site or its content: (a) for any unlawful purpose; (b) to solicit others to perform or participate in any unlawful acts; (c) to violate any international, federal, provincial or state regulations.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsPage;

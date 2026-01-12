
import React, { useState } from 'react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Subscribed: ${email}`);
    setEmail('');
  };

  return (
    <section className="bg-white h-[400px] flex flex-col items-center justify-center px-6 border-b border-black">
      <div className="text-center space-y-2 mb-10">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter font-inter uppercase">
          Join The YF Family
        </h2>
        <p className="text-lg md:text-xl font-bold font-inter text-gray-400">
          Sign up to get notified of new drops
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <input 
            type="email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER EMAIL ADDRESS" 
            className="w-full h-12 px-6 bg-gray-100 rounded-xl font-space-grotesk font-medium text-sm tracking-widest focus:outline-none focus:ring-2 focus:ring-black transition-all border border-transparent"
          />
        </div>
        <button 
          type="submit" 
          className="h-12 px-10 bg-black text-white rounded-xl font-space-grotesk font-bold text-sm tracking-widest uppercase hover:bg-red-600 transition-colors active:scale-95 shadow-md"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;

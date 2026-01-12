
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="h-[200px] border-b border-black flex flex-col items-center justify-center gap-4 bg-gray-50">
        <h1 className="text-4xl md:text-6xl font-space-grotesk font-black uppercase tracking-tighter">Contact Us</h1>
        <p className="font-space-mono text-[10px] md:text-xs uppercase tracking-widest opacity-40">Support / Business Inquiries</p>
      </div>

      <div className="max-w-2xl mx-auto px-6 pt-16">
        {status === 'sent' ? (
          <div className="text-center py-20 space-y-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white">
               <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                 <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>
            <h2 className="text-3xl font-space-grotesk font-black uppercase tracking-tight">Message Received</h2>
            <p className="font-inter text-sm text-gray-500">We'll get back to you within 24-48 hours. Stay safe.</p>
            <button 
              onClick={() => setStatus('idle')}
              className="text-xs font-space-grotesk font-black uppercase underline underline-offset-4"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-space-grotesk font-black uppercase tracking-widest opacity-40">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full border-b-2 border-black/10 focus:border-black outline-none py-2 font-space-mono text-sm transition-colors bg-transparent"
                  placeholder="Enter name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-space-grotesk font-black uppercase tracking-widest opacity-40">Email Address</label>
                <input 
                  required
                  type="email" 
                  className="w-full border-b-2 border-black/10 focus:border-black outline-none py-2 font-space-mono text-sm transition-colors bg-transparent"
                  placeholder="Enter email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-space-grotesk font-black uppercase tracking-widest opacity-40">Order Number (Optional)</label>
              <input 
                type="text" 
                className="w-full border-b-2 border-black/10 focus:border-black outline-none py-2 font-space-mono text-sm transition-colors bg-transparent"
                placeholder="#YF0000"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-space-grotesk font-black uppercase tracking-widest opacity-40">Message</label>
              <textarea 
                required
                rows={4}
                className="w-full border-2 border-black/10 focus:border-black outline-none p-4 font-space-mono text-sm transition-colors bg-transparent resize-none rounded-sm"
                placeholder="How can we help?"
              />
            </div>

            <button 
              type="submit"
              disabled={status === 'sending'}
              className="w-full h-16 bg-black text-white font-space-grotesk font-black text-sm uppercase tracking-[0.3em] hover:bg-red-600 transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center"
            >
              {status === 'sending' ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : 'Send Message'}
            </button>

            <div className="pt-10 border-t border-black/5 text-center space-y-2">
              <p className="text-[10px] font-space-grotesk font-bold uppercase tracking-widest text-gray-400">Direct Email</p>
              <p className="font-space-mono text-sm font-bold">support@yesterdaysfits.com</p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactPage;

import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-900 text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080" 
          alt="Healthy food background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/80 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-brand-500/20 border border-brand-500/50 text-brand-100 text-sm font-medium mb-6 backdrop-blur-sm">
          #1 Rated Nutrition Platform
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
          Transform Your Body,<br />
          <span className="text-brand-500 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
            Elevate Your Life
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-light">
          Customized diet plans, expert guidance, and smart tools designed for your unique journey. 
          Start your transformation today.
        </p>
      </div>
    </section>
  );
};
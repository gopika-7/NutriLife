import React from 'react';
import { ShieldCheck, Heart, Clock, Award } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    { icon: <ShieldCheck className="w-8 h-8 text-brand-500" />, title: "Certified Experts", text: "All plans created by registered dietitians and sports nutritionists." },
    { icon: <Heart className="w-8 h-8 text-brand-500" />, title: "Personalized Care", text: "We treat you as a unique individual, not just another number." },
    { icon: <Clock className="w-8 h-8 text-brand-500" />, title: "24/7 Support", text: "Questions don't sleep, and neither do we. Always here for you." },
    { icon: <Award className="w-8 h-8 text-brand-500" />, title: "Proven Results", text: "Over 5,000 success stories and counting across the globe." }
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-brand-900 mb-4">Why Choose NutriLife?</h2>
          <div className="w-24 h-1 bg-brand-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-8 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-brand-100 group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
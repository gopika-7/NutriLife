import React from 'react';
import { Star } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  { id: '1', name: "Sarah Jenkins", role: "Lost 15kg", rating: 5, comment: "The 1500 calorie plan changed my relationship with food. I don't feel starved, just energized!" },
  { id: '2', name: "Mike Chen", role: "Muscle Gain", rating: 5, comment: "NutriLife's 3000 kcal plan is legit. The recipes are actually tasty and easy to prep." },
  { id: '3', name: "Priya Sharma", role: "Wellness", rating: 4, comment: "I use the BMI and Calorie tools weekly. Great website and the support team on WhatsApp is lovely." },
];

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-brand-900 text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-serif font-bold text-center mb-16">Success Stories</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/15 transition-colors">
              <div className="flex gap-1 mb-4 text-accent-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-slate-500'}`} />
                ))}
              </div>
              <p className="text-lg text-slate-200 italic mb-6">"{review.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center font-bold text-white">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <span className="text-sm text-brand-300">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
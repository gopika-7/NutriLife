import React, { useState } from 'react';
import { PlanDuration, DietPlan } from '../types';
import { MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';

const plansData: DietPlan[] = [
  // 1 Week Plans
  { id: '1w-500', duration: '1 Week', calories: 500, title: 'Rapid Detox', description: 'Intensive short-term cleanse for quick results.', price: '₹999', features: ['Juice Cleanse Protocol', 'Daily Detox Water Guide', 'Light Yoga Routine'], image: 'https://picsum.photos/400/300?random=1' },
  { id: '1w-1500', duration: '1 Week', calories: 1500, title: 'Balanced Kickstart', description: 'The perfect introduction to healthy eating.', price: '₹1,499', features: ['Whole Foods Meal Plan', 'Easy Recipe Book', 'Grocery Shopping List'], image: 'https://picsum.photos/400/300?random=2' },
  { id: '1w-3000', duration: '1 Week', calories: 3000, title: 'Power Week', description: 'High energy fuel for intense training weeks.', price: '₹1,999', features: ['High Protein Focus', 'Pre/Post Workout Meals', 'Recovery Supplement Guide'], image: 'https://picsum.photos/400/300?random=3' },
  
  // 1 Month Plans
  { id: '1m-500', duration: '1 Month', calories: 500, title: 'Intermittent Fasting', description: 'Structured fasting windows with low calorie guidance.', price: '₹3,999', features: ['Fasting Tracker', 'Weekly Consultations', 'Metabolism Boosting Tea'], image: 'https://picsum.photos/400/300?random=4' },
  { id: '1m-1500', duration: '1 Month', calories: 1500, title: 'Lifestyle Shift', description: 'Sustainable weight management for long term success.', price: '₹4,999', features: ['Custom Macro Split', 'Guilt-Free Cheat Meals', '24/7 Nutritionist Chat'], image: 'https://picsum.photos/400/300?random=5' },
  { id: '1m-3000', duration: '1 Month', calories: 3000, title: 'Mass Builder', description: 'Serious muscle gaining plan for athletes.', price: '₹5,999', features: ['Bulking Strategy', 'Bulk Meal Prep Guide', 'Strength Coach Access'], image: 'https://picsum.photos/400/300?random=6' },

  // 1 Year Plans
  { id: '1y-500', duration: '1 Year', calories: 500, title: 'Metabolic Reset', description: 'Long term supervised cyclical diet strategy.', price: '₹29,999', features: ['Monthly Medical Review', 'Quarterly Bloodwork Analysis', 'Priority Support'], image: 'https://picsum.photos/400/300?random=7' },
  { id: '1y-1500', duration: '1 Year', calories: 1500, title: 'New You Transformation', description: 'Complete lifestyle overhaul for a new you.', price: '₹39,999', features: ['All Inclusive Access', 'Personal Health Coach', 'Exclusive Events'], image: 'https://picsum.photos/400/300?random=8' },
  { id: '1y-3000', duration: '1 Year', calories: 3000, title: 'Elite Performance', description: 'Year-round athletic fueling and optimization.', price: '₹49,999', features: ['Competition Peak Week', 'Advanced Lab Analysis', 'VIP Status'], image: 'https://picsum.photos/400/300?random=9' },
];

export const DietPlans: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PlanDuration>('1 Month');

  const filteredPlans = plansData.filter(plan => plan.duration === activeTab);

  const handleWhatsApp = (plan: DietPlan) => {
    const phone = '6385610389';
    const text = encodeURIComponent(`Hello! I am interested in the ${plan.duration} ${plan.title} plan (${plan.calories} Calories). Please share more details.`);
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <section id="plans" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-2 block">Choose Your Path</span>
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6">Curated Diet Plans</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Whether you are looking for a quick detox or a complete lifestyle transformation, we have a plan perfectly calibrated for your needs.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-16">
          <div className="bg-slate-100 p-1.5 rounded-full inline-flex shadow-inner">
            {(['1 Week', '1 Month', '1 Year'] as PlanDuration[]).map((duration) => (
              <button
                key={duration}
                onClick={() => setActiveTab(duration)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeTab === duration
                    ? 'bg-white text-emerald-700 shadow-lg scale-105'
                    : 'text-slate-500 hover:text-emerald-700'
                }`}
              >
                {duration}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPlans.map((plan) => (
            <div key={plan.id} className="group bg-white rounded-[2rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                   <span className="text-white font-bold text-sm">{plan.calories} Calories</span>
                </div>
                <img src={plan.image} alt={plan.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90" />
                
                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="text-white text-2xl font-bold font-serif mb-1">{plan.title}</h3>
                  <div className="text-emerald-200 text-sm font-medium">{plan.duration} Program</div>
                </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <p className="text-slate-600 mb-8 leading-relaxed">{plan.description}</p>
                
                <div className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-auto pt-6 border-t border-slate-100">
                 <button 
                    onClick={() => handleWhatsApp(plan)}
                    className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/30 group-hover:scale-[1.02] border border-transparent"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Get Plan on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 opacity-70" />
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-3">Instant connection to our support</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
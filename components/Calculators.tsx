import React, { useState } from 'react';
import { Activity, Calculator } from 'lucide-react';

export const Calculators: React.FC = () => {
  const [mode, setMode] = useState<'bmi' | 'calories'>('bmi');
  
  // BMI State
  const [bmiHeight, setBmiHeight] = useState('');
  const [bmiWeight, setBmiWeight] = useState('');
  const [bmiResult, setBmiResult] = useState<number | null>(null);

  // Calorie State
  const [calAge, setCalAge] = useState('');
  const [calGender, setCalGender] = useState<'male' | 'female'>('male');
  const [calWeight, setCalWeight] = useState('');
  const [calHeight, setCalHeight] = useState('');
  const [calActivity, setCalActivity] = useState('1.2');
  const [calResult, setCalResult] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = parseFloat(bmiHeight) / 100; // convert cm to m
    const w = parseFloat(bmiWeight);
    if (h && w) {
      setBmiResult(parseFloat((w / (h * h)).toFixed(1)));
    }
  };

  const calculateCalories = () => {
    const w = parseFloat(calWeight);
    const h = parseFloat(calHeight);
    const a = parseFloat(calAge);
    const act = parseFloat(calActivity);

    if (w && h && a) {
      // Mifflin-St Jeor
      let bmr = (10 * w) + (6.25 * h) - (5 * a);
      bmr += calGender === 'male' ? 5 : -161;
      setCalResult(Math.round(bmr * act));
    }
  };

  return (
    <section id="calculators" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2">
             <h2 className="text-4xl font-serif font-bold text-black mb-6">Know Your Numbers</h2>
             <p className="text-lg text-slate-800 mb-8 font-medium">
               Understanding your body metrics is the first step towards a healthier you. Use our professional tools to gauge your current standing and calorie needs.
             </p>
             <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
               <h4 className="font-bold text-black mb-2 text-lg">Why this matters?</h4>
               <p className="text-base text-slate-700">
                 Your BMI helps categorize your weight status, while your TDEE (Total Daily Energy Expenditure) tells you exactly how many calories you burn in a day, guiding your meal planning.
               </p>
             </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-300">
              <div className="flex border-b border-slate-300">
                <button 
                  onClick={() => setMode('bmi')}
                  className={`flex-1 py-4 font-bold flex items-center justify-center gap-2 transition-colors ${mode === 'bmi' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                >
                  <Activity className="w-5 h-5" /> BMI Calculator
                </button>
                <button 
                  onClick={() => setMode('calories')}
                  className={`flex-1 py-4 font-bold flex items-center justify-center gap-2 transition-colors ${mode === 'calories' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                >
                  <Calculator className="w-5 h-5" /> Calorie Calculator
                </button>
              </div>

              <div className="p-8">
                {mode === 'bmi' ? (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-base font-extrabold text-black mb-2">Height (cm)</label>
                      <input 
                        type="number" 
                        value={bmiHeight} 
                        onChange={(e) => setBmiHeight(e.target.value)} 
                        className="w-full px-4 py-4 rounded-xl border-2 border-slate-400 text-black placeholder-slate-500 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none bg-white font-bold text-lg" 
                        placeholder="e.g. 175" 
                      />
                    </div>
                    <div>
                      <label className="block text-base font-extrabold text-black mb-2">Weight (kg)</label>
                      <input 
                        type="number" 
                        value={bmiWeight} 
                        onChange={(e) => setBmiWeight(e.target.value)} 
                        className="w-full px-4 py-4 rounded-xl border-2 border-slate-400 text-black placeholder-slate-500 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 outline-none bg-white font-bold text-lg" 
                        placeholder="e.g. 70" 
                      />
                    </div>
                    <button 
                      onClick={calculateBMI} 
                      className="w-full py-5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/30 text-xl tracking-wide"
                    >
                      CALCULATE BMI
                    </button>
                    {bmiResult !== null && (
                      <div className="mt-6 p-6 bg-emerald-50 border-2 border-emerald-200 rounded-xl text-center">
                        <span className="text-sm text-emerald-800 font-bold uppercase tracking-wider">Your BMI Result</span>
                        <div className="text-6xl font-black text-emerald-900 mt-2">{bmiResult}</div>
                        <div className={`text-xl font-bold mt-2 ${bmiResult < 18.5 ? 'text-blue-700' : bmiResult < 25 ? 'text-emerald-700' : bmiResult < 30 ? 'text-orange-700' : 'text-red-700'}`}>
                          {bmiResult < 18.5 ? 'Underweight' : bmiResult < 25 ? 'Normal weight' : bmiResult < 30 ? 'Overweight' : 'Obese'}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-5">
                     <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-extrabold text-black mb-2">Age</label>
                          <input type="number" value={calAge} onChange={(e) => setCalAge(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-slate-400 text-black font-bold bg-white" placeholder="25" />
                        </div>
                        <div>
                          <label className="block text-sm font-extrabold text-black mb-2">Gender</label>
                          <select value={calGender} onChange={(e) => setCalGender(e.target.value as 'male' | 'female')} className="w-full px-4 py-3 rounded-xl border-2 border-slate-400 text-black font-bold bg-white">
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                          </select>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-extrabold text-black mb-2">Height (cm)</label>
                          <input type="number" value={calHeight} onChange={(e) => setCalHeight(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-slate-400 text-black font-bold bg-white" placeholder="175" />
                        </div>
                        <div>
                          <label className="block text-sm font-extrabold text-black mb-2">Weight (kg)</label>
                          <input type="number" value={calWeight} onChange={(e) => setCalWeight(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-slate-400 text-black font-bold bg-white" placeholder="70" />
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-extrabold text-black mb-2">Activity Level</label>
                        <select value={calActivity} onChange={(e) => setCalActivity(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-slate-400 text-black font-bold bg-white">
                          <option value="1.2">Sedentary (Office job)</option>
                          <option value="1.375">Light Exercise (1-2 days/week)</option>
                          <option value="1.55">Moderate Exercise (3-5 days/week)</option>
                          <option value="1.725">Heavy Exercise (6-7 days/week)</option>
                          <option value="1.9">Athlete (2x per day)</option>
                        </select>
                     </div>
                     <button 
                       onClick={calculateCalories} 
                       className="w-full py-5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/30 text-xl tracking-wide"
                     >
                       CALCULATE CALORIES
                     </button>
                     {calResult !== null && (
                      <div className="mt-6 p-6 bg-emerald-50 border-2 border-emerald-200 rounded-xl text-center">
                        <span className="text-sm text-emerald-800 font-bold uppercase tracking-wider">Maintenance Calories</span>
                        <div className="text-6xl font-black text-emerald-900 mt-2">{calResult} <span className="text-2xl text-slate-700 font-medium">kcal/day</span></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
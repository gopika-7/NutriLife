import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-serif font-bold text-white mb-6">NutriLife</h3>
            <p className="max-w-md text-slate-400 leading-relaxed mb-6">
              Your partner in achieving a healthier lifestyle. We provide expert-curated diet plans and smart tools to help you reach your goals with elegance and ease.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#plans" className="hover:text-emerald-500 transition-colors">Diet Plans</a></li>
              <li><a href="#calculators" className="hover:text-emerald-500 transition-colors">Calculators</a></li>
              <li><a href="#reviews" className="hover:text-emerald-500 transition-colors">Success Stories</a></li>
              <li><a href="#why-us" className="hover:text-emerald-500 transition-colors">Why Choose Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <a href="mailto:joshika408@gmail.com" className="hover:text-white transition-colors">joshika408@gmail.com</a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <a href="https://wa.me/6385610389" target="_blank" className="hover:text-white transition-colors">+91 6385610389</a>
              </div>
              
              <div className="flex space-x-4 mt-6">
                <a href="#" className="hover:text-emerald-500 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="hover:text-emerald-500 transition-colors"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="hover:text-emerald-500 transition-colors"><Twitter className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} NutriLife. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with <span className="text-red-500">♥</span> for your health</p>
        </div>
      </div>
    </footer>
  );
};
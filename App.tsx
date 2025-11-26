import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DietPlans } from './components/DietPlans';
import { Calculators } from './components/Calculators';
import { WhyUs } from './components/WhyUs';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { AiAssistant } from './components/AiAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <DietPlans />
      <Calculators />
      <WhyUs />
      <Reviews />
      <Footer />
      <AiAssistant />
    </div>
  );
};

export default App;
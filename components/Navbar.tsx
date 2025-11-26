import React, { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Force solid navbar style if scrolled OR if menu is open
  const showSolidNav = isScrolled || mobileMenuOpen;

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Diet Plans', href: '#plans' },
    { name: 'Calculators', href: '#calculators' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${showSolidNav ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#" onClick={handleLogoClick} className="flex items-center gap-2 group">
          <Leaf className={`w-8 h-8 transition-colors ${showSolidNav ? 'text-emerald-600' : 'text-white'}`} />
          <span className={`text-2xl font-serif font-bold transition-colors ${showSolidNav ? 'text-slate-900' : 'text-white'}`}>
            NutriLife
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`font-medium text-sm hover:text-emerald-500 transition-colors ${showSolidNav ? 'text-slate-600' : 'text-slate-200'}`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/6385610389" 
            target="_blank"
            className="px-5 py-2.5 rounded-full font-bold text-sm bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
          >
            Contact Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-md transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className={`w-8 h-8 ${showSolidNav ? 'text-slate-900' : 'text-white'}`} />
          ) : (
            <Menu className={`w-8 h-8 ${showSolidNav ? 'text-slate-900' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-2xl px-6 py-4 flex flex-col gap-2 border-b-4 border-emerald-600 h-screen pb-32 overflow-y-auto">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-slate-800 font-bold py-4 px-2 border-b border-slate-100 last:border-0 text-lg hover:text-emerald-600 transition-colors flex justify-between items-center group"
            >
              {link.name}
              <span className="text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </a>
          ))}
          <a 
            href="https://wa.me/6385610389" 
            target="_blank"
            className="w-full text-center py-4 bg-emerald-600 text-white font-bold rounded-xl mt-6 text-lg shadow-lg hover:bg-emerald-700 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
};
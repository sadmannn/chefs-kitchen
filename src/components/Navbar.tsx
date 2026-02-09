import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_NAME } from '../constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-olive-950/90 backdrop-blur-md py-4 border-b border-olive-800' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-serif text-2xl md:text-3xl tracking-wider text-olive-50 relative z-50 group">
          {RESTAURANT_NAME.toUpperCase()}
          <span className="block h-0.5 w-0 group-hover:w-full transition-all duration-300 bg-gold-400"></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-olive-200 hover:text-gold-400 text-sm tracking-widest uppercase transition-colors duration-300 font-sans font-medium"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#reservation" 
            className="px-6 py-2 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-olive-950 transition-all duration-300 uppercase text-xs tracking-widest"
          >
            Book Table
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-olive-50 relative z-50 focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`fixed inset-0 bg-olive-950 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ease-in-out z-40 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            onClick={() => setIsOpen(false)}
            className="text-2xl font-serif text-olive-100 hover:text-gold-400 transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a 
            href="#reservation" 
            onClick={() => setIsOpen(false)}
            className="px-8 py-3 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-olive-950 transition-all duration-300 uppercase text-sm tracking-widest mt-8"
          >
            Book a Table
          </a>
      </div>
    </nav>
  );
};

export default Navbar;

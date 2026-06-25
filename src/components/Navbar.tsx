import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Flame } from 'lucide-react';

interface NavbarProps {
  onQuoteClick: () => void;
}

export default function Navbar({ onQuoteClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About the Expert', href: '#expert' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Cost Estimator', href: '#estimator' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-md border-b border-cream-dark/50 py-3'
          : 'bg-cream/80 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center">
              {/* Outer Golden Ring */}
              <div className="absolute inset-0 border border-gold rounded-xl scale-110 opacity-70 group-hover:scale-125 transition-transform duration-300"></div>
              {/* Core Badge */}
              <div className="relative w-10 h-10 bg-terracotta text-cream rounded-xl flex items-center justify-center font-serif text-base font-bold tracking-tight shadow-md transition-transform group-hover:rotate-6">
                MK
              </div>
            </div>
            <div>
              <span className="font-serif text-base sm:text-lg font-extrabold tracking-tight text-charcoal block leading-tight">
                MODULAR KITCHEN
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] font-bold text-terracotta block -mt-0.5">
                &amp; WARDROBES
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <div className="flex space-x-1 mr-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-[13px] font-medium text-stone-muted hover:text-terracotta hover:bg-cream-dark/40 transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <a
                href="tel:07048902714"
                className="flex items-center space-x-1.5 text-charcoal hover:text-terracotta font-semibold text-sm transition-colors mr-1"
              >
                <Phone className="w-4 h-4 text-terracotta" />
                <span>070489 02714</span>
              </a>

              <button
                onClick={onQuoteClick}
                className="bg-terracotta hover:bg-terracotta-dark text-cream font-medium text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                Get Free Quote
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <a
              href="tel:07048902714"
              className="mr-3 p-2 text-stone-muted hover:text-terracotta transition-colors"
              title="Call Us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-stone-muted hover:text-charcoal hover:bg-cream-dark/50 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 bg-cream border-t border-cream-dark/60 shadow-inner mt-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-stone-muted hover:text-terracotta hover:bg-cream-dark/50 transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-4 flex flex-col space-y-3">
            <div className="flex items-center justify-center space-x-2 text-charcoal font-semibold text-sm py-2">
              <Phone className="w-4 h-4 text-terracotta" />
              <span>070489 02714</span>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                onQuoteClick();
              }}
              className="w-full bg-terracotta text-cream py-3 rounded-lg font-medium text-sm tracking-wide text-center uppercase cursor-pointer hover:bg-terracotta-dark shadow"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

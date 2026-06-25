import React from 'react';
import { Phone, MapPin, Globe, Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream border-t border-cream-dark/10">
      
      {/* Top Footer Widgets Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand description (Col 1-4) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 border border-gold/40 rounded-xl scale-110"></div>
                <div className="relative w-10 h-10 bg-terracotta text-cream rounded-xl flex items-center justify-center font-serif text-base font-bold tracking-tight shadow-inner">
                  MK
                </div>
              </div>
              <div>
                <span className="font-serif text-base font-bold tracking-tight text-cream block leading-none">
                  MODULAR KITCHEN
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold block mt-0.5">
                  &amp; WARDROBES
                </span>
              </div>
            </div>

            <p className="text-xs text-cream/70 leading-relaxed max-w-sm">
              Founded by a former Senior Kitchen Designer from Sleek Kitchen by Asian Paints. We deliver factory-finished, precision-engineered modular kitchens and wardrobes across Delhi NCR.
            </p>

            <div className="pt-2 text-xs text-gold font-bold flex items-center space-x-1.5">
              <Heart className="w-4 h-4 text-terracotta fill-current" />
              <span>Proudly Women-Owned Enterprise</span>
            </div>
          </div>

          {/* Col 2: Useful links (Col 5-8) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold uppercase tracking-wider">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#home" className="text-cream/70 hover:text-terracotta transition-colors">Home</a>
              <a href="#services" className="text-cream/70 hover:text-terracotta transition-colors">Services</a>
              <a href="#expert" className="text-cream/70 hover:text-terracotta transition-colors">About Expert</a>
              <a href="#gallery" className="text-cream/70 hover:text-terracotta transition-colors">Gallery</a>
              <a href="#estimator" className="text-cream/70 hover:text-terracotta transition-colors">Estimator</a>
              <a href="#reviews" className="text-cream/70 hover:text-terracotta transition-colors">Reviews</a>
              <a href="#faq" className="text-cream/70 hover:text-terracotta transition-colors">FAQ</a>
              <a href="#contact" className="text-cream/70 hover:text-terracotta transition-colors">Contact</a>
            </div>
          </div>

          {/* Col 3: Direct Address & Hospital Reference (Col 9-12) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-gold uppercase tracking-wider">Studio Headquarters</h4>
            
            <div className="space-y-3 text-xs text-cream/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  RZ 3A/217, I Block Rd, Dayal Park, West Sagarpur, Sagarpur, New Delhi, Delhi 110046 (Located near Shakuntla Hospital)
                </p>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-terracotta shrink-0" />
                <a href="tel:07048902714" className="hover:text-terracotta font-bold">
                  070489 02714
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Globe className="w-4 h-4 text-terracotta shrink-0" />
                <a href="https://www.smdeziqn.com" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta font-bold">
                  www.smdeziqn.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Sub-copyright Area */}
      <div className="border-t border-cream-dark/10 bg-charcoal-dark py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-cream/50 space-y-2.5 sm:space-y-0">
          <div>
            &copy; {currentYear} Modular Kitchen &amp; Wardrobes. All Rights Reserved.
          </div>
          <div className="flex space-x-4">
            <span>Official Partner URL: www.smdeziqn.com</span>
            <span>&bull;</span>
            <span className="text-gold font-bold">Ex-Sleek Designer Craft</span>
          </div>
        </div>
      </div>

    </footer>
  );
}

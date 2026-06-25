import React from 'react';
import { Star, ShieldCheck, Award, Heart, Sparkles } from 'lucide-react';

interface HeroProps {
  onQuoteClick: () => void;
  onBookClick: () => void;
}

export default function Hero({ onQuoteClick, onBookClick }: HeroProps) {
  return (
    <section id="home" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-cream overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-soft rounded-full filter blur-3xl opacity-50 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-soft rounded-full filter blur-3xl opacity-50 -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-terracotta-soft text-terracotta rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Premium Custom Home Woodwork</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.12] tracking-tight">
              Crafting Luxury <span className="text-terracotta">Modular Kitchens</span> &amp; Customized Wardrobes
            </h1>

            <p className="text-stone-muted text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl">
              End-to-end solutions, premium aesthetics, and unmatched quality by a former Sleek Kitchen Senior Designer. Tailored for modern Indian homes.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#gallery"
                className="bg-terracotta hover:bg-terracotta-dark text-cream font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 text-center text-sm uppercase tracking-wider flex-1 sm:flex-initial"
              >
                View Designs
              </a>
              <button
                onClick={onBookClick}
                className="bg-gold hover:bg-gold-dark text-charcoal font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-center text-sm uppercase tracking-wider flex-1 sm:flex-initial border border-gold-dark/20 cursor-pointer"
              >
                Book Consultation
              </button>
            </div>

            {/* Trust Badges directly below hero buttons */}
            <div className="pt-8 border-t border-cream-dark/80 flex flex-wrap gap-y-4 gap-x-8 items-center">
              {/* Google Reviews Badge */}
              <div className="flex items-center space-x-2">
                <div className="flex text-amber-500">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal leading-none">5.0 Star Rated</p>
                  <p className="text-xs text-stone-muted">on Google Reviews</p>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block h-8 w-px bg-cream-dark/80"></div>

              {/* Women Owned Enterprise Badge */}
              <div className="flex items-center space-x-2">
                <div className="w-9 h-9 bg-gold-soft rounded-lg flex items-center justify-center border border-gold/30">
                  <Heart className="w-5 h-5 text-terracotta fill-current" />
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal leading-none">Proudly Women-Owned</p>
                  <p className="text-xs text-stone-muted">Expert Home Woodwork Enterprise</p>
                </div>
              </div>

              {/* Custom Guarantee Badge */}
              <div className="hidden md:flex items-center space-x-2">
                <div className="w-9 h-9 bg-terracotta-soft rounded-lg flex items-center justify-center border border-terracotta/20">
                  <ShieldCheck className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal leading-none">10-Year Warranty</p>
                  <p className="text-xs text-stone-muted">BWR Grade Materials</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Main Picture Frame */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border-4 border-cream-dark">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800"
                alt="Luxury Modular Kitchen Design"
                className="w-full h-[380px] sm:h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent"></div>
              
              {/* Overlay Glass Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-cream/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-cream-dark/50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-terracotta block">Featured Project</span>
                  <span className="text-sm font-bold text-charcoal font-serif">Dual-Tone Emerald Wood Kitchen</span>
                </div>
                <div className="bg-terracotta text-cream text-[11px] font-bold px-2.5 py-1 rounded">
                  NEW DESIGN
                </div>
              </div>
            </div>

            {/* Behind Frame decorative gold panel */}
            <div className="absolute -bottom-4 -right-4 -z-10 w-full h-full border-2 border-gold rounded-2xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
}

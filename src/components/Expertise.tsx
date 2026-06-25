import React from 'react';
import { Award, CheckCircle2, ShieldAlert, Sparkles, Clock } from 'lucide-react';

export default function Expertise() {
  const highlights = [
    {
      icon: Award,
      title: 'Ex-Sleek Senior Designer',
      description: 'Years of professional design training with Sleek Kitchen by Asian Paints, adhering to premium international layout and hardware tolerances.'
    },
    {
      icon: CheckCircle2,
      title: 'Precision End-to-End Execution',
      description: 'Detailed millimeter-level measurements on-site to ensure zero gaps, smooth alignment, and beautiful soft-close function.'
    },
    {
      icon: Clock,
      title: '100% Timely Completion',
      description: 'No endless carpentry delays. We manufacture in cutting-edge facilities and assemble on site within promised deadlines.'
    }
  ];

  return (
    <section id="expert" className="py-20 bg-cream scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Designer Profile Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm lg:max-w-none rounded-2xl overflow-hidden shadow-xl border border-cream-dark">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600"
                alt="Expert Modular Kitchen Designer"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent"></div>
              
              {/* Profile Details Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-cream">
                <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-gold text-charcoal rounded text-[10px] font-bold uppercase tracking-widest mb-2">
                  <Sparkles className="w-3 h-3 fill-current" />
                  <span>Founder &amp; Principal Designer</span>
                </div>
                <h4 className="text-xl font-bold font-serif leading-tight">Ex-Sleek Designer</h4>
                <p className="text-xs text-cream/80 mt-1 uppercase tracking-wider">Modular Kitchens &amp; Wardrobes Expert</p>
              </div>
            </div>

            {/* Aesthetic Gold Badge on side */}
            <div className="absolute -top-4 -left-4 bg-terracotta text-cream p-4 rounded-xl shadow-lg border border-terracotta-light">
              <span className="font-serif text-3xl font-bold block text-center">100%</span>
              <span className="text-[9px] uppercase tracking-wider block font-bold">Worthful Work</span>
            </div>
            
            {/* Outline Box */}
            <div className="absolute -bottom-4 -right-4 -z-10 w-full h-full border-2 border-gold/40 rounded-2xl"></div>
          </div>

          {/* Right Column: Copywriting & Highlighting Asian Paints / Sleek background */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-terracotta">About the Expert</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
              A Former Senior Kitchen Designer at <span className="text-terracotta">Sleek Kitchen by Asian Paints</span>
            </h2>
            <div className="w-16 h-1 bg-terracotta mb-6"></div>

            <p className="text-stone-muted text-base leading-relaxed">
              Why settle for local carpenter guesswork when you can have professional engineering? Having spent years at <strong>Sleek Kitchen by Asian Paints</strong>, our founder brings top-tier blueprinting methodologies, color curation, and ergonomic spacing protocols directly to your home.
            </p>
            <p className="text-stone-muted text-base leading-relaxed">
              As a <strong>proudly women-owned enterprise</strong>, we hold ourselves to the highest standards of transparency, prompt communication, and aesthetic detailing. No unrequested changes, no surprise costs—just pristine modular setups engineered down to the last millimeter.
            </p>

            {/* Bullets mapping */}
            <div className="space-y-6 pt-4 border-t border-cream-dark">
              {highlights.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="p-2.5 bg-terracotta-soft text-terracotta rounded-xl shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-charcoal font-serif">{item.title}</h4>
                      <p className="text-xs sm:text-sm text-stone-muted mt-0.5 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

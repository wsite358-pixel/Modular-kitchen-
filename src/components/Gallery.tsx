import React, { useState } from 'react';
import { Sparkles, Eye } from 'lucide-react';
import { galleryData } from '../data';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'all' | 'kitchen' | 'wardrobe' | 'other'>('all');

  const filterItems = galleryData.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <section id="gallery" className="py-20 bg-cream scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-terracotta">Aesthetic Showcase</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mt-2 mb-4 leading-tight">
            Our Architectural Woodwork Portfolio
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6"></div>
          <p className="text-stone-muted text-base leading-relaxed">
            Browse through real photographs of modular kitchens, custom wardrobes, and customized furniture completed by our team. Note the flawless door clearances and flush finishes.
          </p>
        </div>

        {/* Dynamic Category Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'kitchen', label: 'Modular Kitchens' },
            { id: 'wardrobe', label: 'Premium Wardrobes' },
            { id: 'other', label: 'Custom Fixtures & Study Rooms' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-terracotta text-cream shadow-md'
                  : 'bg-cream-dark/40 text-stone-muted hover:text-charcoal hover:bg-cream-dark/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filterItems.map((item) => (
            <div
              key={item.id}
              className="group bg-cream rounded-2xl overflow-hidden card-shadow hover:shadow-xl border border-terracotta/10 transition-all duration-300 flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="space-y-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-flex items-center space-x-1 text-[9px] uppercase font-bold tracking-widest text-gold">
                      <Sparkles className="w-3 h-3 fill-current" />
                      <span>Premium Craftsmanship</span>
                    </span>
                    <h4 className="text-cream font-serif text-base font-bold leading-tight">{item.title}</h4>
                    <p className="text-xs text-cream/70 font-mono">{item.specs}</p>
                  </div>
                </div>
                
                {/* Category Badge on Top-Right */}
                <div className="absolute top-4 right-4 bg-charcoal/85 backdrop-blur-md text-cream text-[9px] font-bold px-2.5 py-1 rounded tracking-wider uppercase">
                  {item.category === 'kitchen' ? 'KITCHEN' : item.category === 'wardrobe' ? 'WARDROBE' : 'STUDY TABLE'}
                </div>

                {/* Highly Visible, Elegant Price Badge on Top-Left */}
                <div className={`absolute top-4 left-4 text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full shadow-lg tracking-wide border border-white/10 ${
                  item.category === 'kitchen' ? 'bg-[#B35A38] text-cream' : 'bg-[#01BC8A] text-white'
                }`}>
                  {item.price}
                </div>
              </div>

              {/* Text Description Block */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="font-serif text-sm sm:text-base font-bold text-charcoal leading-snug group-hover:text-terracotta transition-colors">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-[11px] sm:text-xs text-stone-muted leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
                
                <div className="mt-4 pt-3 border-t border-cream-dark flex items-center justify-between text-xs">
                  <span className="text-[10px] text-stone-muted font-mono bg-cream-dark/65 px-2 py-0.5 rounded border border-cream-dark/40">
                    {item.specs}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-terracotta-soft text-terracotta flex items-center justify-center shadow-inner group-hover:bg-terracotta group-hover:text-cream transition-all duration-300">
                    <Eye className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="text-center mt-12">
          <p className="text-xs text-stone-muted">
            Want to see closer finish swatches? Get actual sample panels on-site during your consultation.
          </p>
        </div>

      </div>
    </section>
  );
}
